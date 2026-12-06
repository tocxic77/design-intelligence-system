# Visual QA Report

**Project:** phase3-test
**URL:** https://example.com
**Generated:** 2026-12-05T21:32:15.698Z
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

#### A11Y-1796506322007-uuvddm81e - accessibility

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

#### A11Y-1796506322007-gj7igs8y7 - accessibility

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

#### A11Y-1796506322007-07jl5p1ou - accessibility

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

#### A11Y-1796506322007-4xpafrdp3 - accessibility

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

#### A11Y-1796506322007-noj27j9ba - accessibility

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

#### A11Y-1796506322007-1ujxe0kek - accessibility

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

#### A11Y-1796506322007-i35z207vn - accessibility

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

#### A11Y-1796506322007-7pswxabyh - accessibility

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

#### A11Y-1796506322007-igea4pjlt - accessibility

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

#### A11Y-1796506325891-c23gptipn - accessibility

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

#### A11Y-1796506325891-g9u79jewq - accessibility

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

#### A11Y-1796506325891-gfhrpzza9 - accessibility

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

#### A11Y-1796506325891-klu689exz - accessibility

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

#### A11Y-1796506325891-le5snp6f9 - accessibility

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

#### A11Y-1796506325891-ypqbbu21o - accessibility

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

#### A11Y-1796506325891-hp3tegi7f - accessibility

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

#### A11Y-1796506325891-mm8xbv1yv - accessibility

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

#### A11Y-1796506325891-uatnzy06b - accessibility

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

#### A11Y-1796506329728-8e3z78paz - accessibility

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

#### A11Y-1796506329728-3g7iwf8jf - accessibility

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

#### A11Y-1796506329728-t8au4xet6 - accessibility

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

#### A11Y-1796506329728-8ja99fhmp - accessibility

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

#### A11Y-1796506329728-6sakfyjdd - accessibility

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

#### A11Y-1796506329728-ol4kcdwr1 - accessibility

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

#### A11Y-1796506329728-t91cpv7yi - accessibility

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

#### A11Y-1796506329728-8cecdp2si - accessibility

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

#### A11Y-1796506329728-4xolokhhv - accessibility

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

#### A11Y-1796506333565-btkb4bhb9 - accessibility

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

#### A11Y-1796506333565-ffzlcmgpl - accessibility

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

#### A11Y-1796506333565-n1li5jb6l - accessibility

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

#### A11Y-1796506333565-6e3rn7bnc - accessibility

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

#### A11Y-1796506333565-ruejzv7s6 - accessibility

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

#### A11Y-1796506333565-2hvovs3iw - accessibility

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

#### A11Y-1796506333565-8qjs6ayy6 - accessibility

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

#### A11Y-1796506333565-w5kz86ycs - accessibility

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

#### A11Y-1796506333565-dtxhzh4ek - accessibility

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

