# Visual QA Report

**Project:** phase3-test
**URL:** https://example.com
**Generated:** 2026-12-05T21:28:51.350Z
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

#### A11Y-1796506117586-6gnr7ja1k - accessibility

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

#### A11Y-1796506117586-7ebl15c1t - accessibility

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

#### A11Y-1796506117586-3xt1ybh1t - accessibility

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

#### A11Y-1796506117586-zi4own2ou - accessibility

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

#### A11Y-1796506117586-5ucl7r71h - accessibility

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

#### A11Y-1796506117586-ui8ny0to7 - accessibility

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

#### A11Y-1796506117586-bv427hp2v - accessibility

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

#### A11Y-1796506117586-o5fl275ec - accessibility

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

#### A11Y-1796506117586-j2nc12y97 - accessibility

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

#### A11Y-1796506121489-s7lws7ltt - accessibility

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

#### A11Y-1796506121489-qlko0igh4 - accessibility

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

#### A11Y-1796506121489-84w3s3zec - accessibility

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

#### A11Y-1796506121489-pqxxs77lm - accessibility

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

#### A11Y-1796506121489-8c0ehe50q - accessibility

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

#### A11Y-1796506121489-eoi2uiywt - accessibility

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

#### A11Y-1796506121489-um9bqakje - accessibility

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

#### A11Y-1796506121489-u246t9ovg - accessibility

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

#### A11Y-1796506121489-k0icvemvh - accessibility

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

#### A11Y-1796506125342-2qtps5k2n - accessibility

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

#### A11Y-1796506125342-prs2iigi2 - accessibility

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

#### A11Y-1796506125342-3b1xxm4t8 - accessibility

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

#### A11Y-1796506125342-pnou1tr97 - accessibility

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

#### A11Y-1796506125342-n5w8t3u9q - accessibility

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

#### A11Y-1796506125342-i2p795oje - accessibility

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

#### A11Y-1796506125342-nw3lv9zdb - accessibility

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

#### A11Y-1796506125342-y3arrf2mr - accessibility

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

#### A11Y-1796506125342-yyn7heyr3 - accessibility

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

#### A11Y-1796506129175-mzd6oaj2h - accessibility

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

#### A11Y-1796506129175-m795wgmrw - accessibility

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

#### A11Y-1796506129175-e4f4cru99 - accessibility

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

#### A11Y-1796506129175-ow9zvvb38 - accessibility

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

#### A11Y-1796506129175-3l3ure8tn - accessibility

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

#### A11Y-1796506129175-73ow7jak8 - accessibility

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

#### A11Y-1796506129175-esqkkwmu3 - accessibility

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

#### A11Y-1796506129175-kvtzc7pi7 - accessibility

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

#### A11Y-1796506129175-p6kcv8aol - accessibility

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

