# SaaS / B2B Application Examples — Reference Guide

## Overview

SaaS products balance **utility, density, and trust**. Character is typically **Precise + Calm** or **Precise + Structured**. The challenge: complex workflows that feel simple. Differentiation comes from _workflow intelligence_, not visual flair.

## Character Profile

| Axis        | Position              | Rationale                         |
| ----------- | --------------------- | --------------------------------- |
| Temperature | **Precise**           | Professional, competent, reliable |
| Energy      | **Calm → Structured** | Focus support, not excitement     |
| Tone        | **Serious → Playful** | Trustworthy with human moments    |
| Structure   | **Structured**        | Predictable patterns scale        |

## Visual World

| Aspect         | Treatment                                                    |
| -------------- | ------------------------------------------------------------ |
| **Metaphor**   | Workspace / Dashboard / Control center / Spreadsheet evolved |
| **Materials**  | Clean surfaces, subtle depth, data-ink, minimal chrome       |
| **Atmosphere** | Cool daylight, even lighting, purposeful shadows             |
| **Physics**    | Snappy (120ms), direct manipulation, predictable             |

## Token Manifest

### Neutral Ramp: Graphite (Standard) or Slate (Dark-heavy)

```
Graphite (default):
50:  #f0f4f8   100: #d9e2ec   200: #bcccdc
300: #9fb3c8   400: #829ab1   500: #627d98
600: #486581   700: #334e68   800: #243b53
900: #102a43   950: #0c1e33

Slate (dark-native):
50:  #f8fafc   100: #f1f5f9   200: #e2e8f0
300: #cbd5e1   400: #94a3b8   500: #64748b
600: #475569   700: #334155   800: #1e293b
900: #0f172a   950: #020617
```

### Accent: Single Purpose Color

| Purpose               | Color           | Usage                              |
| --------------------- | --------------- | ---------------------------------- |
| **Primary Action**    | Cobalt #2563eb  | Primary buttons, links, active nav |
| **Success/Positive**  | Emerald #10b981 | Confirmations, completed, growth   |
| **Warning/Attention** | Amber #f59e0b   | Pending, review needed, limits     |
| **Error/Destructive** | Red #ef4444     | Errors, deletion, critical         |
| **Info/Neutral**      | Blue #3b82f6    | Information, help, neutral actions |

_Rule: One primary accent. Semantic colors for status only._

### Typography

```
Display/Headline:  Geist / Inter / IBM Plex Sans (geometric)
Heading:           Same, semibold/bold
Body/UI:           Same, regular/medium
Mono:              JetBrains Mono / IBM Plex Mono (data, code)
Numerals:          Tabular lining (tnum) for ALL data contexts
                   Proportional oldstyle (onum) for reading text only
```

### Spacing & Layout

```
Base unit: 8px (modular)
Grid: 12-col, 24px gutter
Sidebar: 260-280px (collapsible to 64px icon-only)
Top bar: 56-64px
Content max: 1440px (wide), 1200px (standard), 720px (narrow)
Density: Compact / Default / Comfortable (user setting)
```

### Signature Elements

| Element      | Specification                                   |
| ------------ | ----------------------------------------------- |
| **Corners**  | 6px (sm), 8px (md), 12px (lg) — consistent      |
| **Dividers** | 1px graphite-200/700, subtle                    |
| **Shadows**  | Elevation 1: 0 1px 3px rgba(0,0,0,0.05)         |
|              | Elevation 2: 0 4px 12px rgba(0,0,0,0.08)        |
|              | Elevation 3: 0 12px 24px rgba(0,0,0,0.12)       |
| **Motion**   | 120ms, cubic-bezier(0.2, 0, 0, 1) — snappy      |
| **Icons**    | 20×20, 1.5-2px stroke, Lucide/Phosphor style    |
| **Focus**    | 2px offset ring: 0 0 0 2px bg, 0 0 0 4px accent |
| **Loading**  | Skeleton matching exact layout (no shift)       |

## Differentiation Vectors

| Convention           | Our Deviation                              | Why               |
| -------------------- | ------------------------------------------ | ----------------- |
| Dense everything     | **Progressive density (compact on hover)** | Scan → Act        |
| Static dashboards    | **Configurable widgets + saved views**     | User ownership    |
| Sidebar only nav     | **Command palette (⌘K) + breadcrumbs**     | Power + context   |
| Generic empty states | **Contextual guidance + template start**   | Time-to-value     |
| Standard tables      | **Inline edit, multi-sort, column pin**    | Spreadsheet power |
| Separate settings    | **Contextual settings (⌘,) near feature**  | Discoverability   |
| Notification center  | **In-context toasts + activity feed**      | Relevance         |

## Component Patterns

### Dashboard Layout

```blade
<div class="dashboard">
  <header class="dashboard-header">
    <div class="dashboard-title">
      <h1>Analytics Overview</h1>
      <span class="dashboard-period">Last 30 days</span>
    </div>
    <div class="dashboard-actions">
      <button class="btn btn-ghost" data-shortcut="⌘E">Export</button>
      <button class="btn btn-primary">Create Report</button>
    </div>
  </header>

  <div class="dashboard-grid">
    <!-- Metric Row: 4 cards, equal height -->
    <div class="metric-card">
      <div class="metric-label">Total Revenue</div>
      <div class="metric-value tabular-nums">$1.2M</div>
      <div class="metric-trend trend-up">+22.4%</div>
      <div class="metric-sparkline"><svg>...</svg></div>
    </div>
    <!-- 3 more metric cards -->

    <!-- Primary Chart: 2/3 width -->
    <section class="chart-primary" style="grid-column: span 8;">
      <header><h2>Revenue Trend</h2></header>
      <div class="chart-container">...</div>
    </section>

    <!-- Secondary: 1/3 width -->
    <aside class="dashboard-sidebar" style="grid-column: span 4;">
      <section class="widget"><h3>Top Customers</h3>...</section>
      <section class="widget"><h3>Recent Activity</h3>...</section>
    </aside>
  </div>
</div>
```

### Data Table (Advanced)

```blade
<div class="data-table-container">
  <div class="data-table-toolbar">
    <input type="search" placeholder="Filter..." class="filter-input">
    <div class="column-visibility">
      <button data-shortcut="⌘⇧C">Columns</button>
    </div>
    <div class="density-toggle">...</div>
  </div>

  <table class="data-table">
    <thead>
      <tr>
        <th scope="col" data-sort="name">Name <sort-indicator></th>
        <th scope="col" data-sort="revenue" class="text-right tabular-nums">Revenue</th>
        <th scope="col" data-sort="status">Status</th>
        <th scope="col">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr data-row-id="123">
        <td><strong>Acme Corp</strong></td>
        <td class="text-right tabular-nums">$127,430</td>
        <td><span class="badge badge-success">Active</span></td>
        <td>
          <div class="action-menu">
            <button class="action-btn" aria-label="Edit">✎</button>
            <button class="action-btn" aria-label="More">⋯</button>
          </div>
        </td>
      </tr>
    </tbody>
  </table>

  <div class="data-table-footer">
    <span class="row-count">Showing 1-50 of 1,247</span>
    <nav class="pagination" aria-label="Pages">...</nav>
  </div>
</div>
```

- Column sorting, pinning, resizing
- Row selection (bulk actions)
- Inline editing (double-click)
- Keyboard navigation (arrows, enter, escape)

### Command Palette

```blade
<div class="command-palette" role="dialog" aria-modal="true">
  <div class="command-input-wrapper">
    <kbd class="command-shortcut">⌘K</kbd>
    <input type="search" placeholder="Search commands, pages, settings..." aria-label="Command palette">
  </div>
  <div class="command-results">
    <section class="command-section">
      <header>Recent</header>
      <div class="command-item" data-action="open-report">
        <span class="command-icon">📊</span>
        <span class="command-label">Monthly Report</span>
        <span class="command-shortcut">⌘R</span>
      </div>
    </section>
    <section class="command-section">
      <header>Actions</header>
      <div class="command-item">...</div>
    </section>
    <section class="command-section">
      <header>Navigation</header>
      <div class="command-item">...</div>
    </section>
    <section class="command-section">
      <header>Settings</header>
      <div class="command-item">...</div>
    </section>
  </div>
</div>
```

### Empty State (Contextual)

```blade
<div class="empty-state">
  <div class="empty-illustration">
    <svg><!-- contextual illustration, not generic --></svg>
  </div>
  <h2 class="empty-title">No projects yet</h2>
  <p class="empty-description">Projects organize your work. Start with a template or create from scratch.</p>
  <div class="empty-actions">
    <button class="btn btn-primary" data-template="blank">Create Project</button>
    <button class="btn btn-ghost" data-template="marketing">From Template</button>
  </div>
  <p class="empty-help"><a href="#">Import from CSV</a> · <a href="#">Watch demo (3 min)</a></p>
</div>
```

## Anti-Patterns for SaaS

| Anti-Pattern           | Why It Fails Here           | Correction                           |
| ---------------------- | --------------------------- | ------------------------------------ |
| Marketing hero in app  | Wasted space, context shift | Functional header, immediate utility |
| Infinite scroll tables | No pagination, no export    | Virtualized + pagination + export    |
| Hidden bulk actions    | Power user friction         | Visible on selection                 |
| Modal for everything   | Context loss, mobile pain   | Inline, drawer, page                 |
| No keyboard shortcuts  | Slow power users            | ⌘K, ⌘/, ⌘N, ⌘E, arrows               |
| Fixed density          | One size fits none          | User-controlled density              |
| Generic icons          | Cognitive load              | Consistent icon system (Lucide)      |
| Color-only status      | Accessibility fail          | Icon + label + color                 |

## Reference Implementations

| Product        | Character            | Notable Choices                                        |
| -------------- | -------------------- | ------------------------------------------------------ |
| **Linear**     | Precise + Calm       | ⌘K nav, instant focus, borderless, progressive density |
| **Notion**     | Precise + Calm       | Single column, slash commands, nested pages            |
| **Airtable**   | Structured + Playful | Spreadsheet+database, views, blocks, color-coded       |
| **Figma**      | Bold + Playful       | Canvas, multiplayer, plugins, community                |
| **GitHub**     | Precise + Serious    | Dense, command palette, code-first, actions            |
| **Vercel**     | Precise + Structured | Dark native, instant deploy, analytics                 |
| **Superhuman** | Precise + Calm       | Keyboard-first, 100ms, command bar, split inbox        |
| **Raycast**    | Bold + Structured    | Extensible, ⌘K everything, snippets                    |
| **Height**     | Precise + Playful    | Game-like, keyboard, customizable                      |
| **Attio**      | Precise + Warm       | CRM as spreadsheet, flexible views                     |

## Validation Checklist for SaaS

- [ ] Neutral ramp: Graphite or Slate
- [ ] Single primary accent (cobalt standard)
- [ ] Semantic colors for status only
- [ ] Typography: Geometric sans + mono, variable
- [ ] Numerals: Tabular lining enforced for data
- [ ] Base unit: 8px modular
- [ ] Grid: 12-col, 24px gutter
- [ ] Density: User-configurable (3 levels)
- [ ] Command palette (⌘K) accessible everywhere
- [ ] Keyboard shortcuts on all primary actions
- [ ] Motion: 120ms, cubic-bezier(0.2, 0, 0, 1)
- [ ] Corners: 6-8-12px consistent
- [ ] Shadows: 3-level elevation system
- [ ] Loading: Skeleton matching layout
- [ ] Empty states: Contextual + guided
- [ ] Tables: Sort, filter, pin, inline edit, keyboard nav
- [ ] Dark mode: Full support, not inverted
- [ ] Survives grayscale test
- [ ] Survives reduced-motion test
