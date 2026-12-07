# qds-apps-ind-sidebar



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| expanded | boolean \| undefined | false | Controls whether the sidebar is expanded (labels visible) or collapsed (icons only). |
| | SidebarItem \| undefined | undefined | Header item displayed at the top of the sidebar (usually "Home").<br>If active/selectable, it affects initial selection logic. |
| | { top: SidebarItem[]; bottom: SidebarItem[]; } | { top: [], bottom: [] } | List of items to display in the top and bottom sections of the sidebar. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| itemSelected | string | Event emitted whenever the user clicks/selects a sidebar item.<br>Emits the ID of the clicked item. |

## Slots

This component has no slots.