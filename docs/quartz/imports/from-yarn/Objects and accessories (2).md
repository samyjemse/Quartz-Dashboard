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
import { Example } from '@site/src/DoDont'
import stencilDocs from '@quartzds/core/docs.json'
import StencilApiTable from '@site/src/StencilApiTable'

## `qds-tabbar`

Use the `qds-tabbar` component to group related tabs into a single navigation
pattern. Make sure to use the current `placement` and `size` properties for new
work, instead of the deprecated `orientation`, `layer`, and `level` properties.

:::important

**Allowed child components:** `qds-tabbar` accepts [`qds-tab`](#qds-tab) for
text-based tabs, or [`qds-icon-tab`](#qds-icon-tab) for icon-driven tabs. These
are the only supported slotted children. They must be direct descendants of the
tab bar.

:::

<StencilApiTable
  componentTag="qds-tabbar"
  category="props"
  data={stencilDocs}
/>

### Placement

The `placement` property controls where the tab indicator appears, and whether
the tab bar is rendered horizontally or vertically.

```tsx live
<div class="qds-controls qds-unrelated">
  <qds-tabbar placement="top">
    <qds-tab text="Overview" panel="#placement-top-overview" selected></qds-tab>
    <qds-tab text="Details" panel="#placement-top-details"></qds-tab>
  </qds-tabbar>

  <div
    style={{
      width: '100%',
      borderTop: '1px solid currentColor',
    }}
  ></div>

  <qds-tabbar placement="bottom">
    <qds-tab
      text="Overview"
      panel="#placement-bottom-overview"
      selected
    ></qds-tab>
    <qds-tab text="Details" panel="#placement-bottom-details"></qds-tab>
  </qds-tabbar>

  <div
    style={{
      width: '100%',
      borderTop: '1px solid currentColor',
    }}
  ></div>

  <div class="qds-controls qds-related flex-row">
    <qds-tabbar placement="start" class="flex-1">
      <qds-tab
        text="Profile"
        panel="#placement-start-profile"
        selected
      ></qds-tab>
      <qds-tab text="Access" panel="#placement-start-access"></qds-tab>
    </qds-tabbar>

    <div
      style={{
        alignSelf: 'stretch',
        borderInlineStart: '1px solid currentColor',
      }}
    ></div>

    <qds-tabbar placement="end" class="flex-1">
      <qds-tab text="History" panel="#placement-end-history" selected></qds-tab>
      <qds-tab text="Audit" panel="#placement-end-audit"></qds-tab>
    </qds-tabbar>
  </div>
</div>
```

### Size

The tab bar follows the [control size][size-principle] to ensure appropriate
scaling across different contexts. Use the `size` property to adjust the overall
dimensions of the tab bar and its child tabs. The available size options are
`small`, `standard` (default), and `large`. Choose the size that best fits the
hierarchy and density of your interface.

```tsx live
<div class="qds-controls qds-unrelated">
  <qds-tabbar size="small">
    <qds-tab text="Primary" panel="#size-small-panel" selected></qds-tab>
    <qds-tab text="Secondary" panel="#size-small-secondary"></qds-tab>
  </qds-tabbar>

  <qds-tabbar>
    <qds-tab text="Primary" panel="#size-standard-panel" selected></qds-tab>
    <qds-tab text="Secondary" panel="#size-standard-secondary"></qds-tab>
  </qds-tabbar>

  <qds-tabbar size="large">
    <qds-tab text="Primary" panel="#size-large-panel" selected></qds-tab>
    <qds-tab text="Secondary" panel="#size-large-secondary"></qds-tab>
  </qds-tabbar>
</div>
```

### Importance

The tab bar follows the transversal [importance][] principles. The `importance`
property adjusts the visual emphasis of the entire tab bar. Use the default
`standard` importance for most cases, and `subdued` when the tab bar is a less
prominent part of the interface; or when it appears alongside a more emphasized
tab bar.

```tsx live
<div class="qds-controls qds-unrelated">
  <qds-tabbar>
    <qds-tab
      text="Primary"
      panel="#importance-standard-primary"
      selected
    ></qds-tab>
    <qds-tab text="Secondary" panel="#importance-standard-secondary"></qds-tab>
  </qds-tabbar>

  <qds-tabbar importance="subdued">
    <qds-tab
      text="Filters"
      panel="#importance-subdued-filters"
      selected
    ></qds-tab>
    <qds-tab text="Archived" panel="#importance-subdued-archived"></qds-tab>
  </qds-tabbar>
</div>
```

### Alignment

The `alignment` property controls how tabs are aligned in a horizontal tab bar.
Use centered alignment when the tabs should read as a shared, balanced choice.

```tsx live
<div class="qds-controls qds-unrelated">
  <qds-tabbar>
    <qds-tab
      text="Left aligned"
      panel="#alignment-left-panel"
      selected
    ></qds-tab>
    <qds-tab text="Details" panel="#alignment-left-details"></qds-tab>
    <qds-tab text="History" panel="#alignment-left-history"></qds-tab>
  </qds-tabbar>

  <qds-tabbar alignment="center">
    <qds-tab text="Centered" panel="#alignment-center-panel" selected></qds-tab>
    <qds-tab text="Details" panel="#alignment-center-details"></qds-tab>
    <qds-tab text="History" panel="#alignment-center-history"></qds-tab>
  </qds-tabbar>
</div>
```

### Show divider

The `show-divider` property adds a divider line to separate the tab bar from
nearby content or adjacent sections.

```tsx live
<div class="qds-controls qds-unrelated">
  <qds-tabbar>
    <qds-tab
      text="Without divider"
      panel="#divider-off-panel"
      selected
    ></qds-tab>
    <qds-tab text="Activity" panel="#divider-off-activity"></qds-tab>
  </qds-tabbar>

  <qds-tabbar show-divider>
    <qds-tab text="With divider" panel="#divider-on-panel" selected></qds-tab>
    <qds-tab text="Activity" panel="#divider-on-activity"></qds-tab>
  </qds-tabbar>
</div>
```

### Tablist description

Use the `tablist-description` property to provide additional context for
assistive technologies when the purpose of the tab list is not already obvious
from surrounding content.

```tsx live
<qds-tabbar tablist-description="Product configuration sections">
  <qds-tab text="General" panel="#description-general" selected></qds-tab>
  <qds-tab text="Networking" panel="#description-networking"></qds-tab>
  <qds-tab text="Security" panel="#description-security"></qds-tab>
</qds-tabbar>
```

## `qds-tab`

Use the `qds-tab` component for text-based tabs, and for tabs that combine text
with supporting metadata such as badges, subtitles, tags, or action icons.

<StencilApiTable componentTag="qds-tab" category="props" data={stencilDocs} />

### Text

The `text` property defines the main tab label.

```tsx live
<qds-tabbar>
  <qds-tab text="Overview" panel="#tab-overview" selected></qds-tab>
  <qds-tab text="Specifications" panel="#tab-specifications"></qds-tab>
</qds-tabbar>
```

### Panel

The `panel` property connects the tab to the content panel it controls.

```tsx live
<qds-tabbar>
  <qds-tab text="Profile" panel="#profile-panel" selected></qds-tab>
  <qds-tab text="Security" panel="#security-panel"></qds-tab>
</qds-tabbar>
```

### Selected

Use the `selected` property to mark the active tab.

```tsx live
<qds-tabbar>
  <qds-tab text="Current" panel="#current-panel" selected></qds-tab>
  <qds-tab text="Archived" panel="#archived-panel"></qds-tab>
</qds-tabbar>
```

### Disabled

Use the `disabled` property when a tab should be visible but unavailable.

```tsx live
<qds-tabbar>
  <qds-tab text="General" panel="#general-panel" selected></qds-tab>
  <qds-tab text="Permissions" panel="#permissions-panel" disabled></qds-tab>
</qds-tabbar>
```

### Href

Use the `href` property when the tab should render as a link.

```tsx live
<qds-tabbar>
  <qds-tab
    text="Overview"
    href="https://example.com"
    panel="#overview-panel"
  ></qds-tab>
  <qds-tab text="Details" panel="#details-panel" selected></qds-tab>
</qds-tabbar>
```

### Action

Use the `action` property to add an action icon to the tab.

```tsx live
<qds-tabbar>
  <qds-tab
    text="Expandable"
    panel="#expandable-panel"
    action="expandable"
    selected
  ></qds-tab>
  <qds-tab text="Closable" panel="#closable-panel" action="closable"></qds-tab>
</qds-tabbar>
```

### Size

The `size` property adjusts the tab dimensions. Use the size from the parent tab
bar, or set it directly on the tab.

### Importance

Use the `importance` property to change the visual emphasis of a tab. Use the
importance from the parent tab bar, or set it directly on the tab.

### Indicator position

Use the `indicator-position` property to control where the selection indicator
appears.

```tsx live
<qds-tabbar placement="start">
  <qds-tab
    text="Summary"
    panel="#summary-panel"
    indicator-position="inline-start"
    selected
  ></qds-tab>
  <qds-tab
    text="History"
    panel="#history-panel"
    indicator-position="inline-start"
  ></qds-tab>
</qds-tabbar>
```

### Subtitle

Use the `subtitle` property when tabs need a secondary line of text.

```tsx live
<qds-tabbar>
  <qds-tab
    text="Operations"
    subtitle="Plant 2"
    panel="#operations-panel"
    selected
  ></qds-tab>
  <qds-tab
    text="Maintenance"
    subtitle="3 open tasks"
    panel="#maintenance-panel"
  ></qds-tab>
</qds-tabbar>
```

### Icon name

Use the `icon-name` property to add an icon to the tab.

```tsx live
<qds-tabbar>
  <qds-tab
    text="Profile"
    icon-name="person"
    panel="#profile-panel"
    selected
  ></qds-tab>
  <qds-tab
    text="Settings"
    icon-name="gearwheel"
    panel="#settings-panel"
  ></qds-tab>
</qds-tabbar>
```

### Icon library

Use the `icon-library` property when the icon comes from a non-default library.

```tsx live
<qds-tabbar>
  <qds-tab
    text="Status"
    icon-name="alarm-clock"
    icon-library="default"
    panel="#status-panel"
    selected
  ></qds-tab>
  <qds-tab
    text="Alerts"
    icon-name="bell"
    icon-library="default"
    panel="#alerts-panel"
  ></qds-tab>
</qds-tabbar>
```

### Icon only

Use the `icon-only` property to show an icon without a visible text label.

```tsx live
<qds-tabbar>
  <qds-tab
    text="List view"
    icon-name="list-bullets"
    icon-only
    panel="#list-view-panel"
    selected
  ></qds-tab>
  <qds-tab
    text="Dashboard view"
    icon-name="squares-checked"
    icon-only
    panel="#dashboard-view-panel"
  ></qds-tab>
</qds-tabbar>
```

### Badge properties

Use badge-related properties to add counts or status indicators to tabs. Use
`badge` for either a counter (for example `"12"`) or a dot indicator (boolean
attribute), `badge-counter-importance` to tune counter emphasis,
`badge-description` to provide accessible text, and `badge-indicator-status`
when the badge represents semantic status.

#### Counter and indicator badges

```tsx live
<qds-tabbar>
  <qds-tab
    text="Messages"
    panel="#messages-panel"
    badge="12"
    selected
  ></qds-tab>
  <qds-tab text="System" panel="#system-panel" badge></qds-tab>
</qds-tabbar>
```

#### Counter importance and description

```tsx live
<qds-tabbar>
  <qds-tab
    text="Warnings"
    panel="#warnings-panel"
    badge="8"
    badge-counter-importance="destructive"
    badge-description="8 warnings requiring attention"
    selected
  ></qds-tab>
  <qds-tab
    text="Updates"
    panel="#updates-panel"
    badge="3"
    badge-counter-importance="subdued"
    badge-description="3 product updates"
  ></qds-tab>
</qds-tabbar>
```

#### Indicator status

```tsx live
<qds-tabbar>
  <qds-tab
    text="Status"
    panel="#status-overview-panel"
    badge
    badge-indicator-status="success"
    selected
  ></qds-tab>
  <qds-tab
    text="Incidents"
    panel="#incidents-panel"
    badge
    badge-indicator-status="warning"
  ></qds-tab>
</qds-tabbar>
```

### Tag properties

Use tag-related properties to add contextual labels to tabs. The `tag-text`
property enables the tag, while `tag-status`, `tag-importance`, and `tag-size`
control its visual style. For icon-based tags, use `tag-icon-name`, optionally
set `tag-icon-library`, and provide an accessible `tag-icon-description` when
the icon conveys important meaning.

#### Basic tags

```tsx live
<qds-tabbar>
  <qds-tab
    text="Orders"
    panel="#orders-panel"
    tag-text="Beta"
    selected
  ></qds-tab>
  <qds-tab
    text="Security"
    panel="#security-panel"
    tag-text="Risk"
    tag-status="warning"
  ></qds-tab>
</qds-tabbar>
```

#### Tag importance and size

```tsx live
<qds-tabbar>
  <qds-tab
    text="Standard"
    panel="#quality-panel"
    tag-text="Standard"
    tag-importance="standard"
    tag-icon-name="rocket"
  ></qds-tab>
  <qds-tab
    text="Subdued"
    panel="#planning-panel"
    tag-text="Subdued"
    tag-size="small"
    tag-importance="subdued"
    tag-icon-name="rocket"
  ></qds-tab>
  <qds-tab
    text="Emphasized"
    panel="#release-panel"
    tag-text="Emphasized"
    tag-importance="emphasized"
    tag-icon-name="rocket"
  ></qds-tab>
</qds-tabbar>
```

#### Tag with icon

```tsx live
<qds-tabbar>
  <qds-tab
    text="Release"
    panel="#release-panel"
    tag-text="Ready"
    tag-icon-name="rocket"
    tag-icon-library="default"
    tag-icon-description="Release is ready"
  ></qds-tab>
</qds-tabbar>
```

## `qds-icon-tab`

Use the `qds-icon-tab` component when icons are the primary recognition cue for
each tab.

<StencilApiTable
  componentTag="qds-icon-tab"
  category="props"
  data={stencilDocs}
/>

### Icon

Use the `iconName` property to define the icon shown in the tab.

```tsx live
<qds-tabbar>
  <qds-icon-tab
    text="Profile"
    iconName="person"
    panel="#icon-profile-panel"
    selected
  ></qds-icon-tab>
  <qds-icon-tab
    text="Search"
    iconLibrary="core"
    iconName="input-search"
    panel="#icon-search-panel"
  ></qds-icon-tab>
</qds-tabbar>
```

### Text

Use the `text` property to label the icon tab.

```tsx live
<qds-tabbar>
  <qds-icon-tab
    text="Files"
    iconName="page"
    panel="#files-panel"
    selected
  ></qds-icon-tab>
  <qds-icon-tab
    text="Favorites"
    iconName="star-off"
    iconLibrary="core"
    panel="#favorites-panel"
  ></qds-icon-tab>
</qds-tabbar>
```

### Panel

Use the `panel` property to bind the icon tab to its content.

```tsx live
<qds-tabbar>
  <qds-icon-tab
    text="Overview"
    iconName="page"
    panel="#map-panel"
    selected
  ></qds-icon-tab>
  <qds-icon-tab
    text="List"
    iconName="list-bullets"
    panel="#list-panel"
  ></qds-icon-tab>
</qds-tabbar>
```

### Selected

Use the `selected` property to indicate which icon tab is active.

```tsx live
<qds-tabbar>
  <qds-icon-tab
    text="Grid"
    iconName="squares-checked"
    panel="#grid-panel"
    selected
  ></qds-icon-tab>
  <qds-icon-tab
    text="Table"
    iconName="table"
    panel="#table-panel"
  ></qds-icon-tab>
</qds-tabbar>
```

### Disabled

Use the `disabled` property to show an unavailable icon tab.

```tsx live
<qds-tabbar>
  <qds-icon-tab
    text="Preview"
    iconName="person"
    panel="#preview-panel"
    selected
  ></qds-icon-tab>
  <qds-icon-tab
    text="Upload"
    iconName="arrow-down-tray"
    panel="#upload-panel"
    disabled
  ></qds-icon-tab>
</qds-tabbar>
```

### Badge properties

Use badge-related properties to add counts or status indicators on icon tabs.
Use `badge` for a counter (for example `"7"`) or a dot indicator,
`badge-counter-importance` to tune counter emphasis, `badge-description` to
provide accessible text, and `badge-indicator-status` when the badge conveys a
semantic status.

#### Counter and indicator badges

```tsx live
<qds-tabbar>
  <qds-icon-tab
    text="Inbox"
    iconName="envelope"
    panel="#inbox-panel"
    badge="7"
    selected
  ></qds-icon-tab>
  <qds-icon-tab
    text="Alerts"
    iconName="bell"
    panel="#alerts-icon-panel"
    badge
  ></qds-icon-tab>
</qds-tabbar>
```

#### Counter importance and description

```tsx live
<qds-tabbar>
  <qds-icon-tab
    text="Tasks"
    iconName="page"
    panel="#tasks-panel"
    badge="5"
    badge-counter-importance="emphasized"
    badge-description="5 open tasks"
    selected
  ></qds-icon-tab>
  <qds-icon-tab
    text="Issues"
    iconName="gear"
    panel="#issues-panel"
    badge="2"
    badge-counter-importance="subdued"
    badge-description="2 known issues"
  ></qds-icon-tab>
</qds-tabbar>
```

#### Indicator status

```tsx live
<qds-tabbar>
  <qds-icon-tab
    text="System"
    iconName="gear"
    panel="#system-panel"
    badge
    badge-indicator-status="success"
    selected
  ></qds-icon-tab>
  <qds-icon-tab
    text="Network"
    iconName="globe-lines"
    panel="#network-panel"
    badge
    badge-indicator-status="error"
  ></qds-icon-tab>
</qds-tabbar>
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

The state property is intended to simulate the HTML interactions of interactive
components.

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

[importance]: /learn/design-essentials/importance/
[size-principle]: /learn/design-essentials/controls#size/
