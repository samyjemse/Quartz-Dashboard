# qds-apps-ind-tree-group-node



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| icon-name | string \| undefined | | The tree leaf node's icon. |
| indentation | number | 1 | Defines the group indentation to add paddings to the list item (used with multiple list groups). |
| indicator-status | "error" \| "info" \| "success" \| "warning" \| null \| undefined | | The badge indicator status to indicator error, warning, success or info. |
| is-expanded | boolean | false | Indicates whether the tree group node is expanded or collapsed.<br>This property is mutable, allowing its value to be updated dynamically.<br>Defaults to `false`, meaning the node is initially collapsed. |
| is-selected | boolean \| undefined | | The flag to indicate whether the leaf node is selected. |
| text | string | | The tree leaf node's name. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsCollapse | any | Event emitted when a tree group node is collapsed. |
| qdsHover | any | Event emitted when a hover action occurs on the element. |

## Slots

This component has no slots.