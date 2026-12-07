/**
 * Visual QA Inspect Module
 * Runs all 13 inspection capabilities across browsers and breakpoints
 */

import { chromium, firefox, webkit } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
import fs from 'fs-extra';
import path from 'path';
import ora from 'ora';
import {
  BREAKPOINTS,
  BROWSERS,
  INSPECTION_CAPABILITIES,
  SEVERITY,
  CLASSIFICATION,
} from './index.js';
import { generateReport } from './report.js';

const browserMap = { chromium, firefox, webkit };

export async function inspect(options) {
  const { url, project, browsers, breakpoints, outputDir, headless, threshold } = options;

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const runDir = path.join(outputDir, project, timestamp);
  await fs.ensureDir(runDir);
  await fs.ensureDir(path.join(runDir, 'screenshots'));
  await fs.ensureDir(path.join(runDir, 'diffs'));

  const allFindings = [];
  const runInfo = { url, project, timestamp, browsers, breakpoints, threshold };

  for (const browserName of browsers) {
    const browserType = browserMap[browserName];
    if (!browserType) {
      console.warn(`Unknown browser: ${browserName}`);
      continue;
    }

    const browser = await browserType.launch({ headless });

    for (const bpName of breakpoints) {
      const bp = BREAKPOINTS[bpName];
      if (!bp) {
        console.warn(`Unknown breakpoint: ${bpName}`);
        continue;
      }

      const context = await browser.newContext({
        viewport: { width: bp.width, height: bp.height },
        deviceScaleFactor: 1,
        colorScheme: 'light',
        reducedMotion: 'no-preference',
        forcedColors: 'none',
      });

      const page = await context.newPage();

      try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
        await page.waitForLoadState('domcontentloaded');
        await waitForFonts(page);

        const screenshotPath = path.join(
          runDir,
          'screenshots',
          `${project}-${browserName}-${bpName}.png`
        );
        await page.screenshot({ path: screenshotPath, fullPage: true });

        // Run all 13 inspection capabilities
        const findings = await runInspections(page, {
          project,
          browser: browserName,
          breakpoint: bpName,
          bp,
          url,
          screenshotPath,
          threshold,
          runDir,
        });

        allFindings.push(...findings);
      } catch (error) {
        console.error(`Error inspecting ${browserName}/${bpName}:`, error.message);
        allFindings.push(createErrorFinding(project, browserName, bpName, error.message));
      } finally {
        await context.close();
      }
    }

    await browser.close();
  }

  // Test special modes
  await testSpecialModes(url, project, runDir, allFindings);

  // Generate report
  const report = await generateReport(allFindings, runInfo, runDir);

  return {
    reportPath: report.path,
    findings: allFindings,
    summary: report.summary,
    runDir,
  };
}

async function runInspections(page, context) {
  const findings = [];

  // 1. Computed Styles - Token compliance
  findings.push(...(await inspectComputedStyles(page, context)));

  // 2. Geometry - Bounding boxes, viewport bounds
  findings.push(...(await inspectGeometry(page, context)));

  // 3. DOM Structure - Semantics, ARIA, composition
  findings.push(...(await inspectDOMStructure(page, context)));

  // 4. Typography - Font loading, scale, readability
  findings.push(...(await inspectTypography(page, context)));

  // 5. Box Model - Padding, margin, border, gap
  findings.push(...(await inspectBoxModel(page, context)));

  // 6. Positioning - z-index, stacking contexts
  findings.push(...(await inspectPositioning(page, context)));

  // 7. Scroll Dimensions - Scrollable areas, overflow
  findings.push(...(await inspectScrollDimensions(page, context)));

  // 8. Overflow - Horizontal/vertical classification
  findings.push(...(await inspectOverflow(page, context)));

  // 9. Off-Viewport - Elements escaping viewport
  findings.push(...(await inspectOffViewport(page, context)));

  // 10. Overlaps - Intersection, z-index conflicts
  findings.push(...(await inspectOverlaps(page, context)));

  // 11. Responsive - Already handled by breakpoint loop

  // 12. Accessibility - axe-core WCAG 2.1 AA
  findings.push(...(await inspectAccessibility(page, context)));

  // 13. Visual Regression - pixelmatch vs baseline
  findings.push(...(await inspectVisualRegression(page, context)));

  return findings;
}

// 1. Computed Styles - Token Compliance
async function inspectComputedStyles(page, context) {
  const findings = [];

  const tokenMappings = await page.evaluate(() => {
    const elements = document.querySelectorAll('*');
    const results = [];

    for (const el of elements) {
      const styles = window.getComputedStyle(el);
      const computed = {
        color: styles.color,
        backgroundColor: styles.backgroundColor,
        borderColor: styles.borderColor,
        fontSize: styles.fontSize,
        fontFamily: styles.fontFamily,
        lineHeight: styles.lineHeight,
        letterSpacing: styles.letterSpacing,
        padding: styles.padding,
        margin: styles.margin,
        borderRadius: styles.borderRadius,
        boxShadow: styles.boxShadow,
        zIndex: styles.zIndex,
      };

      // Check for hardcoded values (not CSS custom properties)
      const hardcoded = [];
      for (const [prop, value] of Object.entries(computed)) {
        if (
          value &&
          !value.includes('var(') &&
          !value.includes('rgb') &&
          !value.includes('rgba') &&
          value !== '0px' &&
          value !== '0' &&
          value !== 'none' &&
          value !== 'normal' &&
          !value.startsWith('rgba(0, 0, 0, 0)')
        ) {
          // Check if it's a likely design token value
          if (/^\d+(\.\d+)?(px|rem|em|%)$/.test(value) || /^#[0-9a-fA-F]{3,8}$/.test(value)) {
            hardcoded.push({ property: prop, value });
          }
        }
      }

      if (hardcoded.length > 0) {
        results.push({
          selector: getSelector(el),
          tagName: el.tagName.toLowerCase(),
          hardcoded,
          computedStyles: computed,
        });
      }
    }
    return results;
  });

  for (const item of tokenMappings) {
    for (const hc of item.hardcoded) {
      findings.push(
        createFinding({
          ...context,
          type: 'token-mismatch',
          severity: SEVERITY.MEDIUM,
          classification: CLASSIFICATION.DEFECT,
          element: { selector: item.selector, tagName: item.tagName },
          evidence: {
            property: hc.property,
            computedValue: hc.value,
            tokenValue: 'CSS custom property expected',
          },
          diagnosis: {
            probableCause: `Hardcoded ${hc.property} value found`,
            rootCause: 'Component not using semantic token references',
            tokenGap: `semantic token for ${hc.property}`,
          },
          recommendation: {
            action: `Replace hardcoded ${hc.property} with semantic token`,
            tokens: [`color.semantic`, `spacing.semantic`, `typography.semantic`],
            effort: 'low',
          },
        })
      );
    }
  }

  return findings;
}

// 2. Geometry
async function inspectGeometry(page, context) {
  const findings = [];

  const geometries = await page.evaluate(() => {
    const elements = document.querySelectorAll('*');
    const results = [];

    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      if (rect.width > viewportWidth || rect.right > viewportWidth) {
        results.push({
          selector: getSelector(el),
          tagName: el.tagName.toLowerCase(),
          rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
          viewport: { width: viewportWidth, height: viewportHeight },
          issue: 'element-exceeds-viewport',
        });
      }

      if (rect.width === 0 && rect.height === 0 && el.offsetParent !== null) {
        results.push({
          selector: getSelector(el),
          tagName: el.tagName.toLowerCase(),
          rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
          issue: 'zero-dimensions',
        });
      }
    }
    return results;
  });

  for (const geom of geometries) {
    if (geom.issue === 'element-exceeds-viewport') {
      findings.push(
        createFinding({
          ...context,
          type: 'overflow',
          severity: SEVERITY.HIGH,
          classification: CLASSIFICATION.DEFECT,
          element: { selector: geom.selector, tagName: geom.tagName },
          evidence: { elementWidth: geom.rect.width, viewportWidth: geom.viewport.width },
          diagnosis: {
            probableCause: 'Element width exceeds viewport',
            rootCause: 'Missing max-width constraint or responsive breakpoint handling',
            tokenGap: 'maxWidth.semantic or spacing.semantic.layout.gutter',
          },
          recommendation: {
            action: 'Add max-width constraint using semantic token',
            tokens: ['maxWidth.semantic.standard', 'spacing.semantic.layout.gutter'],
            effort: 'low',
          },
        })
      );
    }
  }

  return findings;
}

// 3. DOM Structure
async function inspectDOMStructure(page, context) {
  const findings = [];

  const structure = await page.evaluate(() => {
    const issues = [];

    // Check for missing landmarks
    const landmarks = document.querySelectorAll(
      '[role="main"], [role="navigation"], [role="banner"], [role="contentinfo"], main, nav, header, footer'
    );
    if (landmarks.length === 0) {
      issues.push({
        type: 'missing-landmarks',
        description: 'No ARIA landmarks or semantic HTML5 elements found',
      });
    }

    // Check for missing labels on inputs
    const inputs = document.querySelectorAll('input:not([type="hidden"]), textarea, select');
    for (const input of inputs) {
      const id = input.id;
      const label = id ? document.querySelector(`label[for="${id}"]`) : null;
      const ariaLabel = input.getAttribute('aria-label');
      const ariaLabelledby = input.getAttribute('aria-labelledby');

      if (!label && !ariaLabel && !ariaLabelledby) {
        issues.push({
          type: 'missing-label',
          selector: getSelector(input),
          tagName: input.tagName.toLowerCase(),
          description: 'Form input missing accessible label',
        });
      }
    }

    // Check for missing alt on images
    const images = document.querySelectorAll('img');
    for (const img of images) {
      if (!img.hasAttribute('alt')) {
        issues.push({
          type: 'missing-alt',
          selector: getSelector(img),
          description: 'Image missing alt attribute',
        });
      }
    }

    // Check heading hierarchy
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    let lastLevel = 0;
    for (const h of headings) {
      const level = parseInt(h.tagName[1]);
      if (lastLevel > 0 && level > lastLevel + 1) {
        issues.push({
          type: 'heading-skip',
          selector: getSelector(h),
          description: `Heading level jumps from h${lastLevel} to h${level}`,
        });
      }
      lastLevel = level;
    }

    return issues;
  });

  for (const issue of structure) {
    const severity = issue.type === 'missing-label' ? SEVERITY.HIGH : SEVERITY.MEDIUM;
    findings.push(
      createFinding({
        ...context,
        type: 'dom-structure',
        severity,
        classification: CLASSIFICATION.DEFECT,
        element: { selector: issue.selector, tagName: issue.tagName },
        evidence: { description: issue.description },
        diagnosis: {
          probableCause: issue.description,
          rootCause: 'Missing semantic HTML or ARIA attributes',
          tokenGap: 'N/A',
        },
        recommendation: {
          action: `Fix ${issue.type}: ${issue.description}`,
          tokens: [],
          effort: 'low',
        },
      })
    );
  }

  return findings;
}

// 4. Typography
async function inspectTypography(page, context) {
  const findings = [];

  const typo = await page.evaluate(() => {
    const elements = document.querySelectorAll(
      'p, h1, h2, h3, h4, h5, h6, span, div, a, button, label'
    );
    const results = [];

    for (const el of elements) {
      const styles = window.getComputedStyle(el);
      const fontSize = parseFloat(styles.fontSize);
      const lineHeight = styles.lineHeight === 'normal' ? 1.2 : parseFloat(styles.lineHeight);
      const textContent = el.textContent?.trim();

      if (!textContent || textContent.length < 10) continue;

      // Measure (characters per line)
      const rect = el.getBoundingClientRect();
      const charWidth = fontSize * 0.6; // approximate
      const measure = rect.width / charWidth;

      if (lineHeight < 1.5) {
        results.push({
          selector: getSelector(el),
          tagName: el.tagName.toLowerCase(),
          issue: 'low-line-height',
          fontSize,
          lineHeight,
          measure,
        });
      }

      if (measure > 75 || measure < 45) {
        results.push({
          selector: getSelector(el),
          tagName: el.tagName.toLowerCase(),
          issue: 'poor-measure',
          fontSize,
          lineHeight,
          measure,
        });
      }
    }
    return results;
  });

  for (const item of typo) {
    findings.push(
      createFinding({
        ...context,
        type: 'typography',
        severity: SEVERITY.MEDIUM,
        classification: CLASSIFICATION.DEFECT,
        element: { selector: item.selector, tagName: item.tagName },
        evidence: {
          fontSize: item.fontSize,
          lineHeight: item.lineHeight,
          measure: item.measure,
          issue: item.issue,
        },
        diagnosis: {
          probableCause:
            item.issue === 'low-line-height'
              ? 'Line height below 1.5'
              : 'Measure outside 45-75ch range',
          rootCause: 'Typography tokens not applied or incorrect values',
          tokenGap: 'typography.semantic.lineHeights or typography.semantic.fontSizes',
        },
        recommendation: {
          action:
            item.issue === 'low-line-height'
              ? 'Increase line-height to ≥1.5'
              : 'Adjust font-size or container width for proper measure',
          tokens: ['typography.semantic.lineHeights', 'typography.semantic.fontSizes'],
          effort: 'low',
        },
      })
    );
  }

  return findings;
}

// 5. Box Model
async function inspectBoxModel(page, context) {
  const findings = [];

  const boxModel = await page.evaluate(() => {
    const elements = document.querySelectorAll('*');
    const results = [];

    for (const el of elements) {
      const styles = window.getComputedStyle(el);

      // Check for hardcoded spacing values
      const spacingProps = [
        'padding',
        'paddingTop',
        'paddingRight',
        'paddingBottom',
        'paddingLeft',
        'margin',
        'marginTop',
        'marginRight',
        'marginBottom',
        'marginLeft',
        'gap',
        'rowGap',
        'columnGap',
      ];

      for (const prop of spacingProps) {
        const value = styles[prop];
        if (value && /^\d+(\.\d+)?px$/.test(value) && value !== '0px') {
          const px = parseFloat(value);
          // Check if it aligns with 4px base spacing scale
          if (
            px % 4 !== 0 &&
            px !== 2 &&
            px !== 6 &&
            px !== 10 &&
            px !== 14 &&
            px !== 18 &&
            px !== 22 &&
            px !== 26 &&
            px !== 30
          ) {
            results.push({
              selector: getSelector(el),
              tagName: el.tagName.toLowerCase(),
              property: prop,
              value: px,
              issue: 'non-token-spacing',
            });
          }
        }
      }

      // Check border radius
      const radius = styles.borderRadius;
      if (radius && /^\d+(\.\d+)?px$/.test(radius) && radius !== '0px') {
        const px = parseFloat(radius);
        if (![2, 4, 6, 8, 10, 12, 16, 9999].includes(px)) {
          results.push({
            selector: getSelector(el),
            tagName: el.tagName.toLowerCase(),
            property: 'borderRadius',
            value: px,
            issue: 'non-token-radius',
          });
        }
      }
    }
    return results;
  });

  for (const item of boxModel) {
    findings.push(
      createFinding({
        ...context,
        type: 'box-model',
        severity: SEVERITY.MEDIUM,
        classification: CLASSIFICATION.DEFECT,
        element: { selector: item.selector, tagName: item.tagName },
        evidence: { property: item.property, computedValue: `${item.value}px` },
        diagnosis: {
          probableCause: `Hardcoded ${item.property} value`,
          rootCause: 'Component not using spacing or border radius tokens',
          tokenGap: item.property.includes('Radius')
            ? 'border.semantic.radius'
            : 'spacing.semantic',
        },
        recommendation: {
          action: `Replace with semantic token`,
          tokens: item.property.includes('Radius')
            ? ['border.semantic.radius.component']
            : ['spacing.semantic.component'],
          effort: 'low',
        },
      })
    );
  }

  return findings;
}

// 6. Positioning
async function inspectPositioning(page, context) {
  const findings = [];

  const positioning = await page.evaluate(() => {
    const elements = document.querySelectorAll(
      '[style*="position"], .fixed, .sticky, .absolute, .relative'
    );
    const results = [];

    for (const el of elements) {
      const styles = window.getComputedStyle(el);
      const zIndex = styles.zIndex;

      if (zIndex !== 'auto') {
        const z = parseInt(zIndex);
        // Check against common semantic z-index layers
        const semanticLayers = [0, 100, 200, 300, 400, 500, 600, 700];
        if (!semanticLayers.includes(z) && z > 0) {
          results.push({
            selector: getSelector(el),
            tagName: el.tagName.toLowerCase(),
            zIndex: z,
            issue: 'non-semantic-zindex',
          });
        }
      }
    }
    return results;
  });

  for (const item of positioning) {
    findings.push(
      createFinding({
        ...context,
        type: 'positioning',
        severity: SEVERITY.LOW,
        classification: CLASSIFICATION.WARNING,
        element: { selector: item.selector, tagName: item.tagName },
        evidence: { zIndex: item.zIndex },
        diagnosis: {
          probableCause: 'Arbitrary z-index value used',
          rootCause: 'Not using semantic z-index tokens',
          tokenGap: 'zIndex.semantic',
        },
        recommendation: {
          action: 'Use semantic z-index token',
          tokens: ['zIndex.semantic'],
          effort: 'low',
        },
      })
    );
  }

  return findings;
}

// 7. Scroll Dimensions
async function inspectScrollDimensions(page, context) {
  const findings = [];

  const scroll = await page.evaluate(() => {
    const results = [];

    // Check for scrollable containers without visible indicators
    const containers = document.querySelectorAll('[style*="overflow"], .scroll, [class*="scroll"]');
    for (const el of containers) {
      const styles = window.getComputedStyle(el);
      if (styles.overflow === 'auto' || styles.overflow === 'scroll') {
        const hasScrollbar = el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth;
        if (hasScrollbar) {
          results.push({
            selector: getSelector(el),
            tagName: el.tagName.toLowerCase(),
            scrollHeight: el.scrollHeight,
            clientHeight: el.clientHeight,
            scrollWidth: el.scrollWidth,
            clientWidth: el.clientWidth,
          });
        }
      }
    }

    return results;
  });

  for (const item of scroll) {
    findings.push(
      createFinding({
        ...context,
        type: 'scroll-dimensions',
        severity: SEVERITY.LOW,
        classification: CLASSIFICATION.WARNING,
        element: { selector: item.selector, tagName: item.tagName },
        evidence: { scrollHeight: item.scrollHeight, clientHeight: item.clientHeight },
        diagnosis: {
          probableCause: 'Scrollable content detected',
          rootCause: 'May need visual scroll indicator',
          tokenGap: 'N/A',
        },
        recommendation: {
          action: 'Consider adding scroll indicator or shadow',
          tokens: [],
          effort: 'low',
        },
      })
    );
  }

  return findings;
}

// 8. Overflow
async function inspectOverflow(page, context) {
  const findings = [];

  const overflow = await page.evaluate(() => {
    const results = [];
    const elements = document.querySelectorAll('*');

    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      const styles = window.getComputedStyle(el);

      // Horizontal overflow
      if (rect.right > window.innerWidth || rect.left < 0) {
        results.push({
          selector: getSelector(el),
          tagName: el.tagName.toLowerCase(),
          rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
          viewportWidth: window.innerWidth,
          direction: rect.left < 0 ? 'left' : 'right',
          type: 'horizontal',
        });
      }

      // Check for text overflow without ellipsis
      if (
        styles.textOverflow === 'clip' &&
        styles.overflow === 'hidden' &&
        styles.whiteSpace === 'nowrap'
      ) {
        const textWidth = el.scrollWidth;
        const containerWidth = el.clientWidth;
        if (textWidth > containerWidth) {
          results.push({
            selector: getSelector(el),
            tagName: el.tagName.toLowerCase(),
            type: 'text-clipped',
          });
        }
      }
    }
    return results;
  });

  for (const item of overflow) {
    const severity =
      item.type === 'horizontal' && context.breakpoint === 'mobile'
        ? SEVERITY.CRITICAL
        : SEVERITY.HIGH;
    findings.push(
      createFinding({
        ...context,
        type: 'overflow',
        severity,
        classification: CLASSIFICATION.DEFECT,
        element: { selector: item.selector, tagName: item.tagName },
        evidence: item,
        diagnosis: {
          probableCause:
            item.type === 'horizontal'
              ? 'Element exceeds viewport bounds'
              : 'Text clipped without ellipsis',
          rootCause:
            item.type === 'horizontal'
              ? 'Missing responsive constraints'
              : 'Missing text-overflow: ellipsis',
          tokenGap: item.type === 'horizontal' ? 'maxWidth.semantic' : 'typography.semantic',
        },
        recommendation: {
          action:
            item.type === 'horizontal'
              ? 'Add max-width or responsive layout'
              : 'Add text-overflow: ellipsis',
          tokens: item.type === 'horizontal' ? ['maxWidth.semantic'] : ['typography.semantic'],
          effort: 'low',
        },
      })
    );
  }

  return findings;
}

// 9. Off-Viewport
async function inspectOffViewport(page, context) {
  const findings = [];

  const offViewport = await page.evaluate(() => {
    const results = [];
    const elements = document.querySelectorAll(
      '[style*="position: fixed"], [style*="position: sticky"], .fixed, .sticky'
    );

    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      if (
        rect.top < 0 ||
        rect.bottom > window.innerHeight ||
        rect.left < 0 ||
        rect.right > window.innerWidth
      ) {
        results.push({
          selector: getSelector(el),
          tagName: el.tagName.toLowerCase(),
          rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
          viewport: { width: window.innerWidth, height: window.innerHeight },
        });
      }
    }
    return results;
  });

  for (const item of offViewport) {
    findings.push(
      createFinding({
        ...context,
        type: 'off-viewport',
        severity: SEVERITY.HIGH,
        classification: CLASSIFICATION.DEFECT,
        element: { selector: item.selector, tagName: item.tagName },
        evidence: item,
        diagnosis: {
          probableCause: 'Fixed/sticky element positioned outside viewport',
          rootCause: 'Positioning without viewport constraints',
          tokenGap: 'zIndex.semantic, spacing.semantic.layout',
        },
        recommendation: {
          action: 'Constrain positioning to viewport bounds',
          tokens: ['zIndex.semantic', 'spacing.semantic.layout'],
          effort: 'medium',
        },
      })
    );
  }

  return findings;
}

// 10. Overlaps
async function inspectOverlaps(page, context) {
  const findings = [];

  const overlaps = await page.evaluate(() => {
    const results = [];
    const elements = document.querySelectorAll('*');
    const rects = [];

    for (const el of elements) {
      const styles = window.getComputedStyle(el);
      if (styles.display === 'none' || styles.visibility === 'hidden' || styles.opacity === '0')
        continue;

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      rects.push({ el, rect, zIndex: styles.zIndex });
    }

    // Check for overlaps
    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i];
        const b = rects[j];

        const overlap = !(
          a.rect.right <= b.rect.left ||
          a.rect.left >= b.rect.right ||
          a.rect.bottom <= b.rect.top ||
          a.rect.top >= b.rect.bottom
        );

        if (overlap) {
          // Check if it's a stacking context issue
          const zA = a.zIndex !== 'auto' ? parseInt(a.zIndex) : 0;
          const zB = b.zIndex !== 'auto' ? parseInt(b.zIndex) : 0;

          results.push({
            selectorA: getSelector(a.el),
            selectorB: getSelector(b.el),
            tagNameA: a.el.tagName.toLowerCase(),
            tagNameB: b.el.tagName.toLowerCase(),
            zIndexA: zA,
            zIndexB: zB,
            rectA: a.rect,
            rectB: b.rect,
          });
        }
      }
    }
    return results;
  });

  for (const item of overlaps) {
    // Filter out expected overlaps (modals, tooltips, dropdowns)
    const isExpected =
      item.selectorA.includes('modal') ||
      item.selectorA.includes('tooltip') ||
      item.selectorA.includes('dropdown') ||
      item.selectorA.includes('popover') ||
      item.selectorB.includes('modal') ||
      item.selectorB.includes('tooltip') ||
      item.selectorB.includes('dropdown') ||
      item.selectorB.includes('popover');

    if (!isExpected) {
      findings.push(
        createFinding({
          ...context,
          type: 'overlaps',
          severity: SEVERITY.MEDIUM,
          classification: CLASSIFICATION.DEFECT,
          element: { selector: item.selectorA, tagName: item.tagNameA },
          evidence: {
            overlappingElement: item.selectorB,
            zIndexA: item.zIndexA,
            zIndexB: item.zIndexB,
          },
          diagnosis: {
            probableCause: 'Elements overlapping unexpectedly',
            rootCause: 'z-index not managed with semantic tokens',
            tokenGap: 'zIndex.semantic',
          },
          recommendation: {
            action: 'Apply correct semantic z-index tokens',
            tokens: ['zIndex.semantic'],
            effort: 'low',
          },
        })
      );
    }
  }

  return findings;
}

// 12. Accessibility - axe-core
async function inspectAccessibility(page, context) {
  const findings = [];

  try {
    const results = await new AxeBuilder({ page }).analyze();

    for (const violation of results.violations) {
      const severity = mapAxeImpact(violation.impact);

      for (const node of violation.nodes) {
        findings.push(
          createFinding({
            ...context,
            type: 'accessibility',
            severity,
            classification: CLASSIFICATION.DEFECT,
            element: { selector: node.target.join(' '), html: node.html },
            evidence: {
              rule: violation.id,
              description: violation.description,
              help: violation.help,
              impact: violation.impact,
              wcag: violation.tags.filter(t => t.startsWith('wcag')),
            },
            diagnosis: {
              probableCause: violation.description,
              rootCause: 'Missing accessibility implementation',
              tokenGap: violation.id.includes('color')
                ? 'color.semantic'
                : violation.id.includes('focus')
                  ? 'shadow.semantic.focusRing'
                  : violation.id.includes('keyboard')
                    ? 'N/A'
                    : 'N/A',
            },
            recommendation: {
              action: `Fix ${violation.id}: ${violation.help}`,
              tokens: violation.id.includes('color')
                ? ['color.semantic']
                : violation.id.includes('focus')
                  ? ['shadow.semantic.focusRing']
                  : [],
              effort: violation.impact === 'critical' ? 'high' : 'medium',
            },
          })
        );
      }
    }
  } catch (error) {
    console.error('Accessibility inspection failed:', error.message);
  }

  return findings;
}

function mapAxeImpact(impact) {
  switch (impact) {
    case 'critical':
      return SEVERITY.CRITICAL;
    case 'serious':
      return SEVERITY.HIGH;
    case 'moderate':
      return SEVERITY.MEDIUM;
    case 'minor':
      return SEVERITY.LOW;
    default:
      return SEVERITY.LOW;
  }
}

// 13. Visual Regression
async function inspectVisualRegression(page, context) {
  const findings = [];

  const baselinePath = path.join(
    context.runDir,
    '..',
    'baseline',
    `${context.project}-${context.browser}-${context.breakpoint}.png`
  );

  if (await fs.pathExists(baselinePath)) {
    const currentPath = context.screenshotPath;

    const diffResult = await compareImages(baselinePath, currentPath, context.threshold);

    if (diffResult.mismatch > context.threshold) {
      const diffPath = path.join(
        context.runDir,
        'diffs',
        `${context.project}-${context.browser}-${context.breakpoint}-diff.png`
      );
      await saveDiff(baselinePath, currentPath, diffPath, context.threshold);

      findings.push(
        createFinding({
          ...context,
          type: 'visual-regression',
          severity: diffResult.mismatch > 0.5 ? SEVERITY.HIGH : SEVERITY.MEDIUM,
          classification: CLASSIFICATION.DEFECT,
          element: { selector: 'page', tagName: 'html' },
          evidence: {
            mismatch: diffResult.mismatch,
            threshold: context.threshold,
            baseline: baselinePath,
            current: currentPath,
            diff: diffPath,
          },
          diagnosis: {
            probableCause: 'Visual difference from baseline',
            rootCause: 'Unintentional design change or rendering difference',
            tokenGap: 'Various',
          },
          recommendation: {
            action:
              'Review visual diff. If intentional, approve for baseline update. If not, fix regression.',
            tokens: [],
            effort: 'medium',
          },
        })
      );
    }
  }

  return findings;
}

async function compareImages(baselinePath, currentPath, threshold) {
  return new Promise((resolve, reject) => {
    const baseline = fs.createReadStream(baselinePath).pipe(new PNG());
    const current = fs.createReadStream(currentPath).pipe(new PNG());

    let baselineData, currentData;

    baseline.on('parsed', () => {
      baselineData = baseline;
      checkReady();
    });
    current.on('parsed', () => {
      currentData = current;
      checkReady();
    });

    function checkReady() {
      if (baselineData && currentData) {
        const { width, height } = baselineData;
        const diff = new PNG({ width, height });

        const mismatch = pixelmatch(baselineData.data, currentData.data, diff.data, width, height, {
          threshold,
          includeAA: false,
          alpha: 0.1,
        });

        resolve({ mismatch: mismatch / (width * height) });
      }
    }
  });
}

async function saveDiff(baselinePath, currentPath, diffPath, threshold) {
  const baseline = fs.createReadStream(baselinePath).pipe(new PNG());
  const current = fs.createReadStream(currentPath).pipe(new PNG());

  return new Promise((resolve, reject) => {
    let baselineData, currentData;

    baseline.on('parsed', () => {
      baselineData = baseline;
      checkReady();
    });
    current.on('parsed', () => {
      currentData = current;
      checkReady();
    });

    function checkReady() {
      if (baselineData && currentData) {
        const { width, height } = baselineData;
        const diff = new PNG({ width, height });

        pixelmatch(baselineData.data, currentData.data, diff.data, width, height, {
          threshold,
          includeAA: false,
          alpha: 0.1,
          diffColor: [255, 0, 0],
        });

        diff.pack().pipe(fs.createWriteStream(diffPath)).on('finish', resolve).on('error', reject);
      }
    }
  });
}

// Special Modes Testing
async function testSpecialModes(url, project, runDir, allFindings) {
  const modes = [
    { name: 'reduced-motion', context: { reducedMotion: 'reduce' } },
    { name: 'high-contrast', context: { forcedColors: 'active' } },
    { name: 'dark', context: { colorScheme: 'dark' } },
  ];

  for (const mode of modes) {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      viewport: BREAKPOINTS.desktop,
      ...mode.context,
    });
    const page = await context.newPage();

    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      await waitForFonts(page);

      // Check for reduced motion compliance
      if (mode.name === 'reduced-motion') {
        const hasAnimation = await page.evaluate(() => {
          const animations = document.getAnimations();
          return animations.some(a => a.playState === 'running');
        });

        if (hasAnimation) {
          allFindings.push(
            createFinding({
              project,
              browser: 'chromium',
              breakpoint: 'desktop',
              type: 'accessibility',
              severity: SEVERITY.MEDIUM,
              classification: CLASSIFICATION.DEFECT,
              element: { selector: 'page', tagName: 'html' },
              evidence: {
                mode: 'reduced-motion',
                issue: 'Animations running with prefers-reduced-motion',
              },
              diagnosis: {
                probableCause: 'Animations not respecting prefers-reduced-motion',
                rootCause: 'Missing @media (prefers-reduced-motion: reduce) handlers',
                tokenGap: 'motion.semantic.reduced',
              },
              recommendation: {
                action: 'Add reduced-motion media queries to disable/accelerate animations',
                tokens: ['motion.semantic.reduced'],
                effort: 'medium',
              },
            })
          );
        }
      }

      // Check dark mode
      if (mode.name === 'dark') {
        const bgColor = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
        // Add dark mode specific checks
      }
    } catch (error) {
      console.error(`Special mode ${mode.name} failed:`, error.message);
    } finally {
      await browser.close();
    }
  }
}

async function waitForFonts(page) {
  try {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500); // Allow font rendering to settle
  } catch {
    // Ignore font loading errors
  }
}

function getSelector(element) {
  if (element.id) return `#${element.id}`;
  if (element.className && typeof element.className === 'string') {
    const classes = element.className
      .trim()
      .split(/\s+/)
      .filter(c => c);
    if (classes.length) return `.${classes[0]}`;
  }
  return element.tagName.toLowerCase();
}

function createFinding(base) {
  return {
    id: `FIND-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    project: base.project,
    browser: base.browser,
    breakpoint: base.breakpoint,
    type: base.type,
    severity: base.severity,
    classification: base.classification,
    confidence: 0.85,
    element: base.element,
    evidence: base.evidence,
    diagnosis: base.diagnosis,
    recommendation: base.recommendation,
    timestamp: new Date().toISOString(),
  };
}

function createErrorFinding(project, browser, breakpoint, message) {
  return {
    id: `ERR-${Date.now()}`,
    project,
    browser,
    breakpoint,
    type: 'error',
    severity: SEVERITY.CRITICAL,
    classification: CLASSIFICATION.DEFECT,
    confidence: 1.0,
    element: { selector: 'page', tagName: 'html' },
    evidence: { error: message },
    diagnosis: {
      probableCause: 'Inspection execution failed',
      rootCause: message,
      tokenGap: 'N/A',
    },
    recommendation: {
      action: 'Fix inspection error and re-run',
      tokens: [],
      effort: 'high',
    },
    timestamp: new Date().toISOString(),
  };
}
