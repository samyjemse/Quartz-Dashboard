# qds-menu-item



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| checked | boolean \| undefined | | Whether or not the menu item is checked. |
| disabled | boolean \| undefined | false | Prevents the menu item from being interacted with: it cannot be clicked<br>or focused. |
| icon-library | string | 'default' | The name of a registered icon library. |
| icon-name | string \| undefined | | The name of the icon to render.<br><br>Available names depend on the icon library being used. |
| shortcut | string \| undefined | | The shortcut of the action. |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The menu item's size. |
| text | string | | The menu item's text |
| type | "checkbox" \| undefined | | Whether or not the menu item should be selectable. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the menu item loses focus. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the menu item gains focus. |
| qdsSelect | void | Emitted when the menu item is checked. |

## Slots

This component has no slots.