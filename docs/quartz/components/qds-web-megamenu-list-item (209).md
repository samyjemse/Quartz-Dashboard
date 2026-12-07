---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Block Wrapper

# Writing settings
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

# Content overview
summary:
  Learn how to use the Block Wrapper component as a flexible container for
  structured layouts, spacing consistency, background variations, and adaptable
  embedded content.
answersTo:
  - What is the Block Wrapper component?
  - When should I use Block Wrapper?
  - When should I avoid using Block Wrapper?
  - How does Block Wrapper help maintain layout consistency?
  - Which layout variants and spacing options does Block Wrapper support?
  - What best practices apply when embedding different content types in a Block
    Wrapper?
  - How should I handle edge cases such as mixed content or large data sets in
    Block Wrapper?
topics:
  - Block Wrapper
  - Layout containers
  - Spacing consistency
  - Landing pages
  - Background variations
  - Embedded content
  - Responsive layouts
---

import stencilDocs from '@quartzds/websites/docs.json'
import CherryPickComponent from '@site/src/CherryPickComponent'
import StencilApiTable from '@site/src/StencilApiTable'
import StorybookComponentPreview from '@site/src/StorybookComponentPreview'
import ApplyWebsitesStyles from '@site/src/ApplyWebsitesStyles'

<ApplyWebsitesStyles />

> The **Block Wrapper** is a flexible layout container that ensures consistent
> spacing across blocks while allowing adaptable content placement. It is
> designed for structured layouts, particularly on landing pages, where
> maintaining visual hierarchy and alignment with the grid system is crucial.

## Overview

<StorybookComponentPreview
  component="block-wrapper"
  story="block-wrapper"
  prism="websites"
></StorybookComponentPreview>

## Common usage

### When to use Block Wrapper?

Use `qds-web-block-wrapper` for the following use cases:

- When you need to support various layouts by embedding different component
  layouts such as lists of cards, media, or custom sections.
- When content should be easily swappable within a predefined container,
  allowing flexibility without modifying the overall page structure.
- When you want to maintain consistent spacing and alignment across different
  sections, ensuring a structured and visually balanced layout.
- When you need to differentiate sections on landing pages, using background
  variations to create separation between content blocks.
- When full-width flexibility is required, whether aligning content with a grid
  (Standard), centering it with more padding (Centered), or expanding it
  edge-to-edge (Stretched).
- When fine-tuned spacing control is needed, using the option to remove top and
  bottom padding for seamless transitions between stacked sections.

### When not to use Block Wrapper?

Do not use this component for:

- Content that competes with key sections like [Block Hero][], [Block Promo][],
  [Block Article][], and [Block Heading][].
- Content that does not require structured alignment or layout consistency.

### Best practices

- Choose the right internal component based on the content type and interaction
  needs. Card-based groups work well for browsable content, while tables and
  dashboards are better for structured data.
- Use predefined spacings to ensure consistency across different internal
  components. The defined paddings, margins, and gaps should be maintained to
  avoid misalignment.
- Use media elements strategically. Background images or videos should enhance
  the experience without overpowering the content or affecting readability.
- Stick to the predefined layout logic when mixing different internal components
  (e.g., cards, tables, media). Avoid forcing elements into configurations that
  break consistency.
- Avoid excessive content density within a single container block. If too much
  information is packed into one area, consider breaking it into multiple
  containers or using progressive disclosure (e.g., expandable sections).
- Maintain consistency in layout and behavior when combining multiple internal
  components. Ensure smooth interactions between elements like filtering panels
  and navigation elements.

For custom patterns:

- Ensure alignment with the design system. Custom layouts should follow grid
  rules, spacing principles and typography to maintain visual consistency across
  the platform.
- Leverage the container's flexibility. Use the correct type (with or without
  padding) based on whether the content needs to align with the grid or take the
  full screen width.

### Edge cases & Errors

- **Overlapping Interactions**: Ensure that interactive elements (e.g., filters,
  carousels, navigation) do not interfere with one another or negatively impact
  usability.

- **Handling Large Data Sets**: For tables, dashboards, or charts displaying
  large amounts of data, implement pagination or lazy loading to maintain
  performance.

- **Mixed Content Types**: When combining different components (e.g., cards and
  media), ensure that the layout does not create visual noise or confusion.

- **Long Content Handling**: Ensure that components handling large amounts of
  text (e.g., card descriptions, table rows) use truncation, tooltips, or
  read-more options where necessary.

### Recommendations

**Use the appropriate layout for the context**:

- Standard for aligning with other blocks in a structured layout.
- Centered for emphasizing content with more breathing space.
- Stretched for full-width designs like hero sections or banners.

**Ensure content remains flexible**:

- The Wrapper should contain adaptable components (lists, media, cards, etc.)
  without enforcing rigid structures.

**Leverage importance options strategically**:

- Use Standard importance to maintain a seamless flow.
- Use Emphasized importance to create contrast between sections.

**Toggle top/bottom padding thoughtfully**:

- If stacking multiple sections, remove extra padding to create a cohesive
  visual connection between them.

**Maintain responsiveness**:

- Ensure that spacing and layout adjustments work well across different screen
  sizes.

### Restrictions

**Avoid nesting multiple Wrappers**:

- Wrapping a Wrapper inside another can create unnecessary complexity and
  inconsistent spacing.

**Don’t override layout spacing manually**:

- The component is designed to follow predefined spacing rules—manual
  adjustments can break consistency.

**Not meant for standalone content**:

- Wrapper is a layout tool and should always contain other components; avoid
  using it as an empty block.

**Avoid excessive use of emphasized importance**:

- Too many background variations can create a visually noisy layout—use them
  purposefully.

**Do not place other blocks inside the Wrapper**:

- The Wrapper is designed to contain flexible content components (e.g., lists,
  media, cards) rather than full blocks, ensuring the correct structure and
  spacing within the layout.

## Properties

### layout

The `layout` property defines the wrapper side paddings. There are three
variations:

#### standard

The `standard` layout is the default one and it is consistent with other blocks
and grid layouts.

Uses **standard side paddings**, aligning with the overall design grid, with a
maximum content width of 1424px and [paddingTop][] and [paddingBottom][] are
allowed in this layout.

```jsx live
<qds-web-block-wrapper layout="standard">
  <qds-title
    level="subsection"
    layer="navigation"
    subtitle="Select this section to build your layout"
  >
    Instance swap section
  </qds-title>
</qds-web-block-wrapper>
```

#### centered

The `centered` layout makes the content remain visually centered within the
available space.

Uses **larger side paddings**, creating a more focused content area, with a
maximum content width of 1100px and [paddingTop][] and [paddingBottom][] are
allowed in this layout.

```jsx live
<qds-web-block-wrapper layout="centered">
  <qds-title
    level="subsection"
    layer="navigation"
    subtitle="Select this section to build your layout"
  >
    Instance swap section
  </qds-title>
</qds-web-block-wrapper>
```

#### stretched

The `stretched` layout allows content to take the full screen width.

**Removes** predefined **side paddings**, and although by default it has
[paddingTop][] and [paddingBottom][] we recommend **not** to use them in this
layout by setting these options to `false`.

```jsx live
<qds-web-block-wrapper layout="stretched">
  <qds-title
    level="subsection"
    layer="navigation"
    subtitle="Select this section to build your layout"
  >
    Instance swap section
  </qds-title>
</qds-web-block-wrapper>
```

### importance

The `importance` property defines the wrapper background. To improve content
separation in landing pages, the component supports two variations:

#### standard

The `standard` importance is the default one and uses the **default
main-background** color. This option blends seamlessly with other sections.

```jsx live
<qds-web-block-wrapper layout="standard" importance="standard">
  <qds-title
    level="subsection"
    layer="navigation"
    subtitle="Select this section to build your layout"
  >
    Instance swap section
  </qds-title>
</qds-web-block-wrapper>
```

#### emphasized

The `emphasized` importance uses a **slightly different background** shade to
create contrast. Helps visually separate content sections when stacked with
other blocks. It is useful for breaking up long-form content into
distinguishable sections.

```jsx live
<qds-web-block-wrapper layout="standard" importance="emphasized">
  <qds-title
    level="subsection"
    layer="navigation"
    subtitle="Select this section to build your layout"
  >
    Instance swap section
  </qds-title>
</qds-web-block-wrapper>
```

### paddingTop

The `paddingTop` property adds and removes top padding to bring content closer
to the preceding block.

By default it is set to true, meaning there is top padding in all layouts, and
although it is also in `stretched` layout, we recommended **not to use
`paddingTop` in this case** by setting its value to `false`.

In the example below `paddingTop` is set to `false` so there is no top padding
in the component.

```jsx live
<qds-web-block-wrapper
  layout="standard"
  importance="emphasized"
  paddingTop="false"
>
  <qds-title
    level="subsection"
    layer="navigation"
    subtitle="Select this section to build your layout"
  >
    Instance swap section
  </qds-title>
</qds-web-block-wrapper>
```

### paddingBottom

The `paddingBottom` property adds and removes bottom padding to reduce gaps
between sections.

By default it is set to true, meaning there is bottom padding in all layouts,
and although it is also in `stretched` layout, we recommended **not to use
`paddingBottom` in this case** by setting its value to `false`.

In the example below `paddingBottom` is set to `false` so there is no bottom
padding in the component.

```jsx live
<qds-web-block-wrapper
  layout="standard"
  importance="emphasized"
  paddingBottom="false"
>
  <qds-title
    level="subsection"
    layer="navigation"
    subtitle="Select this section to build your layout"
  >
    Instance swap section
  </qds-title>
</qds-web-block-wrapper>
```

## Implementation tips

### Slot

The Block Wrapper component contains its content as [slot][].

We ask you to consider the following when using it:

- By default, if the content isn't big enough to occupy the reserved space, it
  will be center aligned.
- When rendering some components inside a `qds-web-block-wrapper` with
  `layout="standard"` or `layout="stretched"`, a parent div with a style
  attribute with `width=100%` will be needed. Otherwise, the content will remain
  centered.

### Importing

<CherryPickComponent component="QdsWebBlockWrapper" prism="websites" />

## Platforms

The Block Wrapper component is designed for two platforms `mobile / desktop`,
and four screen sizes `tablet` being included in `mobile` and `large desktop` in
`desktop`:

- Large desktop: 1280px+
- Desktop: 1024-1279px
- Tablet: 768-1023px
- Mobile: 375-767px

## Anatomy

![Block Wrapper Standard Anatomy](block-wrapper-anatomy.svg)

## Component reference

### Properties

<StencilApiTable
  componentTag="qds-web-block-wrapper"
  category="props"
  data={stencilDocs}
/>

[Block Article]: /websites/build/components/block-article/
[Block Heading]: /websites/build/components/block-heading/
[Block Hero]: /websites/build/components/block-hero/
[Block Promo]: /websites/build/components/block-promo/
[paddingTop]: #paddingtop
[paddingBottom]: #paddingbottom
[slot]: /build/usage/components#slots
