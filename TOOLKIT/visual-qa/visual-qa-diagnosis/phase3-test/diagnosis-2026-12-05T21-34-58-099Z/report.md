# Visual QA Report

**Project:** phase3-test
**URL:** https://example.com
**Generated:** 2026-12-05T21:35:14.458Z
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

#### A11Y-1796506500289-7um7yjsq3 - accessibility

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

#### A11Y-1796506500289-gl0ph0d4h - accessibility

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

#### A11Y-1796506500290-15ygd1axx - accessibility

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

#### A11Y-1796506500290-p62knjvht - accessibility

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

#### A11Y-1796506500290-jily1s4jt - accessibility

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

#### A11Y-1796506500290-jr6zf4a4z - accessibility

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

#### A11Y-1796506500290-exfo3q8pq - accessibility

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

#### A11Y-1796506500290-40ddvqej6 - accessibility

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

#### A11Y-1796506500290-utgbxtoxm - accessibility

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

#### A11Y-1796506504237-w577cb7ei - accessibility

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

#### A11Y-1796506504237-dgiki8z14 - accessibility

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

#### A11Y-1796506504237-5c914wksd - accessibility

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

#### A11Y-1796506504237-srlj61aft - accessibility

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

#### A11Y-1796506504237-ncdblbou4 - accessibility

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

#### A11Y-1796506504237-62pkqfxbz - accessibility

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

#### A11Y-1796506504237-budqzssm0 - accessibility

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

#### A11Y-1796506504237-3oj8it1x6 - accessibility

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

#### A11Y-1796506504237-kqemi6vzv - accessibility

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

#### A11Y-1796506508159-g1vh3opme - accessibility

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

#### A11Y-1796506508160-c388oyjqs - accessibility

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

#### A11Y-1796506508160-q9qahu1a8 - accessibility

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

#### A11Y-1796506508160-b4ycpcvn6 - accessibility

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

#### A11Y-1796506508160-nso71zqxv - accessibility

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

#### A11Y-1796506508160-xhmsz4u5z - accessibility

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

#### A11Y-1796506508160-f4zesebmm - accessibility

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

#### A11Y-1796506508160-gs0933mvg - accessibility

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

#### A11Y-1796506508160-4jgfbywn6 - accessibility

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

#### A11Y-1796506512229-cpidv9qvy - accessibility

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

#### A11Y-1796506512229-31h8es2i7 - accessibility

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

#### A11Y-1796506512229-7jutvn0zu - accessibility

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

#### A11Y-1796506512229-yjlrxgis7 - accessibility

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

#### A11Y-1796506512229-359hh3bze - accessibility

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

#### A11Y-1796506512229-mu47eshca - accessibility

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

#### A11Y-1796506512229-pzwa6wcqq - accessibility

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

#### A11Y-1796506512229-2684qieh2 - accessibility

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

#### A11Y-1796506512229-0f9ktwvba - accessibility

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

