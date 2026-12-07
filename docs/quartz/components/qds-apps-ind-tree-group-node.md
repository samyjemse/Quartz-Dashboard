# qds-apps-ind-sidebar-item



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| active | boolean | false | Whether the item is currently active/selected.<br>Controls visual highlighting. |
| disabled | boolean | false | Disables the item — removes interactivity and dims styling. |
| expanded | boolean | false | Whether sidebar is expanded (labels visible).<br>Used only for controlling label visibility. |
| icon | string | | Name of the icon to render (from QDS icon library). |
| icon-library | string | 'default' | Icon library name (default, core, etc.) |
| id | string | | Unique identifier for the sidebar item.<br>Passed back to parent when the item is clicked. |
| label | string \| undefined | | Primary label text displayed when sidebar is expanded. |
| sub-label | string \| undefined | | Secondary label, displayed underneath the primary label. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| itemClicked | string | Event emitted when this item is clicked.<br>Emits the item’s ID as the event detail. |

## Slots

This component has no slots.