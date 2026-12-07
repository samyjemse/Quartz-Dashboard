# qds-tabbar

`<qds-tabbar>` is the component that facilitates navigation between the groups
of related content within the page.
It allows users to switch between groups by clicking on Tabs without going to another page.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| alignment | "center" \| "start" \| undefined | 'start' | The alignment of tabs. Only applicable for horizontal orientation. |
| importance | "standard" \| "subdued" \| undefined | | The importance of the tabbar. This controls the visual emphasis of the tabs within the tabbar. |
| layer | "accessory" \| "main" \| "panel" \| "popup" \| undefined | 'main' | The tabbar's layer. |
| level | "root" \| "section" \| "subsection" \| undefined | 'root' | The tabbar's level. |
| orientation | "horizontal" \| "vertical" \| undefined | 'horizontal' | The tabbar's orientation. |
| placement | "bottom" \| "end" \| "start" \| "top" \| undefined | 'top' | The tabbar's placement. |
| show-divider | boolean \| undefined | false | Displays a divider line. |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The tabbar's size. This controls the size of the tabs within the tabbar. |
| tablist-description | string \| undefined | | the tablist Description |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsTabHide | HTMLElement | Emitted when the user selects the tab. |
| qdsTabShow | HTMLElement | Emitted when the user selects the tab. |

## Slots

This component has no slots.