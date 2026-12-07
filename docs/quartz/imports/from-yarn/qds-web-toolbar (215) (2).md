---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Card

# Writing settings
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

# Content overview
summary:
  Learn how to use the Websites Card component for concise content, navigation,
  and featured messaging, including standard and emphasized variants and links
  to card patterns.
answersTo:
  - What is the Websites Card component?
  - When should I use the Card component on a website?
  - What is the difference between Standard and Emphasized Card?
  - Which layouts and container styles does the standard card support?
  - When should I use the emphasized card variant?
  - What best practices apply to card content and actions?
  - Where can I find the recommended card patterns?
topics:
  - Card component
  - Standard card
  - Emphasized card
  - Card layouts
  - Container styles
  - Content patterns
  - Website design patterns
---

import stencilDocs from '@quartzds/websites/docs.json'
import CherryPickComponent from '@site/src/CherryPickComponent'
import StencilApiTable from '@site/src/StencilApiTable'
import StorybookComponentPreview from '@site/src/StorybookComponentPreview'
import ApplyWebsitesStyles from '@site/src/ApplyWebsitesStyles'

<ApplyWebsitesStyles />

> The **Card** is container for brief details about a specific topic. It can
> showcase key highlights, associated content, or navigation options. When
> grouped, it display sets of related information.

## Overview

:::important

Due to the complexity of the Card component, we have defined specific patterns
for its usage. Consumers should refer to the
[Card Patterns](/websites/build/design-patterns/cards-layout) documentation to
explore these patterns and ensure consistency in implementation.

:::

### Standard Card

<StorybookComponentPreview
  component="card"
  prism="websites"
  story="card-standard"
></StorybookComponentPreview>

### Emphasized Card

<StorybookComponentPreview
  component="card"
  prism="websites"
  story="card-emphasized"
></StorybookComponentPreview>

## Component structure

### Standard Card

The Standard Card is the default version, designed for structured content
presentation. It supports different layouts, container styles, and an extended
set of elements.

Layouts:

- Grid / Vertical: Organizes cards in a column-based format, ideal for
  displaying multiple items in a structured way.
- List / Horizontal: Arranges cards side by side for better scanning in lists or
  comparison views.

Container Styles:

- Solid (★ Preferred): Default style with a background fill for clarity and
  emphasis.
- Outlined: Uses a border for separation while keeping the background
  transparent.
- Transparent: No background, allowing seamless integration with surrounding
  content.

### Emphasized Card

The Emphasized Card is a more visually striking variant, designed for
highlighting key content with a background image and a restricted set of
elements.

Key Characteristics:

- Flexible layout (not constrained to a specific format).
- Limited elements to ensure clarity and impact.

## General guidance

### When to use

The card is ideal for presenting concise, visually structured information in a
consistent and reusable format. Use cards when:

- Highlighting key content: To showcase featured items, important details, or
  summaries.
- Grouping related information: To organize and display collections of similar
  or connected content.
- Facilitating user actions: To create clickable elements for navigation or
  interaction.
- Enhancing visual clarity: To break complex information into manageable,
  visually distinct units.
- Ensuring flexibility: To adapt content across various layouts, platforms, or
  devices.
- Drawing attention with emphasis: Use the emphasized card when a background
  image and limited content elements are needed to create a high-impact,
  visually engaging focal point. Ideal for promotions, key messages, or featured
  content.

### Best practices

- Design the card using essential action/s and information.
- Limit the amount of actions in one card, adding several can confuse the user
  and slow down the flow.
- Layout cards in a list or a grid, as they are usually meant to display a big
  group of items for user to scan and pic in a group comparison such as a list
  of products within a category or search results.
- Avoid adding excessive elements, this includes not only interactive elements
  but unnecesary visual decoration such as dividers and extra paddings, our
  spacing modules and component hierarchical variants are thought to create the
  needed hierarchies without extra elements.
- Use concise writing and match the CTA with the title, mind the content as a
  whole.
- Mind the height of the card, they are usually placed in a grid which should
  contain a good amount of items before scrolling.
- Use background video carefully: Only apply when it enhances engagement without
  overwhelming the user experience.
- Use emphasized cards selectively: Reserve them for high-impact content,
  ensuring strong contrast for readability and avoiding unnecessary
  distractions.

### Layout

Cards are mostly meant to be placed in groups. Mind the layout taking into
account how the elements will behave in different breakpoints and how text would
fit with the localised versions.\
It is recommended setting a width of no less than 280px and no more than 500px.
For widths beyond this range, a horizontal version of the card may be more
suitable.

## Emphasized Card

### Definition

The emphasized card is designed for high-priority content, featuring a
background image with a restricted set of elements. It should be used for key
actions, featured content, or promotional highlights. The emphasized card
maintains a structured and visually distinct layout by supporting a restricted
set of elements.

### Anatomy

The allowed elements include:

1. **Tag group (optional):** a set of small labels positioned at the top to
   categorize or highlight key attributes.
2. **Background image with overlay (mandatory):** A visual element that enhances
   engagement and reinforces brand identity. The image must be sourced from
   approved Schneider Electric resources to ensure brand consistency and
   quality.
3. **Title (mandatory):** The primary text element, serving as the focal point
   of the card. It should be concise, clear, and informative.
4. **Description (optional):** A brief text block providing additional context.
   If the description exceeds 100 characters, it is truncated by default and
   fully revealed on hover.
5. **Button (optional):** A call-to-action (CTA) element that directs users to a
   relevant interaction or destination.

![Diagram showing the anatomy of a card emphasized component](card-emphasized-anatomy.svg)

### States

**Without and with a Button:**

- The entire card and the button is clickable.
- The title is underlined on hover.
- Background videos can play on hover.

**Long Description (over 100 characters):**

- Initially shows two lines, the full text appears on hover.

**Short Description (100 characters or less):**

- Full text always visible.
- Background video support available.

### Slots

- **Tags:** Displays tags inside the `tags` slot.
- **Content:** Title and description are placed in the default slot.
- **Footer:** The call-to-action button is placed in the `footer` slot.

#### Examples

- Tags Slot: `<slot name="tags" />`
- Default Slot: `<slot />`
- Footer Slot: `<slot name="footer" />`

### Restrictions

- A background image is required and must be provided via the `imageSrc`
  property.
- A title is mandatory and should be added using the `qds-title` component in
  the default slot.
- The `importance` property must be set to `emphasized`.

## Standard Card

### Definition

The standard card is a more flexible, modular component suitable for displaying
general content. It provides a structured layout with multiple content
variations.

### Anatomy

:::careful

Currently, only icons are implemented for the asset slot. Some of the
subcomponents are planned for future development.

:::

1. **Media:** This selects from video, photo or illustration. It has its own
   space for fitting certain controls on top of it, such as favorite and compare
   features or product badges.
2. **Assets slot:** This area lets you incorporate visual assets such as very
   simple infographics (donut chart), big text for data, avatar and icons.
3. **Instance swap slots:** Lets you select from a variety of subcomponents to
   build your layout, like title (and description) tag groups, buttons, labels,
   rating stars, etc.
4. **Divider:** Divide the bottom content when sticky footer appears.
5. **Footer slot:** A sticky slot to handle elements that should consistently
   stay at the bottom in all cards, such as call to actions.

![Diagram showing the anatomy of a card standard component](card-standard-anatomy.svg)

### Appearance

The card component offers three appearance variations to suit different design
needs:

1. **solid ★** \
   Features a solid background color, providing the right visual hierarchy and
   ensuring overall consistency. \
   This is the primary and recommended style.

2. **transparent** \
   Lacks a background color, border radius for bottom corners and removes outer
   padding for better alignment. Ideal for layouts where the card supports
   secondary content or requires a lower level of prominence.
3. **outlined** \
   Includes a background color with a sub-section border outlining the card's
   edges. Used to define card boundaries in layouts with similar background
   colors. This style is less preferred visually as strokes are not a common
   feature in our design language.

![Visual appearance of the card component](appearance.svg)

### Layout

The list layout should not be used in mobile, the layout value should be updated
based on a breakpoint.

The card is a flexible component designed to hold various elements within its
instance slots. It supports two layout options:

Card component has 2 types of alignment:

![Different layouts for card component](layout.svg)

### Hover States

1. **General rules** Hover effects are only applied to cards with `solid` or
   `outline` layout and when the `href` property is specified.
2. **Single-Interaction card**
   - Hovering anywhere on the card highlights the title with an underline and
     applies the general hover effects (elevation and shadow).
   - A CTA is optional, as the title serves as the primary interactive element.
     In such cases, the title itself provides a clear and intuitive action
     point, making an additional CTA unnecessary. Ensure the title remains
     prominent, with clear visual hierarchy and avoid conflicting actions if a
     CTA is added.
3. **Multi-Interaction card**
   - Hover effects are applied when cards contain multiple interactive and
     navigational elements (E.g. links etc.).
   - The card shadow movement effects trigger on hover.

### Page layout recommendations

The card component is usually presented in groups. For laying out these groups
in the page recommendations are:

- Use a consistent width for similar cards in a grid layout.
- Keep a proper spacing between multiple cards depends on the hierarchy and use
  case.
- Use 2-4 cards per row for standard card.
- Keep consistent height, utilizing a footer slot (within standard cards) to
  balance content differences.

#### Grid 4x

![Card grid layout with four columns](grid-4.svg)

#### Grid 3x

![Card grid layout with three columns](grid-3.svg)

#### Grid 2x

![Card grid layout with two columns](grid-2.svg)

#### Grid List

![Card component displayed in a list format](grid-list.svg)

### Slots

:::info

These are some possible elements of the card. However, for more details, code
examples, and usage patterns see the storybook card patterns examples
[card patterns](https://storybook.se.com/index.html?path=/docs/qds-websites_templates-cards--document)

:::

#### Media

The Media component supports multiple aspect ratios and media types, with clear
usage constraints to ensure visual consistency and accessibility across card
layouts.

Supported Media Types:

- Image.
- Video (Open always in a Modal).

Supported Aspect Ratios:

- 1:1 — image only.
- 3:2 — image or video.
- 16:9 — image or video.

Important Usage Guidelines:

- Action button (icon-button): The action button is only allowed for the “Add to
  favourites” use case.
- Mutual exclusivity with Assets:
  1. Media will be shown if there is an `imageSrc` or a `videoSrc` value.
  2. Assets and Media must not be used together within the same use case.
- Theme constraint: The Light theme must be applied when Media is used in
  Product Card use cases.

Design Rationale & Best Practices:

- Layout consistency is the priority:
  - Cards within the same row must visually align. This is more important than
    strictly adhering to traditional video aspect‑ratio conventions—especially
    since videos do not play inline within the card.

- 3:2 is the safest and most flexible ratio:
  - Prevents awkward cropping.
  - Provides sufficient horizontal space for video thumbnails and play
    indicators.
  - Works well across mixed media card rows.

- 1:1 is intentionally excluded in mixed layouts:
  - Square ratios tend to:
    - Over‑densify content.
    - Reduce thumbnail clarity.
    - Create awkward transitions when opening wider modals.

:::careful Important

- Media and Asset slot are not allowed in one same use case.
- If both the media and asset slots are specified, the media will take priority
  and be displayed.
- In `emphasized` importance **only native videos** are allowed, platform videos
  will not be displayed in the background.
- Most card rows contain a mix of image and video cards. Using different aspect
  ratios within the same row (e.g., 16:9 alongside 3:2) causes misalignment and
  breaks visual rhythm. **All cards in a row must share the same aspect ratio.**

:::

![Diagram showing the anatomy of the media in the card](media-anatomy.svg)

#### Assets

:::careful

Currently, only icons are implemented. **Chart**, **Value** and **Avatar** are
planned for future development.

:::

The card component includes 4 asset types, allowing for flexible content
presentation:

1. **Icon:** A graphical symbol used to represent actions, statuses, or
   categories. Icons provide a quick visual reference and can help enhance the
   clarity of the card's message.

#### Default slot

The default slot is designed to hold patterns, allowing flexibility in content
placement. Any pattern within this slot can be inserted.

![Default slot placement in a card component](slot-default.svg)

#### Footer

Similar to the default slot, the footer slot also supports patterns. You can
place any pattern inside the footer slot to customize the layout as required.

For 'grid' layout the footer will be sticky to the bottom.

![Footer slot placement in a card component](slot-footer.svg)

#### Logo

The Logo Slot is a placeholder designed exclusively for displaying logos within
the card. It allows flexibility in integrating various logo designs while
maintaining a consistent layout.

Purpose:

- The logo slot is exclusively for displaying logos within the card.
- It ensures consistent placement and styling of logos across all card
  implementations.

Flexibility:

- Supports logos of different sizes to accommodate diverse branding
  requirements.
- Consumers can tailor the logo design to fit their specific needs while
  adhering to guidelines.

Implementation Requirements:

- To use the logo slot, consumers must create a local component for their logo
  on the respective page.
- For correct functionality, we recommend using vector logos (e.g., SVG format)
  within an auto-layout frame. This ensures scalability, proper alignment, and
  consistent rendering.

![Logo slot placement in a card component](element-logo.svg)

### Patterns

#### Title

The Title within the card component is composed of the qds-title component and a
description. This structure provides flexibility to accommodate various content
types and use cases.

Title sizes \
The title can be displayed in three different sizes to suit different design
requirements:

- Large: Typically used for prominent content or when the title is the main
  focus.
- Standard: The default size, used for most common use cases.
- Small: Used for secondary or less important titles, where the hierarchy is
  smaller.

Action button \
The title section includes an action button positioned on the right side. This
button can be used for various actions, such as expanding the content, opening a
modal, or navigating to another page.

Properties for managing title and description \
The card allows for two properties to control the visibility of the title and
description:

- Hide title: In some use cases, it may be necessary to hide the title, leaving
  the description as the focus of the card.
- Hide description: Alternatively, the description can be hidden, allowing the
  title to stand out more prominently.
- These properties give flexibility in how content is presented and ensure that
  the card component can be adapted to different design needs and content
  layouts.

It's important that the `<qds-title>` is assigned the
`variant="web-main-subsection-card"` prop. This ensures that the title follows
the correct styling and behavior for this specific card variant.

![Title placement in a card component](element-title.svg)

#### Control group

The control group organizes interactive elements within the card and is
available in two types: button group and link group.

Button group Alignment variants:

- Vertical: Recommended for use in grid cards.
- Horizontal: Recommended for use in list cards.
- Amount properties: Includes three boolean properties to manage the number of
  buttons displayed in the group - max 4 buttons.

Link group: Includes 4 boolean properties to control the number of links
displayed in the group. Max amount of links - 5.

![Control group placement in a card component](element-controlgroup.svg)

#### Tag group

The tag group component is designed to display a set of tags within a card,
providing contextual information or categorization.

Features

- Maximum capacity: Supports up to 4 tags within a group.
- Action button: Includes an optional action button to provide additional
  interactivity or functionality.
- Customizable importance levels: Each tag's importance level can be adjusted by
  consumers to represent priority, status, or emphasis.
- Flexible layout: The tag group integrates seamlessly into the card's design,
  maintaining a clean and organized appearance.

![Tag group placement in a card component](element-taggroup.svg)

#### Label group

The label group component is used within a card to display a set of contextual
tags or links. It provides a clear and organised way to group related
information within the card.

Features

- Label component: The group includes a primary label component, which helps
  categorise or identify the content within the card.
- Subdued tags: The group contains a set of subdued tags (up to 5) with
  dividers, used for displaying additional, less prominent information or
  categories.
- Links: The set of tags can be replaced with a set of links (up to 5) if
  interaction or navigation is needed instead of just categorisation.
- Action button: An optional action button can be included to provide additional
  functionality or user interaction within the label group.
- Dividers: Tags are separated by dividers to visually organise the elements and
  maintain clarity.

![Label group placement in a card component](element-labelgroup.svg)

#### Price

The Price component is a set of elements used to display pricing information.
The price label is the mandatory element, while other elements like the tag,
action button, flag logo, and info icon are optional and can be added as needed.

Properties:

1. Content alignment:

- start: Aligns content to the left.
- center: Centers the content.

2. Tag (Boolean)
3. Flag logo (Boolean)
4. Action button (Boolean)
5. Disclosure (Boolean)

Elements:

- Price label: The mandatory element displaying the price value.
- Tag: label next to the price, indicating special offers.
- Flag logo: A logo representing a currency, placed before the price label.
- 2 Info icons (Icon button): An icon that provides more details when hovered.
- Disclosure: Descriptive text providing more context or details about the
  price.

![Price placement in a card component](element-price.svg)

#### Toolbar

The Toolbar in the card component is used to display interactive elements such
as actions, tags, and checkboxes. It is divided into two areas: Start and End,
which can be customized through properties to fit different use cases.

Start and end areas

- The toolbar consists of two areas: Start and End. These areas can be populated
  with different set of elements depending on the use case.
- Both the Start and End areas can be managed through properties, allowing for
  dynamic customization of content.

Available options: For each side each area (Start and End) can have one of the
following three options:

1. Tag group: A collection of tags that categorize or label the content.
2. Checkbox: A checkbox control, useful for selection or filtering purposes.
3. Actions: A group of action buttons, such as Edit, Delete, or Share, enabling
   user interaction.

Restrictions

- No duplicate Items: It is not recommended to place the same type of item (E.g.
  two tag groups, two checkboxes, or two action buttons) in both the Start and
  End areas simultaneously. This ensures visual consistency and avoids
  overcrowding of controls.

![Toolbar placement in a card component](element-toolbar.svg)

### Restrictions

#### Media

It is not possible to use both the media and asset slots simultaneously. This
restriction ensures proper layout and avoid conflicts in the card design.

#### Action button placement

Some elements (e.g. tag group, title, label group) have an action button placed
on the right side. We recommend placing these elements only at the top of the
card to ensure consistent alignment and a clean, user-friendly layout.

#### Hover effect

The hover effect is only applicable for cards with solid and outlined styles
when the card or title is potentially clickable. This ensures that interactive
elements are visually distinguishable and enhances the user experience by
providing clear feedback.

#### Toolbar

No duplicate Items: It is not recommended to place the same type of item (e.g.,
two tag groups, two checkboxes, or two action buttons) in both the Start and End
areas simultaneously. This ensures visual consistency and avoids overcrowding of
controls.

#### Tooltip text

- The `favorite-label` prop should be explicitly set based on the state of the
  corresponding element to ensure proper accessibility and user experience.

- For example, if `is-favorite` is `false`, the label could be
  `"Add to my Products"`; if `true`, it could be `"Remove from my Products"`.

## Implementation tips

Decorative images doesn't need an `alt` text to avoid generating unnecessary
information for assistive technologies. For product cards add an `image-alt`
prop with a product description so the card will behave as a product card:

With an `image-alt` prop vs. without an `image-alt` prop:

```jsx live
<div class="qds-main-subsection flex-row qds-unrelated">
  <qds-web-card
    style={{ 'max-width': '360px' }}
    importance="standard"
    appearance="solid"
    layout="grid"
    image-src="https://www.one-elec.com/media/catalog/product/cache/c6a6f93a4bec19c770d90e5a4401005f/C/6/C63F31M500.png"
    image-alt="ComPacT NSX400N"
    checkbox-label="checkbox label"
    aspect-ratio="3:2"
  >
    <qds-title
      layer="main"
      level="subsection"
      variant="web-main-subsection-card"
      tag="h3"
      kicker="Optimizing Remote Efficiency"
      subtitle="Comprehensive Datasheets for Seamless Global Operations"
    >
      Remote Operations - Datasheets Global
    </qds-title>
  </qds-web-card>

  <qds-web-card
    style={{ 'max-width': '360px' }}
    importance="standard"
    appearance="solid"
    layout="grid"
    image-src="https://www.one-elec.com/media/catalog/product/cache/c6a6f93a4bec19c770d90e5a4401005f/C/6/C63F31M500.png"
    image-alt=""
    checkbox-label="checkbox label"
    aspect-ratio="3:2"
  >
    <qds-title
      layer="main"
      level="subsection"
      variant="web-main-subsection-card"
      tag="h3"
      kicker="Optimizing Remote Efficiency"
      subtitle="Comprehensive Datasheets for Seamless Global Operations"
    >
      Remote Operations - Datasheets Global
    </qds-title>
  </qds-web-card>
</div>
```

The `imageSrc` property specifies the source path or url for the card image.

- To specify the source path or url based on the responsive image [srcSet][]
  attribute add one or more strings separated by commas, indicating possible
  image sources for the user agent to use.
- Alternatively, when a videoSrc is set, the image is shown while the video is
  downloading. If this attribute isn't specified, nothing is displayed until the
  first frame is available, then the first frame is shown as the poster frame.
- This image will be shown when the video opens in a modal.

## Recommendations

### Size

#### Emphasized card

Emphasized card can be presented in different sizes, depends on layout. The card
component is flexible.

Width restrictions

- min 200px
- max 1424px

Height restrictions:

- min height 338px
- max height 600px

#### Standard card

Grid

- web - min recommended 280. Max restriction 700px
- web - min restriction for width - 200 (⚠️ not recommended)

List

- web min recommended 600. Max restriction - 1424px
- web min 400px (⚠️ not recommended)

### Characters

#### Emphasized Card

- kicker: min 6 → max 75
- section title: min 6 → max 100
- subtitle: min 6 → max 100
- Default state description: min 40 → 100
- Hover state description: min 40 → 200
- CTA: 20

### Instance swap slots

- Maximum swaps: Up to 14 swaps can be used.
- Number of elements: Currently supports 10 elements (⚠️ expandable if needed).

### Footer

**Divider:** We do not recommend using the divider by default, as it can clutter
the design and reduce visual clarity. Use it only when necessary to enhance
content separation.

**Instance Swap Slots:** Leverage the slots to include appropriate footer
content, such as actions or supplementary information, ensuring they align with
the card's purpose and layout.

### Mobile option

The card component automatically adapts to mobile-specific settings when the
Android website platform is applied.

**Key Details**

- Automatic Variables: The component leverages pre-defined mobile variables
  optimized for Android platforms, ensuring a seamless user experience on mobile
  devices.
- No Manual Configuration Needed: Once the Android platform is selected, the
  card automatically applies the relevant mobile styles.

## Importing

<CherryPickComponent component="QdsWebCard" prism="websites" />

## Component reference

### `qds-web-card`

<StencilApiTable
  componentTag="qds-web-card"
  category="props"
  data={stencilDocs}
/>

[srcSet]: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#srcset
