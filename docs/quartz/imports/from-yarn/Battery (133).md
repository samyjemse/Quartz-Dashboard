---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

intent: Use

voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience
---

import { TwoCols } from '@site/src/Columns'
import { Careful, Do, Dont, Example } from '@site/src/DoDont'
import stencilDocs from '@quartzds/core/docs.json'
import StencilApiTable from '@site/src/StencilApiTable'

## Available component properties

<StencilApiTable componentTag="qds-title" category="props" data={stencilDocs} />

## Property details

### Text

In Figma, define the title text in the `text </>` property.

In code, put the text between the `<qds-title>` and `</qds-title>` tags:

```jsx live
<qds-title>This is a title</qds-title>
```

Emphasize a few words in the title to catch the user's attention on the most
significant information, as demonstrated in the [feedback design
patterns][feedback-pattern].

#### Emphasizing words

In Figma, select the words and apply the matching `title-emphasized` text style.
You may also apply one of the [feedback colors][feedback-pattern].

In code, wrap the words in `<strong></strong>` tags:

```jsx live
<qds-title>
  <strong>8 items</strong> pending approval
</qds-title>
```

:::soon Set the `feedback-color` property to one of the feedback colors to apply
color to the emphasized words only:

```jsx live
<qds-title feedback-color="information">
  <strong>8 items</strong> pending approval
</qds-title>
```

:::

#### Kicker

Use the `kicker` property to set an optional kicker text above the title.

In Figma, enable the `🅵 kicker` toggle to see the `kicker` property.

```jsx live
<qds-title kicker="Documentation">Tutorials</qds-title>
```

#### Subtitle

Use the `subtitle` property to set an optional subtitle text above the title.

In Figma, enable the `🅵 subtitle` toggle to see the `subtitle` property.

```jsx live
<qds-title subtitle="Get started in minutes">Tutorials</qds-title>
```

### Layer and level

The `layer` and `level` properties set the [layer][] and [level][] to which the
title belongs.

```jsx live
<qds-title layer="panel" level="root">
  This is a root panel title
</qds-title>
```

The `level` property sets the level to which the title belongs. The `section`
level is used by default.

```jsx live
<qds-title layer="panel" level="subsection">
  This is a panel subsection title
</qds-title>
```

:::important

See the table of [allowed layer/level combinations][] to see how these
properties can be combined.

:::

### Alignment

The `alignment` property sets the horizontal alignment of the title text. By
default, the title component is left-aligned.

```jsx live
<qds-title alignment="center" kicker="kicker">
  This is a center-aligned title
</qds-title>
```

### Icon

Use the `icon-name` property to display an icon next to the title. Quartz will
look into the `default` icon library unless you specify another library using
the `icon-library` property.

In Figma, enable the `🅵 icon` toggle to see the `icon-name` property. See the
[Usage > Icons][] instructions for more details.

```jsx live
<qds-title icon-name="alarm-clock">Scheduled tasks</qds-title>
```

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
  
<Example chipText='Smartphone • 320–767px' chipIcon='mobile-phone' contentClassName="qds-platform-mobile" theme="light">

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

[feedback-pattern]: #/build/design-patterns/feedback/
[layer]: /learn/design-essentials/content-hierarchy/#vertical-hierarchy/
[level]: /learn/design-essentials/content-hierarchy/#nested-hierarchy/
[allowed layer/level combinations]:
  /learn/design-essentials/content-hierarchy/#allowed-layerlevel-combinations
[Usage > Icons]: /build/usage/icons/#icon-properties-in-components/
