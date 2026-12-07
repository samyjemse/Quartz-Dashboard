---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Accordion

# Writing settings
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

# Content overview
summary:
  Learn when to use the Websites Accordion component, how it behaves, and how to
  configure accordion items, accessibility, and embedded content.
answersTo:
  - What is the Websites Accordion component?
  - When should I use an accordion on a website?
  - When should I avoid using an accordion?
  - What accessibility behavior should an accordion support?
  - How does Accordion compare with a Stepper or expandable section?
  - How do Accordion Item children work?
  - How do I configure an accordion item to open by default?
topics:
  - Accordion
  - Accordion item
  - Accessibility
  - Content organization
  - Expand and collapse
  - Usage guidance
  - Website components
---

import stencilDocs from '@quartzds/websites/docs.json'
import CherryPickComponent from '@site/src/CherryPickComponent'
import StencilApiTable from '@site/src/StencilApiTable'
import StorybookComponentPreview from '@site/src/StorybookComponentPreview'
import ApplyWebsitesStyles from '@site/src/ApplyWebsitesStyles'

<ApplyWebsitesStyles />

> The **Accordion** is a vertically stacked list of headers that reveal or hide
> associated sections of content.

## Overview

<StorybookComponentPreview
  component="accordion"
  story="accordion"
  prism="websites"
></StorybookComponentPreview>

## Definition

- Use an accordion to place long sections of information under a block that
  users can expand or collapse.
- Accordions reduce cognitive load by letting people choose which sections of
  content they want to see, such as questions in an FAQ.

## Common usage

### When to use

1. To organize related information into sections.
2. To shorten pages and reduce scrolling when content is not crucial to read in
   full.
3. When space is at a premium and long content cannot be displayed all at once,
   like on a mobile interface or in a side panel.
4. To prioritize essential information while still providing access to
   additional details for those who need it.

### When not to use

- Displaying links pointing to sections of the same page.
- Never put information that's required for the current task inside an
  accordion. Consider a treatment that gives it more prominence.
- If a user is expected to read all of the content.

## General guidance

### Accessibility guidance

Enable keyboard interactions with accordion:

- `tab` to switch between accordion items.
- When the accordion item is in focus, `space` or `enter` to expand or collapse
  the accordion item.
- Interactive elements (such as a link or button) within an expanded accordion
  item integrate into the tab order by default.

### Content guidance

- Title should be as brief as possible.
- If title is too long it can be wrapped to the next line.
- Content inside of a section may be split into paragraphs.

### Accordion vs Stepper

- To guide users through a process use a Stepper instead.

### Accordion vs Expandable section

Use an expandable section when the information inside each section is not
related, but users may still want access to extra context or clarification. For
example, this can apply to unrelated sections on an order details page, such as
account details and shipping details.

### Main rules

- Follow the QDS hierarchical structure for embedded content.
- Use accordion types for specific hierarchy levels.
- Accordion width may vary depending on where it is used.

## Accordion Item

Accordion Item is a component that must be a direct child of the Accordion
component. You can include as many Accordion Items as you like and specify the
necessary properties for each one.

### Properties

#### `is-open`

If this property is set to `true`, the Accordion Item will be open by default.

```jsx live
<qds-web-accordion>
  <qds-web-accordion-item text="This is a main section accordion">
    Incididunt Lorem ea commodo veniam. Id velit labore qui laboris enim aliquip
    enim ipsum nulla. Tempor ullamco duis excepteur qui labore quis culpa labore
    minim ex dolor ad. Aliqua pariatur anim fugiat nulla non. Labore labore esse
    enim quis reprehenderit exercitation consectetur occaecat. Non mollit dolor
    et exercitation ipsum. Occaecat do aute elit non ut sit irure sunt esse.
  </qds-web-accordion-item>
  <qds-web-accordion-item
    is-open="true"
    text="This is a main section accordion"
  >
    Incididunt Lorem ea commodo veniam. Id velit labore qui laboris enim aliquip
    enim ipsum nulla. Tempor ullamco duis excepteur qui labore quis culpa labore
    minim ex dolor ad. Aliqua pariatur anim fugiat nulla non. Labore labore esse
    enim quis reprehenderit exercitation consectetur occaecat. Non mollit dolor
    et exercitation ipsum. Occaecat do aute elit non ut sit irure sunt esse.
  </qds-web-accordion-item>
</qds-web-accordion>
```

#### `text`

The text that appears as the accordion item title.

#### `divider`

Control whether to display the bottom divider line or not, which can be useful
when using the accordion in the filtering panel use case.

```jsx live
<qds-web-accordion>
  <qds-web-accordion-item
    divider="false"
    text="This is a main section accordion"
  >
    Incididunt Lorem ea commodo veniam. Id velit labore qui laboris enim aliquip
    enim ipsum nulla. Tempor ullamco duis excepteur qui labore quis culpa labore
    minim ex dolor ad. Aliqua pariatur anim fugiat nulla non. Labore labore esse
    enim quis reprehenderit exercitation consectetur occaecat. Non mollit dolor
    et exercitation ipsum. Occaecat do aute elit non ut sit irure sunt esse.
  </qds-web-accordion-item>
  <qds-web-accordion-item
    divider="false"
    text="This is a main section accordion"
  >
    Incididunt Lorem ea commodo veniam. Id velit labore qui laboris enim aliquip
    enim ipsum nulla. Tempor ullamco duis excepteur qui labore quis culpa labore
    minim ex dolor ad. Aliqua pariatur anim fugiat nulla non. Labore labore esse
    enim quis reprehenderit exercitation consectetur occaecat. Non mollit dolor
    et exercitation ipsum. Occaecat do aute elit non ut sit irure sunt esse.
  </qds-web-accordion-item>
</qds-web-accordion>
```

## Layer and level

The `layer` and `level` properties set the [layer][] and [level][] to which the
accordion belongs. By default, the `layer` property is set to `main` and the
`level` property is set to `section`

```jsx live
<qds-web-accordion>
  <qds-web-accordion-item text="This is a main section accordion">
    Incididunt Lorem ea commodo veniam. Id velit labore qui laboris enim aliquip
    enim ipsum nulla. Tempor ullamco duis excepteur qui labore quis culpa labore
    minim ex dolor ad. Aliqua pariatur anim fugiat nulla non. Labore labore esse
    enim quis reprehenderit exercitation consectetur occaecat. Non mollit dolor
    et exercitation ipsum. Occaecat do aute elit non ut sit irure sunt esse.
  </qds-web-accordion-item>
</qds-web-accordion>
```

The accordion component is designed for two levels:

1. section
2. subsection

Depending on your content hierarchy, accordion can be used for Main, Panel and
Popup layers

```jsx live
<qds-web-accordion layer="panel" level="subsection">
  <qds-web-accordion-item text="This is a panel subsection accordion">
    Incididunt Lorem ea commodo veniam. Id velit labore qui laboris enim aliquip
    enim ipsum nulla. Tempor ullamco duis excepteur qui labore quis culpa labore
    minim ex dolor ad. Aliqua pariatur anim fugiat nulla non. Labore labore esse
    enim quis reprehenderit exercitation consectetur occaecat. Non mollit dolor
    et exercitation ipsum. Occaecat do aute elit non ut sit irure sunt esse.
  </qds-web-accordion-item>
</qds-web-accordion>
```

```jsx live
<qds-web-accordion layer="popup" level="section">
  <qds-web-accordion-item text="This is a popup section accordion">
    Incididunt Lorem ea commodo veniam. Id velit labore qui laboris enim aliquip
    enim ipsum nulla. Tempor ullamco duis excepteur qui labore quis culpa labore
    minim ex dolor ad. Aliqua pariatur anim fugiat nulla non. Labore labore esse
    enim quis reprehenderit exercitation consectetur occaecat. Non mollit dolor
    et exercitation ipsum. Occaecat do aute elit non ut sit irure sunt esse.
  </qds-web-accordion-item>
</qds-web-accordion>
```

:::important See the table of [allowed layer/level combinations][] to see how
these properties can be combined.

:::

### Restrictions

Do not use section level with titles. Use subsection level instead.

## Anatomy

![Accordion Anatomy](./accordion-anatomy.svg)

## Responsive

Accordion component is designed for 2 platforms:

- desktop – 1280 px and higher
- mobile (includes tablet) – 360 px to 767 px

## Layout

Accordion can be placed with main page content or placed inside of a container
such as side panel or popup.

## Implementation tips

### Setting HTML heading level

As
[recommended by the web standards](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements),
the `<h1>-<h6>` tags should be used to describe the semantic structure of the
document, not to set visual styles of the headings.

The `qds-accordion` component enables this good practice by decoupling the
visual hierarchy, defined by its `layer` and `importance` properties, from the
semantic structure, defined by its `tag` property:

In the following example, as there is only one section on the screen, that
section can use the `h1` level, and its subsections can use the `h2` level:

```jsx live
<div class="qds-main-section qds-related items-stretch">
  <qds-title tag="h1">The unique section uses a h1 heading</qds-title>
  <div class="flex flex-row qds-related">
    <div class="qds-main-subsection flex-1">
      <qds-web-accordion level="subsection" tag="h2">
        <qds-web-accordion-item text="This subsection uses a h2 heading">
          Velit nulla tempor quis cillum consequat laboris ut aute magna anim
          anim voluptate cillum Lorem. Nostrud nulla nisi esse occaecat. Eiusmod
          enim velit velit ipsum et nostrud officia. Reprehenderit amet eiusmod
          consectetur dolor anim amet sit. Sunt minim dolor qui quis proident
          sint est officia aute veniam.
        </qds-web-accordion-item>
      </qds-web-accordion>
    </div>
    <div class="qds-main-subsection flex-1">
      <qds-web-accordion level="subsection" tag="h2">
        <qds-web-accordion-item text="This subsection uses a h2 heading">
          Incididunt Lorem ea commodo veniam. Id velit labore qui laboris enim
          aliquip enim ipsum nulla. Tempor ullamco duis excepteur qui labore
          quis culpa labore minim ex dolor ad. Aliqua pariatur anim fugiat nulla
          non. Labore labore esse enim quis reprehenderit exercitation
          consectetur occaecat. Non mollit dolor et exercitation ipsum. Occaecat
          do aute elit non ut sit irure sunt esse.
        </qds-web-accordion-item>
      </qds-web-accordion>
    </div>
  </div>
</div>
```

In that other example, there are two sections on the screen, so they should use
the `h2` level, while their subsections use the `h3` level:

```jsx live
<div class="qds-main">
  <div class="qds-main-section qds-related items-stretch">
    <qds-title tag="h2">This first section uses a h2 heading</qds-title>
    <div class="flex flex-row qds-related">
      <div class="qds-main-subsection flex-1">
        <qds-web-accordion level="subsection" tag="h3">
          <qds-web-accordion-item text="This subsection uses a h3 heading">
            Incididunt Lorem ea commodo veniam. Id velit labore qui laboris enim
            aliquip enim ipsum nulla. Tempor ullamco duis excepteur qui labore
            quis culpa labore minim ex dolor ad. Aliqua pariatur anim fugiat
            nulla non. Labore labore esse enim quis reprehenderit exercitation
            consectetur occaecat. Non mollit dolor et exercitation ipsum.
            Occaecat do aute elit non ut sit irure sunt esse.
          </qds-web-accordion-item>
        </qds-web-accordion>
      </div>
      <div class="qds-main-subsection flex-1">
        <qds-web-accordion level="subsection" tag="h3">
          <qds-web-accordion-item text="This subsection uses a h3 heading">
            Incididunt Lorem ea commodo veniam. Id velit labore qui laboris enim
            aliquip enim ipsum nulla. Tempor ullamco duis excepteur qui labore
            quis culpa labore minim ex dolor ad. Aliqua pariatur anim fugiat
            nulla non. Labore labore esse enim quis reprehenderit exercitation
            consectetur occaecat. Non mollit dolor et exercitation ipsum.
            Occaecat do aute elit non ut sit irure sunt esse.
          </qds-web-accordion-item>
        </qds-web-accordion>
      </div>
    </div>
  </div>
  <div class="qds-main-section qds-related items-stretch">
    <qds-title tag="h2">This second section uses a h2 heading</qds-title>
    <div class="flex flex-row qds-related">
      <div class="qds-main-subsection flex-1">
        <qds-web-accordion level="subsection" tag="h3">
          <qds-web-accordion-item text="This subsection uses a h3 heading">
            Incididunt Lorem ea commodo veniam. Id velit labore qui laboris enim
            aliquip enim ipsum nulla. Tempor ullamco duis excepteur qui labore
            quis culpa labore minim ex dolor ad. Aliqua pariatur anim fugiat
            nulla non. Labore labore esse enim quis reprehenderit exercitation
            consectetur occaecat. Non mollit dolor et exercitation ipsum.
            Occaecat do aute elit non ut sit irure sunt esse.
          </qds-web-accordion-item>
        </qds-web-accordion>
      </div>
      <div class="qds-main-subsection flex-1">
        <qds-web-accordion level="subsection" tag="h3">
          <qds-web-accordion-item text="This subsection uses a h3 heading">
            Incididunt Lorem ea commodo veniam. Id velit labore qui laboris enim
            aliquip enim ipsum nulla. Tempor ullamco duis excepteur qui labore
            quis culpa labore minim ex dolor ad. Aliqua pariatur anim fugiat
            nulla non. Labore labore esse enim quis reprehenderit exercitation
            consectetur occaecat. Non mollit dolor et exercitation ipsum.
            Occaecat do aute elit non ut sit irure sunt esse.
          </qds-web-accordion-item>
        </qds-web-accordion>
      </div>
    </div>
  </div>
</div>
```

### Importing

<CherryPickComponent component="QdsWebAccordion" prism="websites" />

### Slot

The content of the Accordion Item component is put inside a [slot][]. The
Accordion component must contain at least one Accordion Item component as
[slot][].

All logic is handled automatically; you only need to specify the necessary
properties for the accordion and each accordion item.

## Component reference

### Properties

#### Accordion Item

<StencilApiTable
  componentTag="qds-web-accordion-item"
  category="props"
  data={stencilDocs}
/>

#### Accordion

<StencilApiTable
  componentTag="qds-web-accordion"
  category="props"
  data={stencilDocs}
/>

{/* TODO: add filtering panel pattern link once ready */}

[slot]: /build/usage/components#slots
[allowed layer/level combinations]:
  /learn/design-essentials/content-hierarchy/#allowed-layerlevel-combinations
[layer]: /learn/design-essentials/content-hierarchy/#vertical-hierarchy/
[level]: /learn/design-essentials/content-hierarchy/#nested-hierarchy/
