# Visual Regression Protocol — Reference Guide

## Overview

Visual regression detects **unintentional visual changes** via pixel-perfect comparison against committed baselines. Runs on every PR and release.

## Baseline Management

### Baseline Structure

```
visual-qa/baseline/
├── main/                    # Main branch baseline
│   ├── chromium/
│   │   ├── mobile/
│   │   │   ├── dashboard-full.png
│   │   │   ├── button-primary.png
│   │   │   └── ...
│   │   ├── tablet/
│   │   ├── desktop/
│   │   └── wide/
│   ├── firefox/
│   └── webkit/
├── v1.0.0/                  # Tagged release baselines
└── v2.0.0/
```

### Baseline Creation

```bash
# Create baseline for current branch
visual-qa baseline:create --project=example-saas --branch=main

# Create baseline for release
visual-qa baseline:create --project=example-saas --tag=v2.0.0
```

### Baseline Update (Approved Changes)

```bash
# Update baseline after approved design changes
visual-qa baseline:update --project=example-saas --branch=main --approve=FIND-001,FIND-002

# Force update (emergency)
visual-qa baseline:update --project=example-saas --branch=main --force
```

## Regression Testing

### Comparison Algorithm (pixelmatch)

```javascript
const pixelmatch = require('pixelmatch');
const { PNG } = require('pngjs');

function compareImages(baselinePath, currentPath, diffPath, options = {}) {
  const baseline = PNG.sync.read(readFileSync(baselinePath));
  const current = PNG.sync.read(readFileSync(currentPath));

  const { width, height } = baseline;
  const diff = new PNG({ width, height });

  const numDiffPixels = pixelmatch(baseline.data, current.data, diff.data, width, height, {
    threshold: options.threshold || 0.1, // 0.1% difference threshold
    includeAA: options.includeAA || false, // Ignore anti-aliasing
    alpha: options.alpha || 0.1, // Alpha threshold
    diffColor: options.diffColor || [255, 0, 0], // Red diff
    diffColorAlt: options.diffColorAlt || [255, 255, 0], // Yellow for AA
  });

  const diffPercent = (numDiffPixels / (width * height)) * 100;

  if (diffPath) {
    writeFileSync(diffPath, PNG.sync.write(diff));
  }

  return {
    pixels: numDiffPixels,
    percent: diffPercent,
    passed: diffPercent <= (options.maxDiffPercent || 0.1),
  };
}
```

### Thresholds

| Context            | Threshold | Rationale                     |
| ------------------ | --------- | ----------------------------- |
| Component fixtures | 0.05%     | Pixel-perfect                 |
| Page screenshots   | 0.1%      | Minor rendering variance      |
| Cross-browser      | 0.2%      | Browser rendering differences |
| Dark mode          | 0.1%      | Same as light                 |

### Test Execution

```bash
# Full regression against main
visual-qa regress --project=example-saas --baseline=main --current=HEAD

# Regression against specific commit
visual-qa regress --project=example-saas --baseline=abc123 --current=HEAD

# Regression with custom threshold
visual-qa regress --project=example-saas --threshold=0.2

# Update baseline for approved changes
visual-qa regress --project=example-saas --baseline=main --update-baseline --approve=FIND-001
```

## CI Integration

```yaml
# .github/workflows/visual-regression.yml
name: Visual Regression
on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  visual-regression:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0 # Need history for baseline comparison
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'pnpm' }
      - run: pnpm install --frozen-lockfile
      - run: pnpm build:all
      - run: pnpm serve:preview & sleep 10

      # Run regression against main branch baseline
      - run: |
          pnpm visual-qa regress \
            --project=example-saas \
            --baseline=main \
            --current=HEAD \
            --output=regression-report.json

      # Upload diffs as artifacts
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: visual-regression-diffs
          path: visual-qa/diffs/

      # Comment on PR with results
      - uses: actions/github-script@v7
        if: always()
        with:
          script: |
            const fs = require('fs');
            const report = JSON.parse(fs.readFileSync('regression-report.json', 'utf-8'));
            const failed = report.results.filter(r => !r.passed);

            if (failed.length > 0) {
              let body = '## 🔴 Visual Regression Failures\n\n';
              for (const f of failed) {
                body += `- **${f.selector}** (${f.browser}/${f.breakpoint}): ${f.diffPercent.toFixed(2)}% diff\n`;
                body += `  ![Diff](${f.diffUrl})\n\n`;
              }
              body += '\n[View full report](artifact-url)';
              github.rest.issues.createComment({
                issue_number: context.payload.pull_request.number,
                owner: context.repo.owner,
                repo: context.repo.repo,
                body
              });
            }
```

## Diff Analysis

### Diff Image Generation

```javascript
// Enhanced diff with annotations
function generateAnnotatedDiff(baseline, current, diff, findings) {
  const annotated = new PNG({ width: baseline.width, height: baseline.height * 2 });

  // Top: baseline
  baseline.data.forEach((v, i) => (annotated.data[i] = v));

  // Bottom: current with diff overlay
  for (let y = 0; y < current.height; y++) {
    for (let x = 0; x < current.width; x++) {
      const idx = (y * current.width + x) * 4;
      const diffIdx = ((y + current.height) * annotated.width + x) * 4;

      if (diff.data[idx + 3] > 0) {
        // Diff pixel - highlight
        annotated.data[diffIdx] = 255; // R
        annotated.data[diffIdx + 1] = 0; // G
        annotated.data[diffIdx + 2] = 0; // B
        annotated.data[diffIdx + 3] = 255; // A
      } else {
        annotated.data[diffIdx] = current.data[idx];
        annotated.data[diffIdx + 1] = current.data[idx + 1];
        annotated.data[diffIdx + 2] = current.data[idx + 2];
        annotated.data[diffIdx + 3] = current.data[idx + 3];
      }
    }
  }

  // Annotate findings
  for (const finding of findings) {
    drawBoundingBox(annotated, finding.geometry, [0, 255, 0]);
    drawLabel(annotated, finding.geometry, finding.id);
  }

  return annotated;
}
```

### Diff Classification

```javascript
function classifyDiff(diffPercent, finding) {
  if (diffPercent === 0) return 'identical';
  if (diffPercent < 0.05) return 'noise';
  if (diffPercent < 0.1) return 'minor';
  if (diffPercent < 0.5) return 'moderate';
  if (diffPercent < 2.0) return 'major';
  return 'complete';
}
```

## Baseline Approval Workflow

### 1. Regression Detected

```
PR opened → Visual Regression runs → Diffs found
```

### 2. Review

- Designer reviews diff images
- Classify each: **Intentional** / **Defect** / **Noise**

### 3. Decision

```bash
# Intentional: Update baseline
visual-qa baseline:update --approve=FIND-001,FIND-003

# Defect: Fix code, re-run
# (baseline unchanged)

# Noise: Adjust threshold or ignore region
visual-qa baseline:update --ignore-region=".hero-animation" --approve=FIND-002
```

### 4. Baseline Updated

```
Baseline updated → PR passes → Merge
```

## Anti-Patterns

| Anti-Pattern           | Problem             | Fix                              |
| ---------------------- | ------------------- | -------------------------------- |
| No baseline            | Nothing to compare  | Create baseline for main         |
| Baseline never updated | False positives     | Update on approved changes       |
| Single threshold       | Too strict/lenient  | Context-aware thresholds         |
| No cross-browser       | Browser bugs missed | Test Chromium + Firefox + WebKit |
| Ignoring diffs         | Visual debt         | Classify every diff              |
| No diff annotations    | Hard to locate      | Bounding boxes + labels          |
| Testing only desktop   | Mobile regressions  | All 4 breakpoints                |
