---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Writing settings
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

# Content overview
summary:
  This page provides detailed documentation for the Tag component properties,
  including text, icons, sizes, importance, status, and badge customization. It
  also covers design-only properties like states, themes, and responsiveness.
answersTo:
  - What properties are available for the Tag component?
  - How do I set text, icons, and badges for a Tag?
  - What sizes and importance levels are available for Tags?
  - How do I use the status property to customize Tag appearance?
  - What are the design-only properties for the Tag component?
  - How do themes and responsiveness work for Tags?
  - What are the best practices for using Tag properties?
topics:
  - Tag component properties
  - Text and icon customization
  - Sizes and importance levels
  - Status and badge properties
  - Design-only properties (Figma-related)
  - Themes and responsiveness
  - Best practices for Tag customization
---

import { TwoCols } from '@site/src/Columns'
import { Careful, Do, Dont, Example } from '@site/src/DoDont'
import stencilDocs from '@quartzds/core/docs.json'
import StencilApiTable from '@site/src/StencilApiTable'

## Available component properties

<StencilApiTable componentTag="qds-tag" category="props" data={stencilDocs} />

## Property details

### Text

The `text` property sets the label displayed in the tag:

```jsx live
<qds-tag text="label"></qds-tag>
```

### Icon

- Use the `icon-name` property to display an icon on the button. Quartz will
  look into the `default` icon library unless you specify another library using
  the `icon-library` property.

- In Figma, enable the `🅵 icon` toggle to see the `icon-name` property. See the
  [Usage > Icons][] instructions for more details.

- Use the `icon-name` property to display an icon on the Tags. We recommend
  using the <b>standard tag with icon</b> first, as the icon adds context, which
  is critical for accessibility. Use the other options last to maintain
  consistency across all systems. However, the following options may be
  indispensable for some tables and complex statuses.

  **Note**: For accessibility, always provide a `icon-description` when using
  the `icon-*` properties.

```jsx live
<qds-tag
  icon-name="ai-brain"
  text="Content"
  icon-description="AI Brain Icon"
></qds-tag>
```

### Size

Tags follow the transversal [control size][size-principle] principles. Use the
`standard` size unless you're in one of the specific contexts described on that
page.

```jsx live
<div class="qds-controls qds-related">
  <div class="qds-controls qds-related flex flex-row">
    <qds-label inline text="Standard size:"></qds-label>
    <qds-tag importance="emphasized" text="Save"></qds-tag>
    <qds-tag text="Cancel"></qds-tag>
  </div>
  <div class="qds-controls-large qds-related flex flex-row">
    <qds-label inline size="large" text="Large size:"></qds-label>
    <qds-tag size="large" importance="emphasized" text="Save"></qds-tag>
    <qds-tag size="large" text="Cancel"></qds-tag>
  </div>
  <div class="qds-controls-small qds-related flex flex-row">
    <qds-label inline size="small" text="Small size:"></qds-label>
    <qds-tag size="small" importance="emphasized" text="Save"></qds-tag>
    <qds-tag size="small" text="Cancel"></qds-tag>
  </div>
</div>
```

### Importance

Tags follow the transversal [Importance][] principle through its `importance`
property. Use the standard importance for the majority of Tags.

```jsx live
<div class="qds-controls flex-row">
  <qds-tag text="Standard"></qds-tag>
  <qds-tag importance="emphasized" text="Emphasized"></qds-tag>
  <qds-tag importance="subdued" text="Subdued" icon-name="ai-brain"></qds-tag>
</div>
```

### Status

The `status` property defines the visual style of the tag, depending on the type
of tag you want to use.

```jsx live
<div class="qds-controls flex-row">
  <qds-tag text="neutral"></qds-tag>
  <qds-tag status="warning" text="warning"></qds-tag>
  <qds-tag status="error" text="error"></qds-tag>
  <qds-tag status="success" text="success"></qds-tag>
  <qds-tag status="info" text="info"></qds-tag>
</div>
```

### Badge

**Note**: For accessibility, always provide a `badge-description` when using the
`badge` property.

```jsx live
<qds-tag
  text="tag with badge"
  badge="true"
  badge-description="important"
></qds-tag>
```

## Design-only properties

Also known as Figma-related properties, these parameters are necessary to make
the designed component look like a developed one. Interactive components, for
instance, are implemented with native states such as hover, pressed, etc. These
have to be recreated in Figma as well.

Quartz offers a set of customizable properties to tailor the component to your
needs.

:::note Don’t see the booleans?

Boolean properties (“on/off”) involve displaying or hiding an element referred
to as 'optional'. In Figma, you can interact with either by toggling the
associated switch. In code, specify the element to display. It will be hidden by
default.

:::

### State

The `state` property is intended to simulate the HTML interactions of
interactive components.

<TwoCols>

<Example chipIcon='' chipText="default" theme="light">

![](https://placehold.co/300x200/webp?text=default%20state)

</Example>

<Example chipIcon='' chipText="hover" theme="light">

![](https://placehold.co/300x200/webp?text=hover%20state)

</Example>

<Example chipIcon='' chipText="pressed" theme="light">

![](https://placehold.co/300x200/webp?text=pressed%20state)

</Example>

<Example chipIcon='' chipText="disabled" theme="light">

![](https://placehold.co/300x200/webp?text=disabled%20state)

</Example>

</TwoCols>

Each Quartz component is built on the atomic design approach. Elements
highlighted refer to nested components that come from Quartz Open.

## Themes and responsiveness

Quartz offers different modes to customize the component’s appearance:

- two collections with four modes for different **platforms**
- two modes for **themes**.

:::tip Figma tip

In Figma, the mode change is done via the Apply variable mode icon button within
the Appearance section in the right-hand panel:

![](figma-tip-variable-mode.webp)

:::

### Platforms

Quartz offers distinct desktop and mobile versions of its components for
improved accessibility and usability. The differences include: spacing, gaps,
padding, font sizes, trigger sizes, etc.

<TwoCols>
  
<Example chipText='Smartphone • 320–767px' chipIcon='mobile-phone' theme="light">

![](https://placehold.co/322x200/webp?text=Smartphone%0Acode%20example)

</Example>

<Example chipText='Desktop • > 1280px' chipIcon='laptop-front' theme="light">

![](https://placehold.co/322x200/webp?text=Desktop%0Acode%20example)

</Example>

</TwoCols>

### Themes

Quartz components are available in both Light and Dark mode for all their
variants.

<TwoCols>

<Example chipText='Light'  chipIcon='sun' theme="light">

![](https://placehold.co/322x200/webp?text=Light%20theme%0Acode%20example)

</Example>

<Example chipText='Dark'  chipIcon='moon' theme="dark">

![](https://placehold.co/322x200/black/gray/webp?text=Dark%20theme%0Acode%20example)

</Example>

</TwoCols>

[importance]: /learn/design-essentials/importance/
[size-principle]: /learn/design-essentials/controls#size/
[Usage > Icons]: /build/usage/icons/#icon-properties-in-components/
