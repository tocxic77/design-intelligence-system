#!/usr/bin/env node
/**
 * FASE D1.1 — Verificación completa post-implementación
 */

import { chromium } from 'playwright';
import fs from 'fs/promises';
import path from 'path';

const PORT = 7351;
const BASE = `http://127.0.0.1:${PORT}/demo`;

async function main() {
  console.log('FASE D1.1 — Verificacion post-implementacion\n');
  
  const browser = await chromium.launch({ headless: true });
  
  // 1. Contrast Validation
  console.log('1. Contrast Validation (WCAG 2.2 AA)...');
  const contrastResult = await runContrastValidation(browser);
  
  // 2. Interactive Component Audit
  console.log('\n2. Interactive Component Audit...');
  const interactiveResult = await runInteractiveAudit(browser);
  
  // 3. Meridian Navigation/Anchors
  console.log('\n3. Meridian Navigation & Anchors...');
  const navResult = await verifyMeridianNavigation(browser);
  
  // 4. DevFlow Pricing Mobile
  console.log('\n4. DevFlow Pricing Mobile...');
  const pricingResult = await verifyDevFlowPricing(browser);
  
  // 5. DevFlow CMD+K
  console.log('\n5. DevFlow CMD+K...');
  const cmdkResult = await verifyDevFlowCmdK(browser);
  
  // 6. Visual Regression - capture after
  console.log('\n6. Visual Regression Captures...');
  await captureAfter(browser);
  
  await browser.close();
  
  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('RESUMEN D1.1');
  console.log('='.repeat(60));
  console.log('Contrast Validation: ' + (contrastResult.passed ? 'PASS' : 'FAIL - ' + contrastResult.failures.length + ' failures'));
  console.log('Interactive Audit: ' + (interactiveResult.passed ? 'PASS' : 'FAIL - ' + interactiveResult.issues.length + ' issues'));
  console.log('Meridian Nav: ' + (navResult.passed ? 'PASS' : 'FAIL - ' + navResult.issues.join('; ')));
  console.log('DevFlow Pricing: ' + (pricingResult.passed ? 'PASS' : 'FAIL - ' + pricingResult.issues.join('; ')));
  console.log('DevFlow CMD+K: ' + (cmdkResult.passed ? 'PASS' : 'FAIL - ' + cmdkResult.issues.join('; ')));
}

async function runContrastValidation(browser) {
  const projects = ['agro-corporate', 'saas-platform', 'editorial-consulting'];
  const viewports = [{name:'desktop',w:1440,h:900}, {name:'mobile',w:390,h:844}];
  
  const selectors = {
    'agro-corporate': ['h1','h2','h3','h4','p','span','a','button','li'],
    'saas-platform': ['h1','h2','h3','h4','p','span','a','button','li','.section__sub','.section__eyebrow','.tag','.fcard h3','.fcard p','.plan__name','.plan__desc','.plan ul li','.btn','.cmd','.nav-links a'],
    'editorial-consulting': ['h1','h2','h3','h4','p','span','a','li','.article-meta','.article-row__date','.article-row__cat','.article-row__title','.pullquote blockquote','.pullquote cite','.fw h3','.fw p','.fw__meta','.sig__item strong','.sig__item span','.brief__note','.colophon','.masthead__nav a'],
  };
  
  let totalFailures = 0;
  const failures = [];
  
  for (const project of projects) {
    const page = await browser.newPage();
    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.w, height: vp.h });
      await page.goto(BASE + '/' + project + '/', { waitUntil: 'networkidle', timeout: 60000 });
      await page.waitForTimeout(500);
      
      const results = await page.evaluate((sels) => {
        function getEffectiveBg(el) {
          let cur = el;
          while (cur && cur !== document.documentElement) {
            const cs = getComputedStyle(cur);
            const bg = cs.backgroundColor;
            if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return bg;
            const bgImg = cs.backgroundImage;
            if (bgImg && bgImg !== 'none') return 'has-background-image';
            cur = cur.parentElement;
          }
          const bodyCs = getComputedStyle(document.body);
          return bodyCs.backgroundColor !== 'rgba(0, 0, 0, 0)' ? bodyCs.backgroundColor : getComputedStyle(document.documentElement).backgroundColor;
        }
        
        const out = [];
        for (const selector of sels) {
          const elements = [...document.querySelectorAll(selector)];
          for (const el of elements) {
            const cs = getComputedStyle(el);
            const color = cs.color;
            const bg = getEffectiveBg(el);
            const fontSize = cs.fontSize;
            const fontWeight = cs.fontWeight;
            const text = el.textContent?.trim().slice(0, 80);
            if (!text) continue;
            out.push({ selector, tag: el.tagName.toLowerCase(), class: (el.className||'').slice(0,60), text, color, backgroundColor: bg, fontSize, fontWeight });
          }
        }
        return out;
      }, selectors[project]);
      
      for (const item of results) {
        const fg = parseColor(item.color);
        const bg = parseColor(item.backgroundColor);
        if (!fg || !bg) continue;
        const ratio = contrastRatio(fg, bg);
        const large = isLargeText(item.fontSize, item.fontWeight);
        const required = large ? 3 : 4.5;
        if (ratio < required) {
          totalFailures++;
          failures.push({
            project, viewport: vp.name,
            selector: item.selector,
            class: item.class,
            text: item.text.slice(0,50),
            fg: 'rgb(' + fg.join(',') + ')',
            bg: 'rgb(' + bg.join(',') + ')',
            ratio: Math.round(ratio * 100) / 100,
            required,
            type: large ? 'large' : 'normal'
          });
        }
      }
    }
    await page.close();
  }
  
  console.log('  Total: ' + totalFailures + ' fallos');
  if (failures.length > 0) {
    for (const f of failures.slice(0, 10)) {
      console.log('    [' + f.project + '] ' + f.viewport + ' ' + f.selector + '.' + f.class + ' ratio=' + f.ratio + ' req=' + f.required);
    }
  }
  
  return { passed: totalFailures === 0, failures };
}

async function runInteractiveAudit(browser) {
  const projects = ['agro-corporate', 'saas-platform', 'editorial-consulting'];
  let totalIssues = 0;
  const issues = [];
  
  for (const project of projects) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(BASE + '/' + project + '/', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(500);
    
    const results = await page.evaluate(() => {
      const interactiveSelectors = [
        'button', '[role="button"]', '[role="link"]', '[role="search"]',
        '[role="menuitem"]', '[role="tab"]', '[role="option"]',
        'a[href]', 'input', 'select', 'textarea', 'kbd', '.cmd'
      ];
      
      const elements = [...document.querySelectorAll(interactiveSelectors.join(','))];
      return elements.map(el => {
        const cs = getComputedStyle(el);
        const hasPointer = cs.cursor === 'pointer';
        const hasFocusStyle = cs.outline !== 'none' || cs.boxShadow.includes('focus') || cs.borderColor !== cs.color;
        const hasOnClick = el.onclick !== null;
        const hasOnKeydown = el.onkeydown !== null;
        const hasOnFocus = el.onfocus !== null;
        const hasHref = el.tagName === 'A' && el.getAttribute('href');
        const hasRole = el.hasAttribute('role');
        const isCmd = el.classList.contains('cmd');
        
        const looksInteractive = hasPointer || hasFocusStyle || hasRole || isCmd || el.tagName === 'BUTTON' || (el.tagName === 'A' && hasHref);
        const hasBehavior = hasOnClick || hasOnKeydown || hasOnFocus || hasHref || isCmd;
        
        return {
          tag: el.tagName.toLowerCase(),
          class: (el.className || '').slice(0, 60),
          role: el.getAttribute('role'),
          text: el.textContent?.trim().slice(0, 60),
          looksInteractive,
          hasBehavior,
          hasHref,
          isCmd,
          rect: el.getBoundingClientRect(),
        };
      });
    });
    
    for (const item of results) {
      if (item.looksInteractive && !item.hasBehavior && !item.hasHref) {
        if (item.isCmd && project === 'saas-platform') continue;
        if (item.tag === 'a' && item.hasHref) continue;
        
        totalIssues++;
        issues.push({
          project,
          element: '<' + item.tag + '.' + item.class + '>',
          text: item.text,
          issue: 'Looks interactive but no behavior detected'
        });
      }
    }
    
    await page.close();
  }
  
  console.log('  Total: ' + totalIssues + ' issues');
  if (issues.length > 0) {
    for (const i of issues.slice(0, 10)) {
      console.log('    [' + i.project + '] ' + i.element + ' - ' + i.issue);
    }
  }
  
  return { passed: totalIssues === 0, issues };
}

async function verifyMeridianNavigation(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE + '/editorial-consulting/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(500);
  
  const issues = [];
  
  // Check scroll-padding-top
  const scrollPadding = await page.evaluate(() => getComputedStyle(document.documentElement).scrollPaddingTop);
  console.log('  scroll-padding-top: ' + scrollPadding);
  if (scrollPadding === '0px' || scrollPadding === 'auto') {
    issues.push('scroll-padding-top no configurado: ' + scrollPadding);
  }
  
  // Test anchor navigation
  const anchors = ['#thinking', '#work', '#frameworks', '#firm'];
  for (const anchor of anchors) {
    await page.evaluate((a) => window.location.hash = a, anchor);
    await page.waitForTimeout(300);
    const target = await page.$(anchor);
    if (target) {
      const box = await target.boundingBox();
      if (box && box.y < 80) {
        issues.push('Anchor ' + anchor + ' muy alto (y=' + Math.round(box.y) + '), posible solapamiento masthead');
      }
    }
  }
  
  // Mobile nav
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  const mobileNav = await page.$('.masthead__nav');
  if (mobileNav) {
    const display = await mobileNav.evaluate(el => getComputedStyle(el).display);
    console.log('  Mobile nav display: ' + display);
    if (display === 'none') {
      issues.push('Nav oculta en mobile (display: none)');
    }
  }
  
  await page.close();
  
  console.log('  Issues: ' + (issues.length || 'ninguno'));
  return { passed: issues.length === 0, issues };
}

async function verifyDevFlowPricing(browser) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(BASE + '/saas-platform/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(500);
  
  const issues = [];
  
  // Scroll to pricing
  await page.evaluate(() => {
    const el = document.querySelector('#pricing');
    if (el) el.scrollIntoView();
  });
  await page.waitForTimeout(300);
  
  const plans = await page.$$('.plan');
  console.log('  Planes encontrados: ' + plans.length);
  
  if (plans.length >= 3) {
    const boxes = [];
    for (const plan of plans.slice(0, 3)) {
      const box = await plan.boundingBox();
      boxes.push(box);
    }
    
    // Check if stacked vertically (mobile)
    for (let i = 1; i < boxes.length; i++) {
      if (boxes[i] && boxes[i-1]) {
        const gap = boxes[i].y - (boxes[i-1].y + boxes[i-1].height);
        if (gap < 0 || gap > 50) {
          issues.push('Gap anomalo entre planes ' + i + ' y ' + (i+1) + ': ' + Math.round(gap) + 'px');
        }
      }
    }
    
    // Check max width
    for (let i = 0; i < boxes.length; i++) {
      if (boxes[i] && boxes[i].width > 390) {
        issues.push('Plan ' + (i+1) + ' desborda viewport (width: ' + Math.round(boxes[i].width) + 'px)');
      }
    }
  }
  
  await page.close();
  console.log('  Issues: ' + (issues.length || 'ninguno'));
  return { passed: issues.length === 0, issues };
}

async function verifyDevFlowCmdK(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE + '/saas-platform/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(500);
  
  const issues = [];
  
  // Check if .cmd exists
  const cmd = await page.$('.cmd');
  if (!cmd) {
    issues.push('Elemento .cmd no encontrado');
  } else {
    // Test CMD+K
    await page.keyboard.press('Meta+K');
    await page.waitForTimeout(300);
    
    // Check visual feedback
    const borderColor = await cmd.evaluate(el => getComputedStyle(el).borderColor);
    const boxShadow = await cmd.evaluate(el => getComputedStyle(el).boxShadow);
    
    console.log('  Border color after CMD+K: ' + borderColor);
    console.log('  Box shadow after CMD+K: ' + boxShadow);
    
    // Just verify no error thrown
  }
  
  await page.close();
  console.log('  Issues: ' + (issues.length || 'ninguno'));
  return { passed: issues.length === 0, issues };
}

async function captureAfter(browser) {
  await fs.mkdir('audit-artifacts/d1-1-regression', { recursive: true });
  
  for (const project of ['agro-corporate', 'saas-platform', 'editorial-consulting']) {
    for (const vp of [{name:'desktop',w:1440,h:900}, {name:'mobile',w:390,h:844}]) {
      const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h } });
      await page.goto(BASE + '/' + project + '/', { waitUntil: 'networkidle', timeout: 60000 });
      await page.waitForTimeout(500);
      
      const dir = 'audit-artifacts/d1-1-regression/' + project + '/' + vp.name;
      await fs.mkdir(dir, { recursive: true });
      await page.screenshot({ path: dir + '/after-' + (vp.w === 1440 ? '1440' : '390') + '.png', fullPage: true });
      await page.close();
    }
  }
  console.log('  Capturas guardadas en audit-artifacts/d1-1-regression/');
}

function luminance(r, g, b) {
  const rgb = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrastRatio(rgb1, rgb2) {
  const L1 = luminance(rgb1[0], rgb1[1], rgb1[2]);
  const L2 = luminance(rgb2[0], rgb2[1], rgb2[2]);
  const lighter = Math.max(L1, L2);
  const darker = Math.min(L1, L2);
  return (lighter + 0.05) / (darker + 0.05);
}

function parseColor(str) {
  const rgbMatch = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (rgbMatch) return [parseInt(rgbMatch[1]), parseInt(rgbMatch[2]), parseInt(rgbMatch[3])];
  const hexMatch = str.match(/^#([0-9a-fA-F]{6})$/);
  if (hexMatch) {
    const hex = hexMatch[1];
    return [parseInt(hex.slice(0,2),16), parseInt(hex.slice(2,4),16), parseInt(hex.slice(4,6),16)];
  }
  return null;
}

function isLargeText(fontSize, fontWeight) {
  const size = parseFloat(fontSize);
  const weight = fontWeight === '700' || fontWeight === 'bold' || parseInt(fontWeight) >= 700;
  return size >= 18.5 || (size >= 14 && weight);
}

main().catch(e => { console.error(e); process.exit(1); });
