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
import StencilApiTable from '@site/src/StencilApiTable'
import stencilDocs from '@quartzds/core/docs.json'

## Available component properties

<StencilApiTable
  componentTag="qds-textarea"
  category="props"
  data={stencilDocs}
/>

## Property details

### Value

The `value` property sets the written content within the text area.

```tsx live
<qds-textarea value="Write something"></qds-textarea>
```

### Disabled

The `disabled` property makes it impossible for the user to interact with the
text area via clicks or taps.

```tsx live
<qds-textarea value="Write something" disabled></qds-textarea>
```

### Readonly

The `readonly` property prevents the user from changing the value inside the
text area.

```tsx live
<qds-textarea value="Write something" readonly></qds-textarea>
```

### Required

When you add the `required` property, the user has to enter something into the
text area before the owning form can be submitted.

```tsx live
<qds-textarea value="Write something" required></qds-textarea>
```

### Size

The `size` property adjusts the visual prominence of the component.

Text-areas follow the transversal [Control size][size-principle] principles. Use
the `standard` size unless you're in one of the specific contexts described on
that page.

```tsx live
<div class="qds-controls qds-related">
  <qds-textarea size="small"></qds-textarea>
  <qds-textarea size="standard"></qds-textarea>
  <qds-textarea size="large"></qds-textarea>
</div>
```

### Status

The `status` property sets the text area's status.

```tsx live
<div class="qds-controls qds-related">
  <qds-textarea status="Error"></qds-textarea>
  <qds-textarea status="Warning"></qds-textarea>
  <qds-textarea status="Success"></qds-textarea>
</div>
```

### Rows

Use the `rows` attribute to change the number of text rows that get shown.

```tsx live
<qds-textarea
  rows="2"
  value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
></qds-textarea>
```

### Cols

Use the `cols` attribute to change the number of text columns that get shown.

```tsx live
<qds-textarea
  cols="2"
  value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
></qds-textarea>
```

### Placeholder

The `placeholder` property defines the text the user will see in an empty text
area, prompting them to type something.

```tsx live
<qds-textarea placeholder="Write some text here..."></qds-textarea>
```

[size-principle]: /learn/design-essentials/controls#size/
