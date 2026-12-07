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

import stencilDocs from '@quartzds/core/docs.json'
import StencilApiTable from '@site/src/StencilApiTable'

Quartz offers a set of customizable properties to tailor tooltip behavior,
positioning, and trigger events.

## Available component properties

<StencilApiTable
  componentTag="qds-tooltip"
  category="props"
  data={stencilDocs}
/>

## Property details

### Target

The `target` property defines which element opens the tooltip. In most cases,
use a CSS selector that points to a unique trigger element.

```jsx live
<div>
  <qds-button id="example-tooltip" text="Tooltip"></qds-button>
  <qds-tooltip target="#example-tooltip">
    This is a tooltip triggered by a button.
  </qds-tooltip>
</div>
```

### Placement

The `placement` property controls where the tooltip appears relative to the
target. Use values such as `top`, `right`, `bottom-start`, etc.

```jsx live
<div class="qds-controls qds-related grid">
  <div class="qds-controls qds-related flex-row justify-center gap-2">
    <qds-button id="tooltip-top-start" text="TS"></qds-button>
    <qds-button id="tooltip-top" text="T"></qds-button>
    <qds-button id="tooltip-top-end" text="TE"></qds-button>
  </div>

  <div class="qds-controls qds-related flex-row justify-between">
    <qds-button id="tooltip-right-start" text="RS"></qds-button>
    <qds-button id="tooltip-left-start" text="LS"></qds-button>
  </div>

  <div class="qds-controls qds-related flex-row justify-between">
    <qds-button id="tooltip-right" text="R"></qds-button>
    <qds-button id="tooltip-left" text="L"></qds-button>
  </div>

  <div class="qds-controls qds-related flex-row justify-between">
    <qds-button id="tooltip-right-end" text="RE"></qds-button>
    <qds-button id="tooltip-left-end" text="LE"></qds-button>
  </div>

  <div class="qds-controls qds-related flex-row justify-center gap-2">
    <qds-button id="tooltip-bottom-start" text="BS"></qds-button>
    <qds-button id="tooltip-bottom" text="B"></qds-button>
    <qds-button id="tooltip-bottom-end" text="BE"></qds-button>
  </div>

  <qds-tooltip
    target="#tooltip-top-start"
    placement="top-start"
    strategy="fixed"
  >
    A tooltip with top-start placement
  </qds-tooltip>
  <qds-tooltip target="#tooltip-top" placement="top" strategy="fixed">
    A tooltip with top placement
  </qds-tooltip>
  <qds-tooltip target="#tooltip-top-end" placement="top-end" strategy="fixed">
    A tooltip with top-end placement
  </qds-tooltip>
  <qds-tooltip
    target="#tooltip-bottom-start"
    placement="bottom-start"
    strategy="fixed"
  >
    A tooltip with bottom-start placement
  </qds-tooltip>
  <qds-tooltip target="#tooltip-bottom" placement="bottom" strategy="fixed">
    A tooltip with bottom placement
  </qds-tooltip>
  <qds-tooltip
    target="#tooltip-bottom-end"
    placement="bottom-end"
    strategy="fixed"
  >
    A tooltip with bottom-end placement
  </qds-tooltip>
  <qds-tooltip
    target="#tooltip-right-start"
    placement="right-start"
    class="w-[100px]"
  >
    A tooltip with right-start placement
  </qds-tooltip>
  <qds-tooltip
    target="#tooltip-left-start"
    placement="left-start"
    class="w-[100px]"
  >
    A tooltip with left-start placement
  </qds-tooltip>
  <qds-tooltip target="#tooltip-right" placement="right" class="w-[100px]">
    A tooltip with right placement
  </qds-tooltip>
  <qds-tooltip target="#tooltip-left" placement="left" class="w-[100px]">
    A tooltip with left placement
  </qds-tooltip>
  <qds-tooltip
    target="#tooltip-right-end"
    placement="right-end"
    class="w-[100px]"
  >
    A tooltip with right-end placement
  </qds-tooltip>
  <qds-tooltip
    target="#tooltip-left-end"
    placement="left-end"
    class="w-[100px]"
  >
    A tooltip with left-end placement
  </qds-tooltip>
</div>
```

### Trigger

The `trigger` property defines which events show the tooltip. You can combine
multiple events using a space-separated string.

```jsx live
<div class="qds-controls qds-related flex-row justify-center gap-2">
  <qds-button id="tooltip-trigger-focus" text="Focus me"></qds-button>
  <qds-tooltip target="#tooltip-trigger-focus" trigger="focus">
    Opens on keyboard focus.
  </qds-tooltip>

  <qds-button id="tooltip-trigger-focusin" text="Focus me"></qds-button>
  <qds-tooltip target="#tooltip-trigger-focusin" trigger="focusin">
    Opens on keyboard focus.
  </qds-tooltip>

  <qds-button id="tooltip-trigger-click" text="Click me"></qds-button>
  <qds-tooltip target="#tooltip-trigger-click" trigger="click">
    Opens on click.
  </qds-tooltip>

  <qds-button id="tooltip-trigger-pointer" text="Hover me"></qds-button>
  <qds-tooltip target="#tooltip-trigger-pointer" trigger="pointerenter">
    Opens on pointerenter.
  </qds-tooltip>
</div>
```

#### Focus vs focusin

The `focus` event does not bubble, so a tooltip using `trigger="focus"` on a
parent container will **not** open when a child element inside it receives
focus. The `focusin` event bubbles, so a tooltip using `trigger="focusin"` on
the same parent **will** open when any child receives focus. Tab into the child
buttons below to see the difference.

```jsx live
<div class="qds-controls qds-related flex-row gap-8">
  <div>
    <p>
      <strong>trigger="focus"</strong> (does not bubble)
    </p>
    <div
      id="trigger-focus-parent"
      class="qds-controls qds-related flex-row"
      style={{ padding: '8px', border: '1px dashed gray' }}
    >
      <qds-button text="Child A"></qds-button>
      <qds-button text="Child B"></qds-button>
    </div>
    <qds-tooltip
      target="#trigger-focus-parent"
      trigger="focus"
      placement="bottom"
    >
      This tooltip targets the parent div. Because focus does not bubble,
      focusing a child button will NOT open this tooltip.
    </qds-tooltip>
  </div>

  <div>
    <p>
      <strong>trigger="focusin"</strong> (bubbles)
    </p>
    <div
      id="trigger-focusin-parent"
      class="qds-controls qds-related flex-row"
      style={{ padding: '8px', border: '1px dashed gray' }}
    >
      <qds-button text="Child A"></qds-button>
      <qds-button text="Child B"></qds-button>
    </div>
    <qds-tooltip
      target="#trigger-focusin-parent"
      trigger="focusin"
      placement="bottom"
    >
      This tooltip targets the parent div. Because focusin bubbles, focusing any
      child button WILL open this tooltip.
    </qds-tooltip>
  </div>
</div>
```

### Disabled

Use `disabled` to temporarily prevent the tooltip from opening through user
interaction.

```jsx live
<div>
  <qds-button id="tooltip-disabled" text="Disabled tooltip"></qds-button>
  <qds-tooltip target="#tooltip-disabled" disabled>
    This tooltip will not open from hover or focus.
  </qds-tooltip>
</div>
```

### Strategy

The `strategy` property defines the CSS positioning strategy used by the
floating element. Use `fixed` when the tooltip must stay stable across nested
scroll containers.

```jsx live
<div class="qds-controls qds-related flex-row justify-center gap-2">
  <qds-button id="tooltip-strategy-fixed" text="Open tooltip"></qds-button>
  <qds-tooltip
    target="#tooltip-strategy-fixed"
    placement="top"
    strategy="fixed"
  >
    Uses fixed positioning.
  </qds-tooltip>

  <qds-button id="tooltip-strategy-absolute" text="Open tooltip"></qds-button>
  <qds-tooltip
    target="#tooltip-strategy-absolute"
    placement="top"
    strategy="absolute"
  >
    Uses absolute positioning.
  </qds-tooltip>
</div>
```
