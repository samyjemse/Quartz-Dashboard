---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Block Carousel

# Writing settings
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

# Content overview
summary:
  Learn when to use the Block Carousel component, when to avoid it, and how to
  configure supported block types, indicators, and content constraints.
answersTo:
  - What is the Block Carousel component?
  - When should I use a Block Carousel?
  - When should I avoid using a Block Carousel?
  - What usability and accessibility concerns apply to carousels?
  - Which block types can a Block Carousel contain?
  - Why must all slides use the same block type and content position?
  - Which indicator options are available for Block Carousel?
topics:
  - Block Carousel
  - Carousel usage
  - Slide indicators
  - Block hero
  - Block promo
  - Accessibility considerations
  - Content constraints
---

import stencilDocs from '@quartzds/websites/docs.json'
import CherryPickComponent from '@site/src/CherryPickComponent'
import StencilApiTable from '@site/src/StencilApiTable'
import StorybookComponentPreview from '@site/src/StorybookComponentPreview'
import ApplyWebsitesStyles from '@site/src/ApplyWebsitesStyles'

<ApplyWebsitesStyles />

> The **Block Carousel** is the component that enables users to navigate
> horizontally to view a series of blocks.

## Overview

<StorybookComponentPreview
  component="block-carousel"
  prism="websites"
  story="block-carousel"
></StorybookComponentPreview>

## Common usage

### When to use Block Carousel?

Use the `qds-web-block-carousel` component in the following situations:

<ol type="a">
  <li>
    **Limited Space:** When you need to display multiple pieces of content
    within a limited space efficiently.
  </li>
  <li>
    **Visual Appeal:** To create a visually engaging experience, such as
    showcasing a portfolio, featured products, or image galleries.
  </li>
  <li>
    **Highlighting Promotions:** To feature rotating promotions, announcements,
    or Special offers without overwhelming the user.
  </li>
</ol>

### When not to use Block Carousel?

Avoid using the `qds-web-block-carousel` component in the following situations:

<ol type="a">
  <li>
    **Critical Content:** If the content is vital and needs to be immediately
    visible, a carousel might hide important information.
  </li>
  <li>
    **User Engagement:** When you require user interaction or engagement with
    all pieces of content, as users might overlook some slides.
  </li>
  <li>
    **SEO Importance:** If SEO is a priority, content within carousels may be
    less visible to search engines compared to static content.
  </li>
  <li>
    **Performance Issues:** On low-bandwidth connections or less powerful
    devices, carousels can impact loading times and performance.
  </li>
  <li>
    **Complexity:** If the implementation or maintenance of a carousel adds
    unnecessary complexity to your project.
  </li>
  <li>
    **Accessibility Concerns:** Carousels can be challenging for users with
    disabilities, especially those relying on screen readers or keyboard
    navigation.
  </li>
</ol>

### Usability guidelines

Try to avoid auto-rotation on mobile.

### Block Carousel Hero vs. Block Carousel Promo

Find more information about the [block hero](../block-hero) and
[block promo](../block-promo) components in its documentation page.

## Properties

### blockType

The `blockType` property indicates the type of block that will slide and places
the indicator correctly.

:::important

The carousel should only contain one type of block: [block hero](../block-hero)
or [block promo](../block-promo). Do not mix them.

Additionally, when using Block Promo, all slides must use the same
`contentPosition` value. Mixing different alignment values across slides is
**forbidden** because it will cause the carousel to malfunction.

:::

### indicator

The `indicator` property comes in 2 variants:

#### manual

Switching between pages is activated by clicking on the "previous" (`<`) or
"next" (`>`) buttons.

```jsx live
<qds-web-block-carousel
  aria-roledescription="carousel"
  aria-label="hero blocks"
  indicator="manual"
  interval="5000"
  block-type="hero"
>
  <qds-web-block-hero
    importance="standard"
    main-title="Accelerate the digital process"
    title-tag="h1"
    kicker="Kicker"
    description="Stay ahead with innovations for a sustainable world and explore how software and technologies make the digital, electric world a reality."
    image-src="https://energyfutureslab.com/wp-content/uploads/2018/10/blog_mobility_in_a_low_carbon_future.jpg"
  ></qds-web-block-hero>

  <qds-web-block-hero
    importance="standard"
    main-title="Get the latest insights"
    title-tag="h2"
    kicker="2024"
    description="Discover Schneider Electric Insights on Sustainability, Electricity 4.0, and Next-generation automation. These three issues are the core of our brand. Dive deeper into these topics to better understand our actions and motives."
    description-list="false"
    image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  ></qds-web-block-hero>

  <qds-web-block-hero
    importance="standard"
    main-title="Innovation Summit World Tour"
    subtitle="Subtitle"
    title-tag="h2"
    kicker="Kicker"
    description-list="We discuss the future of sustainability with experts and thought leaders;This event covers topics such as strategy and innovation"
    image-src="https://www.graygroupintl.com/hubfs/Gray%20Group%20International/GGI%20-%20Approved%20and%20Converted%20%28WebP%29/Wind%20Energy%20Harnessing%20the%20Power%20of%20Air.webp"
  ></qds-web-block-hero>
</qds-web-block-carousel>
```

#### auto

Page indicators are changing with smart animation flowing smoothly from one
state to another. Play/pause button is always present and the carousel will
automatically switch between slides. The user can still slide manually using the
indicators.

```jsx live
<qds-web-block-carousel
  aria-roledescription="carousel"
  aria-label="hero blocks"
  indicator="auto"
  interval="6000"
  block-type="hero"
>
  <qds-web-block-promo
    importance="standard"
    main-title="Accelerate the digital process"
    title-tag="h1"
    kicker="Kicker"
    description="Stay ahead with innovations for a sustainable world and explore how software and technologies make the digital, electric world a reality."
    description-list='["Create cases to help from our experts","Manage cases and view case history"]'
    image-src="https://energyfutureslab.com/wp-content/uploads/2018/10/blog_mobility_in_a_low_carbon_future.jpg"
  ></qds-web-block-promo>

  <qds-web-block-promo
    importance="standard"
    main-title="Get the latest insights"
    title-tag="h2"
    kicker="2024"
    description="Discover Schneider Electric Insights on Sustainability, Electricity 4.0, and Next-generation automation. These three issues are the core of our brand. Dive deeper into these topics to better understand our actions and motives."
    description-list="false"
    image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  ></qds-web-block-promo>

  <qds-web-block-promo
    importance="standard"
    main-title="Innovation Summit World Tour"
    subtitle="Subtitle"
    title-tag="h2"
    kicker="Kicker"
    description-list="We discuss the future of sustainability with experts and thought leaders;This event covers topics such as strategy and innovation"
    image-src="https://www.graygroupintl.com/hubfs/Gray%20Group%20International/GGI%20-%20Approved%20and%20Converted%20%28WebP%29/Wind%20Energy%20Harnessing%20the%20Power%20of%20Air.webp"
  ></qds-web-block-promo>
</qds-web-block-carousel>
```

### interval

The `interval` property sets the amount of time in milliseconds between
automatic transitions when the `indicator` is set to `auto`. If false, the
default value is 5000.

### label

Defines a string value that is used to name the carousel adding internally an
`aria-label` attribute.

It should describe the purpose of the carousel based on its content. It can be
the heading of the carousel section if that heading is present on the page. Try
not to use general labels like “promo” or “hero”.

## Implementation tips

### Slot

The Block Carousel should contain a series of block hero or block promo as a
[slot][].

### Slide number

Block Carousel allows you to add from a minimum of 2 to 10 slides for manual,
and 2 to 6 slides for auto.

#### Do's

- Use carousel within a specific, and relevant context.
- Make sure the previous and next buttons are easier to notice than the content.
- Show most important slides always first.
- We recommend using no more than 5 slides for all carousel types.
- Use block carousel when you need to display one slide at a time per viewport.
- Use standard carousel when you need to see multiple slides at once per
  viewport.
- Maintain a consistent layout and design across all slides to avoid confusing
  the user.
- If the carousel auto-advances, ensure the timing is consistent and not too
  fast.
- Timing should be defined according to the context, using 3 words per second as
  a guideline).

#### Dont's

- Do not use carousel when there is only one slide in it available.
- We do not recommend the usage of auto-advancing carousel in mobile and tablet.
- Avoid using it for essential content that users might miss if they do not
  interact with the carousel.
- Do not mix different alignment values across slides of one same carousel.

## Importing

<CherryPickComponent component="QdsWebBlockCarousel" prism="websites" />

## Platforms

The Block Carousel including both types `hero` and `promo` components are
designed two platforms `mobile / desktop` and four screen sizes `tablet` being
included in `mobile` and `large desktop` in `desktop`:

- Large desktop: 1280px+
- Desktop: 1024-1279px
- Tablet: 768-1023px
- Mobile: 375-767px

## Anatomy

![Carousel Indicator Anatomy](carousel-indicator-anatomy.svg)

## Component reference

### Properties

<StencilApiTable
  componentTag="qds-web-block-carousel"
  category="props"
  data={stencilDocs}
/>

[slot]: /build/usage/components#slots
