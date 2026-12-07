---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

title: Websites layouts (carousels, cards, split nav, logos)
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

summary:
  Layout patterns for Quartz Websites prism: card grids, carousels, split
  navigation layouts, logos layouts, block wrappers, filtering panels, and
  responsive design patterns for marketing/landing pages.

answersTo:
  - How to structure card grids with QDS Websites components?
  - When to use a carousel vs a grid?
  - How does Block Wrapper organize landing page sections?
  - What are split navigation layout patterns?
  - How to arrange logos in responsive layouts?
  - How to combine filtering panels with card grids?

topics:
  - Card grids
  - Card carousel
  - Split navigation layout
  - Logos layout
  - Block Wrapper
  - Filtering panels
  - Responsive behavior
---

> **Scenario: Websites layouts** — applies when organizing QDS Websites prism
> components for marketing pages, landing pages, and web content. Always apply
> foundation principles first.

# Websites layouts

## Block Wrapper

The Block Wrapper (`qds-web-block-wrapper`) is the primary layout container for
structured sections on landing pages.

## When to use Block Wrapper

- Structured layouts on landing pages with multiple content blocks
- Consistent spacing across different section types
- Background variations to visually separate sections
- Full-width flexibility (Standard, Centered, or Stretched variants)

## Block Wrapper structure

```html
<qds-web-block-wrapper layout="standard" background="default">
  <div class="qds-main-section">
    <qds-title>Section title</qds-title>
    <!-- Embedded content: cards, media, lists -->
  </div>
</qds-web-block-wrapper>
```

## Block Wrapper rules

- Use different `layout` variants for spacing control:
  - `standard`: aligns with grid
  - `centered`: more padding, centered content
  - `stretched`: edge-to-edge full width
- Use `background` variations to differentiate sections.
- Remove top/bottom padding for seamless transitions between stacked sections.

## Card Grids

## Card grid structure

```html
<div class="qds-main-section">
  <qds-title>Card title</qds-title>
  <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
    <qds-web-card />
    <qds-web-card />
    <qds-web-card />
  </div>
</div>
```

## Card grid rules

- Max **16 cards** per grid, max **4 cards per row**.
- Support switching between standard and emphasized importance levels.
- Use responsive breakpoints: `md:grid-cols-2 xl:grid-cols-3`.
- Cards are flexible — number defined by content requirements.

## Card grid with toolbar/pagination

```html
<div class="qds-main-section">
  <div class="flex flex-row items-center qds-related mb-4">
    <qds-web-tab-bar />
    <qds-button text="Filter" />
  </div>
  <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
    <!-- Cards -->
  </div>
  <qds-pagination total-items="50" page-size="12" />
</div>
```

- Toolbar/filter controls are a **related group** above the grid.
- Pagination goes below the grid.
- Tab bars can filter card groups by category.

## Card Carousel

## When to use carousel vs grid

| Choice       | When to use                                          |
| ------------ | ---------------------------------------------------- |
| **Carousel** | Single row display, horizontal scroll, limited space |
| **Grid**     | Multi-row overview, high-density content             |

## Carousel structure

```html
<div class="qds-main-section">
  <qds-title>Featured items</qds-title>
  <div class="overflow-x-auto whitespace-nowrap">
    <!-- Horizontally scrollable row -->
    <qds-web-card />
    <qds-web-card />
    <qds-web-card />
  </div>
</div>
```

## Carousel rules

- **Single row only** — horizontally scrollable.
- Typically supports **2–4 rows** of content across pagination/carousel
  controls.
- Use when space is limited but multiple items need visibility.

## Split Navigation Layout

## When to use split navigation

Use split navigation layout for landing pages that need:

- Tab bars or anchor bars for navigation
- Left/right side content panels
- Responsive behavior across breakpoints

## Split navigation structure

```html
<div class="qds-main-section">
  <div class="flex flex-col xl:flex-row w-full items-stretch p-0">
    <!-- Left panel -->
    <div class="xl:w-1/3">
      <qds-web-tab-bar />
      <!-- Tab content -->
    </div>
    <!-- Right panel -->
    <div class="xl:w-2/3">
      <div class="qds-main-section">
        <!-- Active tab content -->
      </div>
    </div>
  </div>
</div>
```

## Split navigation rules

- Highly flexible — supports both left and right side layouts.
- Responsive: stack vertically on mobile/tablet, horizontal on desktop.
- Navigation pattern (tab bar vs anchor bar) depends on content depth.

## Logos Layout

## When to use logos layout

Use the Logos layout for displaying partner logos, technology badges, or brand
markings in a structured responsive grid.

## Logos layout structure

```html
<div class="qds-main-section">
  <qds-title>Trusted by</qds-title>
  <div class="flex flex-wrap items-center justify-center qds-related">
    <!-- Logo items -->
  </div>
</div>
```

## Logos layout rules

- Follow responsive behavior guidelines from the logos layout documentation.
- Support multiple usage types (partners, technologies, certifications).
- Maintain consistent spacing between logo items using `qds-related`.

## Filtering Panels

## When to use filtering panels

Use filtering panels when users need to narrow large data sets. Choose between:

- **Vertical** variant — for sidebar placement
- **Horizontal** variant — for inline toolbar placement

## Filtering panel rules

- Filter chips are **mandatory** in card grids with many items.
- Apply consistent interaction and accessibility rules.
- Combine with card grids, toolbars, or tab bars as needed.

## Responsive Design Patterns

## General responsive rules

- All QDS spacing examples are **responsive** — resize to see behavior.
- Use Tailwind breakpoints: `md:` (tablet), `xl:` (desktop).
- Flex layouts should adapt: `flex-col md:flex-row` for vertical-to-horizontal.
- Grid columns should scale: `grid-cols-1 md:grid-cols-2 xl:grid-cols-3`.

## Block Wrapper responsive behavior

- Standard layout aligns with grid at all breakpoints.
- Centered layout maintains padding and centering.
- Stretched layout expands full-width but content remains constrained.
