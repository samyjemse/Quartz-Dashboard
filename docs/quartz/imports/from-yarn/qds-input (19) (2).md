# qds-action-item



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| action | string \| undefined | | The name of the action icon to render.<br><br>Available names exist on the core icon library. |
| action-description | string \| undefined | | The action icon's accessible text that will be used by<br>screen readers. |
| disabled | boolean | false | Prevents the action item from being interacted with: it cannot be clicked<br>or focused. |
| icon-library | string | 'default' | The name of a registered icon library. |
| icon-name | string \| undefined | | The name of the icon to render.<br><br>Available names depend on the icon library being used. |
| importance | "destructive" \| "emphasized" \| "standard" \| "subdued" \| undefined | 'standard' | The action item's importance. |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The action items's size. |
| text | string | | The action item's text. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the action item loses focus. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the action item gains focus. |

## Slots

This component has no slots.