# qds-list-item



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| avatar-src | string \| undefined | | The URL of the avatar image to display. |
| badge | number \| string \| undefined | | Displays a counter badge if a number or string representing a number is used. |
| badge-description | string \| undefined | | The counter badge's accessible text that will be used by<br>screen readers. |
| destination | "navigation" \| undefined | | The destination action that the list item denotes through its rightmost icon. |
| disabled | boolean | false | Prevents the list item from being interacted with: it cannot be selected<br>or focused. |
| icon-library | string | 'default' | The name of a registered icon library. |
| icon-name | string \| undefined | | The name of the icon to render.<br><br>Available names depend on the icon library being used. |
| image-src | string \| undefined | | The URL of the picture to display.<br><br>This is used to display a picture in the list item.<br>It is not used for the avatar image. |
| indeterminate | boolean \| undefined | | Sets the list item to an indeterminate state, only when `list-action="indeterminate"`.<br>This is usually applied to items that represent a "select all/none" behavior when associated<br>items have a mix of selected and unselected states. |
| kicker | string \| undefined | | Text to display for the kicker. |
| list-action | "multiselect" \| "none" \| "radio" \| "select" | 'select' | The type of list-level action that the list item supports |
| selected | boolean \| undefined | | Whether or not the list item is selected. |
| show-divider | boolean | false | Control how to display the bottom divider line.<br><br>By default, the divider is not visible. |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The list items's size. |
| subtitle | string \| undefined | | Text to display below the primary text. |
| text | string | | The primary text of the list item. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the list item loses focus. |
| qdsChange | void | Emitted when a change to the checkbox's state is committed by the user. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the list item gains focus. |

## Slots

This component has no slots.