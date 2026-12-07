---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Anchorbar

# Writing settings
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

# Content overview
summary:
  Learn how to use the Anchorbar component for in-page navigation, including
  when it is appropriate, supported sizes, and navigation-specific guidance.
answersTo:
  - What is the Anchorbar component?
  - When should I use an Anchorbar on a page?
  - When should I avoid using an Anchorbar?
  - How does Anchorbar differ from a Tab bar or progress indicator?
  - Which sizes are available for the Anchorbar?
  - How does Anchorbar improve discoverability of page content?
  - How do anchor links relate to page sections and URLs?
topics:
  - Anchorbar
  - In-page navigation
  - Anchor links
  - Page sections
  - Component sizes
  - Discoverability
  - Navigation guidance
---

import stencilDocs from '@quartzds/websites/docs.json'
import CherryPickComponent from '@site/src/CherryPickComponent'
import StencilApiTable from '@site/src/StencilApiTable'
import StorybookComponentPreview from '@site/src/StorybookComponentPreview'
import ApplyWebsitesStyles from '@site/src/ApplyWebsitesStyles'

<ApplyWebsitesStyles />

> **Anchorbar** is a secondary (on page) navigational component that represents
> an ordered list of clickable headings/links corresponding to the content
> sections on the page. It allows users to navigate directly to any of the
> sections on the same page.

## Overview

<StorybookComponentPreview
  component="anchorbar"
  story="anchorbar-width-sticky"
  prism="websites"
></StorybookComponentPreview>

## Definition

- Displays an ordered list of clickable headings/links corresponding to the
  content sections on the page. It allows users to navigate directly to any of
  the sections on the same page.
- The component is also known as: In-page links, jump links, or anchor links.
- Each section included in the Anchor bar has a unique fragmented identifier in
  its URL.

- The purpose and benefits of the component:
  1. Scannable overview of the page.
  2. Direct access to specific sections.
  3. Increased discoverability of bottom content.
  4. Increased discoverability on the search-engine-results page.

- Main Use cases: Sticky Anchor bar - secondary navigational bar with fixed
  place on the page.

## Common usage

### When to use

- When page is long and has many sections.
- When there’s a need to increases the discoverability of the content that is
  low on the page.
- When there's a need to increase the discoverability on the
  Search-Engine-Results Page.
- Helpful when it’s important to give the possibility of sharing specific
  sections from the page.

### When not to use

- Don’t use nav for short pages.
- Should not be used in the global navigation template.
- Don’t use instead of Tab bar. See the decision tree.
- Should not be used for navigating to other pages.
- Should not be used to indicate progress. Use the ‘progress indicator’ instead.

## Properties

### size

The anchorbar size.

- Small: recommended for `Popup/Section`
- Standard: recommended for `Main/Section` or `Popup/Root`
- Large: recommended for `Main/Root`

```jsx live
<div class="qds-controls qds-related">
  <div class="qds-controls-small qds-related flex flex-row">
    <qds-label inline size="small" text="Small size:"></qds-label>
    <qds-web-anchorbar
      size="small"
      style={{ width: '290px', textWrap: 'nowrap' }}
    >
      <qds-web-anchor text="small anchor" selected></qds-web-anchor>
      <qds-web-anchor text="small anchor"></qds-web-anchor>
      <qds-web-anchor text="small anchor"></qds-web-anchor>
    </qds-web-anchorbar>
  </div>
  <div class="qds-controls-large qds-related flex flex-row">
    <qds-label inline size="standard" text="Standard size:"></qds-label>
    <qds-web-anchorbar
      size="standard"
      style={{ width: '290px', textWrap: 'nowrap' }}
    >
      <qds-web-anchor text="standard anchor" selected></qds-web-anchor>
      <qds-web-anchor text="standard anchor"></qds-web-anchor>
      <qds-web-anchor text="standard anchor"></qds-web-anchor>
    </qds-web-anchorbar>
  </div>
  <div class="qds-controls-large qds-related flex flex-row">
    <qds-label inline size="large" text="Large size:"></qds-label>
    <qds-web-anchorbar
      size="large"
      style={{ width: '290px', textWrap: 'nowrap' }}
    >
      <qds-web-anchor
        size="large"
        text="large anchor"
        selected
      ></qds-web-anchor>
      <qds-web-anchor size="large" text="large anchor"></qds-web-anchor>
      <qds-web-anchor size="large" text="large anchor"></qds-web-anchor>
    </qds-web-anchorbar>
  </div>
</div>
```

### orientation

- **Horizontal**: It represents Horizontally listed headings/links (with
  scrolling arrows if needed) and highlights the current section in the bar with
  indicator to show users where they are in the article as they scroll down.

  ```jsx live
  <qds-web-anchorbar
    style={{
      width: '300px',
    }}
  >
    <qds-web-anchor text="Insights" selected></qds-web-anchor>
    <qds-web-anchor text="Events"></qds-web-anchor>
    <qds-web-anchor text="Newsroom"></qds-web-anchor>
  </qds-web-anchorbar>
  ```

- **Vertical-start**: Sits at the START (according reading direction - on the
  left in case Latin).

  **Note**: `The anchorbar width` is determined by the consumer based on the
  content.

  ```jsx live
  <qds-web-anchorbar
    orientation="verticalStart"
    style={{
      width: '300px',
    }}
  >
    <qds-web-anchor text="Insights" selected></qds-web-anchor>
    <qds-web-anchor text="Events"></qds-web-anchor>
    <qds-web-anchor text="Newsroom"></qds-web-anchor>
  </qds-web-anchorbar>
  ```

- **Vertical-end**: Sits at the END (according reading direction - on the right
  in case Latin).

  **Note**: `The anchorbar width` is determined by the consumer based on the
  content.

  ```jsx live
  <qds-web-anchorbar
    orientation="verticalEnd"
    style={{
      width: '300px',
    }}
  >
    <qds-web-anchor text="Insights" selected></qds-web-anchor>
    <qds-web-anchor text="Events"></qds-web-anchor>
    <qds-web-anchor text="Newsroom"></qds-web-anchor>
  </qds-web-anchorbar>
  ```

#### Decision tree among orientations

```mermaid
graph TD;
  A["Can you have multi column layout?"] -->|No| B["Do you use any sticky elements at the top of the page? (Ex. Tab bar)"]
  A -->|Yes| C["Would you like to reserve vertical space?"]

  B -->|No| D["Choose HORIZONTAL Orientation"]
  B -->|Yes| E["Double check if other sticky component is really necessary or consider multi column layout or using inline type"]

  C -->|No| F["Choose Vertical - START orientation"]
  C -->|Yes| G["Is the left rail used by another element like Tab bar, filtering panel etc.?"]

  G -->|No| F
  G -->|Yes| H["Choose Vertical - END orientation"]

  style A fill:#2ca05a,stroke:#0a6840,stroke-width:2px;
  style B fill:#2ca05a,stroke:#0a6840,stroke-width:2px;
  style C fill:#2ca05a,stroke:#0a6840,stroke-width:2px;
  style G fill:#2ca05a,stroke:#0a6840,stroke-width:2px;

  style D fill:#d7aefb,stroke:#9b59b6,stroke-width:2px;
  style F fill:#d7aefb,stroke:#9b59b6,stroke-width:2px;
  style H fill:#d7aefb,stroke:#9b59b6,stroke-width:2px;

  style E fill:#6e6e6e,stroke:#3e3e3e,stroke-width:2px,color:#fff;

```

## Anchor

> Anchor is an item in the anchor bar that links to a specific content section
> on the page.

<StorybookComponentPreview
  component="anchor"
  story="anchor"
  prism="websites"
></StorybookComponentPreview>

### Properties

#### `text`

The text which will show as the anchor title

#### `size`

Anchors follow the transversal [control size][size-principle] principles. The
standard size is the default and should only be changed if required for specific
contexts described on that page.

#### `selected`

By default anchor state is set to default.

```jsx live
<qds-web-anchor selected text="Standard"></qds-web-anchor>
```

#### `disabled`

Use the `disabled` attribute to disable an anchor. Clicks will be suppressed
until the disabled state is removed.

```jsx live
<qds-web-anchor disabled text="Standard"></qds-web-anchor>
```

#### `indicator-position`

By default, the anchor's indicator position is `block-end`

**Note**: For `inline-start` and `inline-end` orientations, the indicator should
point toward the content being navigated.

```jsx live
<qds-web-anchor
  selected
  indicator-position="block-end"
  text="Anchor"
></qds-web-anchor>
```

```jsx live
<qds-web-anchor
  selected
  indicator-position="inline-end"
  text="Anchor"
></qds-web-anchor>
```

```jsx live
<qds-web-anchor
  selected
  indicator-position="inline-start"
  text="Anchor"
></qds-web-anchor>
```

#### `reference-id`

Specifies the id of the target section that the anchor links to for smooth
navigation.

## Special rules

**Do**

- Ensure consistency across all the Anchor bars.
- Include back-to-top links.
- Avoid discrepancies in link labels.
- Make headings scannable.

**Don't**

- Do not include external links.
- Do not skip content headings.
- Do not place anchor bar very low on the page.
- Do not use sticky Horizontal Anchor bar alongside Sticky Tab bar.

**Note**

- To make the anchor bar sticky, apply `position: sticky` and set an appropriate
  `top` value within the `qds-web-anchorbar` style.

- To prevent anchors from wrapping to the next line, add `text-wrap: nowrap` to
  ensure they remain inline.

## Anatomy

**Mandatory elements**

1. Anchor Items - Amount of anchors in group: Min - 3 items, Max - 12 items
2. Anchor text

![Anchorbar anatomy](./anchorbar-anatomy.svg)

## Implementation tips

### Managing Sticky Positioning

To enable `sticky behavior` for the `anchorbar`, consumers need to apply
`position: sticky` to the `qds-web-anchorbar`. They must specify an appropriate
`top: XXXpx` value to ensure the anchorbar does **not overlap with other sticky
elements** at the top of the viewport (e.g., a header).

### Mobile & Tablet Layout

Mobile and tablet anchor bars take a slightly different approach and sometimes
use **different components** for better usability based on device specifics. A
more detailed description is provided below for each device:

1. **Mobile**: Use a **select component** instead of anchor bars and make it
   sticky as well.

![Mobile version](./mobile-version.svg)

2. **Tablet**

- The **horizontal anchor bar** takes up the full width of the screen and
  stretches according to the screen size. If horizontal space isn’t enough to
  display all items, **Tablet Scrolling arrows** appear.
- **Vertical anchor bars** are not allowed to use on tablet and should be
  substituted either with horizontal anchor bar or a sticky select component.

![Tablet version](./tablet-version.svg)

## Importing

<CherryPickComponent component="QdsWebAnchorbar" prism="websites" />

## Component reference

### Properties

#### Anchor

<StencilApiTable
  componentTag="qds-web-anchor"
  category="props"
  data={stencilDocs}
/>

#### Anchorbar

<StencilApiTable
  componentTag="qds-web-anchorbar"
  category="props"
  data={stencilDocs}
/>

[size-principle]: /learn/design-essentials/controls#size/
