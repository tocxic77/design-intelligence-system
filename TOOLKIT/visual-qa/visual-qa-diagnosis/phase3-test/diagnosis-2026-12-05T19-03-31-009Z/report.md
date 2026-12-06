# Visual QA Report

**Project:** phase3-test
**URL:** https://example.com
**Generated:** 2026-12-05T19:03:47.255Z
**Browsers:** N/A
**Breakpoints:** N/A

## Summary

| Metric | Count |
|--------|-------|
| Total Findings | 36 |
| Critical | 0 |
| High | 0 |
| Medium | 36 |
| Low | 0 |
| Defects | 36 |
| Intentional | 0 |
| Warnings | 0 |

### By Type

- **accessibility:** 36

### By Browser

- **chromium:** 36

### By Breakpoint

- **mobile:** 9
- **tablet:** 9
- **desktop:** 9
- **wide:** 9

## Findings

### MEDIUM (36)

#### A11Y-1796497412988-m24tdsm38 - accessibility

- **Browser:** chromium | **Breakpoint:** mobile
- **Classification:** defect | **Confidence:** 95%
- **Element:** `html` (`undefined`)

**Evidence:**
```json
{
  "rule": "landmark-one-main",
  "description": "Ensure the document has a main landmark",
  "help": "Document should have one main landmark",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.semantics",
    "best-practice"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure the document has a main landmark
- **Root Cause:** Missing landmark-one-main implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix landmark-one-main: Document should have one main landmark
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497412988-k3tqevytk - accessibility

- **Browser:** chromium | **Breakpoint:** mobile
- **Classification:** defect | **Confidence:** 95%
- **Element:** `html` (`undefined`)

**Evidence:**
```json
{
  "rule": "page-has-heading-one",
  "description": "Ensure that the page, or at least one of its frames contains a level-one heading",
  "help": "Page should contain a level-one heading",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.semantics",
    "best-practice"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Root Cause:** Missing page-has-heading-one implementation
- **Token Gap:** typography.semantic

**Recommendation:**
- **Action:** Fix page-has-heading-one: Page should contain a level-one heading
- **Tokens:** typography.semantic.fontSizes, typography.semantic.fontWeights
- **Effort:** low

---

#### A11Y-1796497412988-cbx05oscz - accessibility

- **Browser:** chromium | **Breakpoint:** mobile
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="en"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497412988-crup00ke4 - accessibility

- **Browser:** chromium | **Breakpoint:** mobile
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="ar"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497412988-laqw7t1gd - accessibility

- **Browser:** chromium | **Breakpoint:** mobile
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="zh"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497412988-plw0o4p3a - accessibility

- **Browser:** chromium | **Breakpoint:** mobile
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="fr"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497412988-i61yl6tz9 - accessibility

- **Browser:** chromium | **Breakpoint:** mobile
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="ru"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497412988-p5natv4b0 - accessibility

- **Browser:** chromium | **Breakpoint:** mobile
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="es"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497412988-ool1zqz8q - accessibility

- **Browser:** chromium | **Breakpoint:** mobile
- **Classification:** defect | **Confidence:** 95%
- **Element:** `a` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497416948-p280yn1ap - accessibility

- **Browser:** chromium | **Breakpoint:** tablet
- **Classification:** defect | **Confidence:** 95%
- **Element:** `html` (`undefined`)

**Evidence:**
```json
{
  "rule": "landmark-one-main",
  "description": "Ensure the document has a main landmark",
  "help": "Document should have one main landmark",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.semantics",
    "best-practice"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure the document has a main landmark
- **Root Cause:** Missing landmark-one-main implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix landmark-one-main: Document should have one main landmark
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497416948-miktindil - accessibility

- **Browser:** chromium | **Breakpoint:** tablet
- **Classification:** defect | **Confidence:** 95%
- **Element:** `html` (`undefined`)

**Evidence:**
```json
{
  "rule": "page-has-heading-one",
  "description": "Ensure that the page, or at least one of its frames contains a level-one heading",
  "help": "Page should contain a level-one heading",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.semantics",
    "best-practice"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Root Cause:** Missing page-has-heading-one implementation
- **Token Gap:** typography.semantic

**Recommendation:**
- **Action:** Fix page-has-heading-one: Page should contain a level-one heading
- **Tokens:** typography.semantic.fontSizes, typography.semantic.fontWeights
- **Effort:** low

---

#### A11Y-1796497416948-3n88xq6z8 - accessibility

- **Browser:** chromium | **Breakpoint:** tablet
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="en"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497416949-qk8daqmr1 - accessibility

- **Browser:** chromium | **Breakpoint:** tablet
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="ar"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497416949-l674b830e - accessibility

- **Browser:** chromium | **Breakpoint:** tablet
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="zh"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497416949-fdjbmty5r - accessibility

- **Browser:** chromium | **Breakpoint:** tablet
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="fr"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497416949-f4320qoin - accessibility

- **Browser:** chromium | **Breakpoint:** tablet
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="ru"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497416949-yrqwwqo1e - accessibility

- **Browser:** chromium | **Breakpoint:** tablet
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="es"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497416949-r9nt2bcgn - accessibility

- **Browser:** chromium | **Breakpoint:** tablet
- **Classification:** defect | **Confidence:** 95%
- **Element:** `a` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497420921-k71q75xez - accessibility

- **Browser:** chromium | **Breakpoint:** desktop
- **Classification:** defect | **Confidence:** 95%
- **Element:** `html` (`undefined`)

**Evidence:**
```json
{
  "rule": "landmark-one-main",
  "description": "Ensure the document has a main landmark",
  "help": "Document should have one main landmark",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.semantics",
    "best-practice"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure the document has a main landmark
- **Root Cause:** Missing landmark-one-main implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix landmark-one-main: Document should have one main landmark
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497420921-mx1uzgdq9 - accessibility

- **Browser:** chromium | **Breakpoint:** desktop
- **Classification:** defect | **Confidence:** 95%
- **Element:** `html` (`undefined`)

**Evidence:**
```json
{
  "rule": "page-has-heading-one",
  "description": "Ensure that the page, or at least one of its frames contains a level-one heading",
  "help": "Page should contain a level-one heading",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.semantics",
    "best-practice"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Root Cause:** Missing page-has-heading-one implementation
- **Token Gap:** typography.semantic

**Recommendation:**
- **Action:** Fix page-has-heading-one: Page should contain a level-one heading
- **Tokens:** typography.semantic.fontSizes, typography.semantic.fontWeights
- **Effort:** low

---

#### A11Y-1796497420921-pykpglvaz - accessibility

- **Browser:** chromium | **Breakpoint:** desktop
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="en"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497420921-tbagbb1k2 - accessibility

- **Browser:** chromium | **Breakpoint:** desktop
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="ar"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497420921-efxv2phnx - accessibility

- **Browser:** chromium | **Breakpoint:** desktop
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="zh"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497420921-yi2tnlqgr - accessibility

- **Browser:** chromium | **Breakpoint:** desktop
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="fr"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497420921-gcff3lq5z - accessibility

- **Browser:** chromium | **Breakpoint:** desktop
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="ru"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497420921-ynpsx0l33 - accessibility

- **Browser:** chromium | **Breakpoint:** desktop
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="es"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497420921-7wayxadkd - accessibility

- **Browser:** chromium | **Breakpoint:** desktop
- **Classification:** defect | **Confidence:** 95%
- **Element:** `a` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497425068-4dhthppla - accessibility

- **Browser:** chromium | **Breakpoint:** wide
- **Classification:** defect | **Confidence:** 95%
- **Element:** `html` (`undefined`)

**Evidence:**
```json
{
  "rule": "landmark-one-main",
  "description": "Ensure the document has a main landmark",
  "help": "Document should have one main landmark",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/landmark-one-main?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.semantics",
    "best-practice"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure the document has a main landmark
- **Root Cause:** Missing landmark-one-main implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix landmark-one-main: Document should have one main landmark
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497425068-59cdx1kua - accessibility

- **Browser:** chromium | **Breakpoint:** wide
- **Classification:** defect | **Confidence:** 95%
- **Element:** `html` (`undefined`)

**Evidence:**
```json
{
  "rule": "page-has-heading-one",
  "description": "Ensure that the page, or at least one of its frames contains a level-one heading",
  "help": "Page should contain a level-one heading",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/page-has-heading-one?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.semantics",
    "best-practice"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Root Cause:** Missing page-has-heading-one implementation
- **Token Gap:** typography.semantic

**Recommendation:**
- **Action:** Fix page-has-heading-one: Page should contain a level-one heading
- **Tokens:** typography.semantic.fontSizes, typography.semantic.fontWeights
- **Effort:** low

---

#### A11Y-1796497425068-zwox3xwks - accessibility

- **Browser:** chromium | **Breakpoint:** wide
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="en"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497425068-q9ercx7co - accessibility

- **Browser:** chromium | **Breakpoint:** wide
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="ar"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497425068-531uuq67s - accessibility

- **Browser:** chromium | **Breakpoint:** wide
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="zh"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497425068-uu9lvj2uz - accessibility

- **Browser:** chromium | **Breakpoint:** wide
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="fr"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497425068-ar8fit47o - accessibility

- **Browser:** chromium | **Breakpoint:** wide
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="ru"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497425068-jh2qr1ygm - accessibility

- **Browser:** chromium | **Breakpoint:** wide
- **Classification:** defect | **Confidence:** 95%
- **Element:** `p[lang="es"]` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

#### A11Y-1796497425068-r3ta9sp18 - accessibility

- **Browser:** chromium | **Breakpoint:** wide
- **Classification:** defect | **Confidence:** 95%
- **Element:** `a` (`undefined`)

**Evidence:**
```json
{
  "rule": "region",
  "description": "Ensure all page content is contained by landmarks",
  "help": "All page content should be contained by landmarks",
  "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/region?application=playwright",
  "impact": "moderate",
  "tags": [
    "cat.keyboard",
    "best-practice",
    "RGAAv4",
    "RGAA-9.2.1"
  ],
  "wcag": []
}
```

**Diagnosis:**
- **Probable Cause:** Ensure all page content is contained by landmarks
- **Root Cause:** Missing region implementation
- **Token Gap:** N/A

**Recommendation:**
- **Action:** Fix region: All page content should be contained by landmarks
- **Tokens:** N/A
- **Effort:** low

---

