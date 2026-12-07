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

<StencilApiTable componentTag="qds-radio" category="props" data={stencilDocs} />

## Property details

### Text

This property defines the label within the component.

```tsx live
<qds-radio text="Option 1" checked></qds-radio>
```

### Checked

Use the checked attribute to select the radio button:

```tsx live
<div class="qds-controls qds-related">
  <qds-radio name="checked-demo" checked text="Option 1"></qds-radio>
  <qds-radio name="checked-demo" text="Option 2"></qds-radio>
</div>
```

Always offer a default selection for radio button lists. By definition, radio
buttons always have exactly one option selected, and you therefore shouldn't
display them without a default selection.

Use radio buttons only to change settings, not as action buttons that make
something happen. Also, the changed settings should not take effect until the
user clicks the confirmation button.

See
[this NNGroup article](https://www.nngroup.com/articles/radio-buttons-vs-checkboxes/#default-selection)
for more guidance on default selection.

### Size

Radio buttons follow the transversal control size principles. Use the standard
size unless you're in one of the specific contexts described on that page.

```tsx live
<div class="qds-controls qds-related">
  <div class="qds-controls qds-related flex flex-row">
    <qds-label inline text="Standard size:"></qds-label>
    <qds-radio inline checked text="I am selected"></qds-radio>
  </div>
  <div class="qds-controls-large qds-related flex flex-row">
    <qds-label inline size="large" text="Large size:"></qds-label>
    <qds-radio inline checked size="large" text="I am selected"></qds-radio>
  </div>
  <div class="qds-controls-small qds-related flex flex-row">
    <qds-label inline size="small" text="Small size:"></qds-label>
    <qds-radio inline checked size="small" text="I am selected"></qds-radio>
  </div>
</div>
```

### Disabled

Use this property to disable an option.

```tsx live
<qds-radio text="Option 2" disabled></qds-radio>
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
