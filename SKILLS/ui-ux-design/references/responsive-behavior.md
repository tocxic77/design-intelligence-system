# Responsive Behavior Reference

## Breakpoint Strategy

### Standard Breakpoints

| Name        | Min Width | Max Width | Columns | Use Case                  |
| ----------- | --------- | --------- | ------- | ------------------------- |
| **mobile**  | 0         | 639px     | 1       | Phones, narrow viewports  |
| **tablet**  | 640px     | 1023px    | 2       | Tablets, small laptops    |
| **desktop** | 1024px    | 1535px    | 3       | Standard desktop          |
| **wide**    | 1536px    | ∞         | 4       | Large monitors, ultrawide |

### Container Widths

```css
/* Max-width constraints per breakpoint */
--max-width-narrow: 480px; /* Mobile content */
--max-width-read: 720px; /* Reading content */
--max-width-standard: 1024px; /* Standard layout */
--max-width-wide: 1440px; /* Wide layout */
```

---

## Layout Adaptation Patterns

### 1. Stack → Grid (Mobile → Tablet+)

```css
/* Mobile: Single column */
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-4);
}

/* Tablet+: Two columns */
@media (min-width: 640px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop: Three columns */
@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### 2. Sidebar Behavior

| Breakpoint | Sidebar                   | Main Content |
| ---------- | ------------------------- | ------------ |
| Mobile     | Drawer (off-canvas)       | Full width   |
| Tablet     | Collapsed (icons only)    | Flex-1       |
| Desktop    | Expanded (labels + icons) | Flex-1       |
| Wide       | Expanded + extra panel    | Flex-1       |

### 3. Navigation Patterns

```css
/* Mobile: Bottom tabs or hamburger drawer */
.nav-mobile {
  position: fixed;
  bottom: 0;
  width: 100%;
}

/* Tablet: Top tabs or collapsible sidebar */
.nav-tablet {
  display: flex;
  gap: var(--spacing-4);
}

/* Desktop: Full sidebar or top nav + local tabs */
.nav-desktop {
  width: 260px;
  height: 100vh;
}
```

### 4. Data Tables

```css
/* Mobile: Card list (transform rows to cards) */
@media (max-width: 1023px) {
  .data-table {
    display: none;
  }
  .data-cards {
    display: block;
  }
}

/* Desktop: Full table */
@media (min-width: 1024px) {
  .data-table {
    display: table;
  }
  .data-cards {
    display: none;
  }
}

/* Alternative: Horizontal scroll */
.table-wrapper {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
```

---

## Container Queries (Component-Level Responsiveness)

### When to Use

- Components that appear in multiple layout contexts
- Cards in sidebar vs main vs modal
- Form fields in narrow vs wide containers

### Syntax

```css
/* Parent container */
.card-grid {
  container-type: inline-size;
  container-name: card-grid;
}

/* Component responds to ITS container, not viewport */
.card {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-4);
}

@container card-grid (min-width: 300px) {
  .card {
    grid-template-columns: 1fr 1fr;
  }
}

@container card-grid (min-width: 500px) {
  .card {
    grid-template-columns: 1fr 2fr;
  }
}
```

### Common Container Query Breakpoints

| Container Width | Pattern                     |
| --------------- | --------------------------- |
| < 300px         | Stacked, single column      |
| 300-500px       | 2-column, label + value     |
| 500-700px       | 3-column, with actions      |
| > 700px         | Full layout, inline actions |

---

## Fluid Typography

### Clamp() Formula

```css
/* clamp(min, preferred, max) */
/* preferred = viewport-relative + base */

--text-xs: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
--text-sm: clamp(0.875rem, 0.8rem + 0.375vw, 1rem);
--text-base: clamp(1rem, 0.9rem + 0.5vw, 1.125rem);
--text-lg: clamp(1.125rem, 1rem + 0.625vw, 1.25rem);
--text-xl: clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem);
--text-2xl: clamp(1.5rem, 1.25rem + 1.25vw, 2rem);
--text-3xl: clamp(1.875rem, 1.5rem + 1.875vw, 2.5rem);
--text-4xl: clamp(2.25rem, 1.75rem + 2.5vw, 3.5rem);
```

### Scale Ratios

| Ratio | Name             | Use Case                  |
| ----- | ---------------- | ------------------------- |
| 1.125 | Minor Second     | Tight UI, dense data      |
| 1.2   | Major Second     | Balanced UI               |
| 1.25  | Minor Third      | **Default - recommended** |
| 1.333 | Perfect Fourth   | Editorial, reading        |
| 1.414 | Augmented Fourth | Dramatic, marketing       |
| 1.5   | Perfect Fifth    | Hero, display             |
| 1.618 | Golden Ratio     | Hero, editorial           |

### Line Heights (Fluid)

```css
--leading-tight: clamp(1.1, 1.05 + 0.05vw, 1.2);
--leading-snug: clamp(1.375, 1.3 + 0.075vw, 1.45);
--leading-normal: clamp(1.5, 1.45 + 0.05vw, 1.6);
--leading-relaxed: clamp(1.625, 1.55 + 0.075vw, 1.75);
--leading-loose: clamp(2, 1.9 + 0.1vw, 2.2);
```

---

## Touch Targets

### Minimum Requirements

| Property        | Minimum | Recommended |
| --------------- | ------- | ----------- |
| Width           | 44px    | 48px        |
| Height          | 44px    | 48px        |
| Spacing between | 8px     | 12px        |

### Implementation

```css
/* All interactive elements */
button,
a,
input,
select,
[role='button'],
[tabindex='0'] {
  min-width: 44px;
  min-height: 44px;
  touch-action: manipulation;
}

/* Spacing between adjacent targets */
.interactive-group > * + * {
  margin-left: 8px;
}

/* Inline elements need padding */
.inline-link {
  padding: 4px 8px; /* Ensures 44px hit area */
}
```

### Exceptions

- **Inline text links**: No minimum size, but ≥ 8px spacing from other targets
- **Dense toolbars**: 32px acceptable if ≥ 8px spacing and clear visual separation

---

## Responsive Images

### Srcset Pattern

```html
<img
  src="/assets/hero-1024.webp"
  srcset="
    /assets/hero-640.webp   640w,
    /assets/hero-1024.webp 1024w,
    /assets/hero-1920.webp 1920w,
    /assets/hero-2560.webp 2560w
  "
  sizes="
    (max-width: 639px) 100vw,
    (max-width: 1023px) 50vw,
    (max-width: 1535px) 33vw,
    25vw
  "
  alt="Hero description"
/>
```

### Breakpoints for Images

| Width | Use Case                 |
| ----- | ------------------------ |
| 640w  | Mobile hero, thumbnails  |
| 1024w | Tablet hero, card images |
| 1920w | Desktop hero, full-width |
| 2560w | Wide hero, 2K displays   |

---

## Responsive Spacing

### Spacing Scale per Breakpoint

```css
/* Base spacing (mobile) */
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;

/* Tablet adjustments */
@media (min-width: 640px) {
  --space-4: 20px;
  --space-6: 28px;
  --space-8: 40px;
}

/* Desktop adjustments */
@media (min-width: 1024px) {
  --space-4: 24px;
  --space-6: 32px;
  --space-8: 48px;
  --space-12: 64px;
}
```

---

## Testing Checklist

### Per Breakpoint

- [ ] Mobile (375px): No horizontal scroll, touch targets 44px, readable text
- [ ] Tablet (768px): Layout adapts, sidebar collapsed, 2-col grids
- [ ] Desktop (1280px): Full layout, sidebar expanded, 3-col grids
- [ ] Wide (1536px): Max-width constrained, 4-col grids, generous whitespace

### Special Modes

- [ ] **Reduced Motion**: All animations instant, no parallax
- [ ] **High Contrast**: Borders visible, focus rings 3px, no transparent overlays
- [ ] **Dark Mode**: All colors invert correctly, shadows visible
- [ ] **Zoom 200%**: No content loss, reflows to mobile layout

### Component Tests

- [ ] Navigation: Mobile drawer, tablet collapsed, desktop expanded
- [ ] Forms: Stacked labels mobile, inline labels desktop
- [ ] Tables: Cards mobile, scroll/table desktop
- [ ] Modals: Full-screen mobile, centered desktop
- [ ] Toasts: Bottom mobile, top-right desktop
- [ ] Dropdowns: Bottom-sheet mobile, popover desktop

---

## Anti-Patterns

| Anti-Pattern             | Problem                        | Solution                              |
| ------------------------ | ------------------------------ | ------------------------------------- |
| Fixed px widths          | Breaks on narrow viewports     | Use %, fr, clamp(), max-width         |
| Media queries only       | Components break in containers | Add container queries                 |
| Hide content on mobile   | Lost functionality             | Adapt layout, don't hide              |
| Same spacing everywhere  | Cramped or loose               | Fluid spacing scale                   |
| Touch targets < 44px     | Unusable on touch              | Enforce minimums                      |
| Desktop-first CSS        | Mobile gets leftovers          | Mobile-first, progressive enhancement |
| No max-width             | Unreadable line lengths        | Container max-widths                  |
| Breakpoint-only thinking | Fails in nested contexts       | Container queries for components      |
