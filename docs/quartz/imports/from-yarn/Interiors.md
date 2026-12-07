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

<StencilApiTable
  componentTag="qds-switch"
  category="props"
  data={stencilDocs}
/>

## Property details

### Checked

The `checked` attribute defines the initial checked state of the switch. Use
this property to control whether the switch appears checked or unchecked by
default.

```tsx live
<qds-switch checked></qds-switch>
```

### Disabled

The `disabled` property prevents users from interacting with the switch. Use
this when a switch is not applicable, or when a required condition has not been
met.

```tsx live
<qds-switch disabled></qds-switch>
```

### Inline

The `inline` property adjusts the switch's layout for use within inline or
flowing content. This ensures proper vertical alignment when the switch appears
alongside text or other inline elements.

```tsx live
<div class="qds-controls qds-related flex-row justify-between">
  <qds-switch inline for="label-for-switch"></qds-switch>
  <label id="label-for-switch">On/off</label>
  <div class="qds-controls qds-related flex-row">
    <qds-button importance="emphasized" text="Save"></qds-button>
    <qds-button text="Don't save"></qds-button>
  </div>
</div>
```

### NoIndicator

The `noIndicator` property hides the status indicator. By default, the indicator
is displayed.

```tsx live
<div class="qds-controls qds-related">
  <qds-switch></qds-switch>
  <qds-switch noIndicator></qds-switch>
</div>
```

### Size

Switches follow the transversal [Control size][size-principle] principles. The
switch component adapts to different sizes to match the scale and context of
your layout. Use the default size unless your design requires a specific
context.

```tsx live
<div class="qds-controls qds-related">
  <qds-switch size="small"></qds-switch>
  <qds-switch></qds-switch>
  <qds-switch size="large"></qds-switch>
</div>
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

[size-principle]: /learn/design-essentials/controls#size/
