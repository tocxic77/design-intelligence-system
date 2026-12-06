#!/usr/bin/env node
/**
 * Playwright screenshot capture for AgroCorp demo
 * Captures homepage at 1440px and 390px, plus interior sections
 */

import { chromium } from 'playwright';
import fs from 'fs/promises';
import path from 'path';

const DEMO_DIR = path.join(process.cwd(), 'demo', 'agro-corporate');
const SCREENSHOTS_DIR = path.join(DEMO_DIR, 'screenshots');
const BASE_URL = `file://${DEMO_DIR.replace(/\\/g, '/')}/index.html`;

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function capturePage(page, name, viewport) {
  await page.setViewportSize(viewport);
  await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 60000 });
  
  // Wait for fonts and images to load
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
  
  // Scroll to trigger lazy-loaded images
  await page.evaluate(async () => {
    await new Promise(resolve => {
      let totalHeight = 0;
      const distance = 100;
      const timer = setInterval(() => {
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= document.body.scrollHeight - window.innerHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 50);
    });
  });
  
  await page.waitForTimeout(500);
  
  const screenshotPath = path.join(SCREENSHOTS_DIR, `${name}-${viewport.width}w.png`);
  await page.screenshot({ path: screenshotPath, fullPage: true });
  console.log(`✅ ${screenshotPath}`);
  return screenshotPath;
}

async function captureSection(page, sectionId, name, viewport) {
  await page.setViewportSize(viewport);
  await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(500);
  
  // Scroll to section
  await page.locator(sectionId).scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  
  const screenshotPath = path.join(SCREENSHOTS_DIR, `${name}-${viewport.width}w.png`);
  await page.locator(sectionId).screenshot({ path: screenshotPath });
  console.log(`✅ ${screenshotPath}`);
  return screenshotPath;
}

async function main() {
  console.log('🎭 Starting Playwright screenshot capture for AgroCorp...\n');
  
  await ensureDir(SCREENSHOTS_DIR);
  
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  const viewports = [
    { width: 1440, height: 900, name: 'desktop' },
    { width: 390, height: 844, name: 'mobile' },
  ];
  
  // Capture full homepage at both viewports
  console.log('📸 Capturing homepage...');
  for (const vp of viewports) {
    await capturePage(page, 'homepage', vp);
  }
  
  // Capture key sections at both viewports
  const sections = [
    { id: '#tecnologia', name: 'features' },
    { id: '#casos', name: 'case-study' },
    { id: '#contacto', name: 'cta' },
  ];
  
  console.log('\n📸 Capturing sections...');
  for (const section of sections) {
    for (const vp of viewports) {
      try {
        await captureSection(page, section.id, section.name, vp);
      } catch (e) {
        console.log(`⚠️  Section ${section.id} at ${vp.width}w: ${e.message}`);
      }
    }
  }
  
  // Capture hero section specifically
  console.log('\n📸 Capturing hero section...');
  for (const vp of viewports) {
    try {
      await captureSection(page, 'header.hero', 'hero', vp);
    } catch (e) {
      console.log(`⚠️  Hero at ${vp.width}w: ${e.message}`);
    }
  }
  
  // Capture footer
  console.log('\n📸 Capturing footer...');
  for (const vp of viewports) {
    try {
      await captureSection(page, 'footer.footer', 'footer', vp);
    } catch (e) {
      console.log(`⚠️  Footer at ${vp.width}w: ${e.message}`);
    }
  }
  
  await browser.close();
  
  console.log('\n✨ Screenshot capture complete!');
  console.log(`📁 Screenshots saved to: ${SCREENSHOTS_DIR}`);
  
  // List generated files
  const files = await fs.readdir(SCREENSHOTS_DIR);
  console.log('\n📋 Generated screenshots:');
  files.sort().forEach(f => console.log(`   ${f}`));
}

main().catch(console.error);