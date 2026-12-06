# Visual QA Report

**Project:** phase3-test
**URL:** https://example.com
**Generated:** 2026-12-05T18:58:29.315Z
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

#### A11Y-1796497095240-thmf2zui9 - accessibility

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

#### A11Y-1796497095240-4edk1hv1v - accessibility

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

#### A11Y-1796497095240-azryigmzd - accessibility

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

#### A11Y-1796497095240-o2z9kdyob - accessibility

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

#### A11Y-1796497095240-bp9xzio56 - accessibility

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

#### A11Y-1796497095240-27n011l2v - accessibility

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

#### A11Y-1796497095240-4co2qag4a - accessibility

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

#### A11Y-1796497095240-7r0dctdrk - accessibility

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

#### A11Y-1796497095240-9bkmaqo7w - accessibility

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

#### A11Y-1796497098917-g9692yuaf - accessibility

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

#### A11Y-1796497098917-mwgxacy4y - accessibility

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

#### A11Y-1796497098917-mi9fp2uar - accessibility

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

#### A11Y-1796497098917-sm0m6zmm3 - accessibility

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

#### A11Y-1796497098917-hoxhl41w0 - accessibility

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

#### A11Y-1796497098917-33gd8l74m - accessibility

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

#### A11Y-1796497098917-rm5jjqxdy - accessibility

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

#### A11Y-1796497098917-016z7my8w - accessibility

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

#### A11Y-1796497098917-ufa7vva6c - accessibility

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

#### A11Y-1796497102937-02t5jdnus - accessibility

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

#### A11Y-1796497102937-n6oslamkh - accessibility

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

#### A11Y-1796497102937-gvnpykibs - accessibility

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

#### A11Y-1796497102937-y5o4ywghn - accessibility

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

#### A11Y-1796497102937-5uzo8tmdc - accessibility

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

#### A11Y-1796497102937-7jzrs51he - accessibility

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

#### A11Y-1796497102937-tmavsecqh - accessibility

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

#### A11Y-1796497102937-4e1oiq2kp - accessibility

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

#### A11Y-1796497102937-1wi5zdw9k - accessibility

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

#### A11Y-1796497107049-w7t03mjrv - accessibility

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

#### A11Y-1796497107049-bvnhlxru6 - accessibility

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

#### A11Y-1796497107049-wpt5bzj58 - accessibility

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

#### A11Y-1796497107049-sr73qv979 - accessibility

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

#### A11Y-1796497107049-1v5p1o5lk - accessibility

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

#### A11Y-1796497107049-bniasjwco - accessibility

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

#### A11Y-1796497107049-rq2leraky - accessibility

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

#### A11Y-1796497107049-e9xxa3sl9 - accessibility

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

#### A11Y-1796497107049-2smw6xo69 - accessibility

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

