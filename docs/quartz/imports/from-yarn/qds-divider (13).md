# qds-tag

The `<qds-tag>` element is a static descriptor used for items that need to
be labeled, categorized, or organized using keywords that describe them.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| badge | boolean \| undefined | false | Displays an indicator if `true`. |
| badge-description | string \| undefined | | The indicator badge's accessible text that will be used by<br>screen readers. |
| icon-description | string \| undefined | | Provides a text description of the icon for screen readers. |
| icon-library | string | 'default' | The name of a registered icon library. |
| icon-name | string \| undefined | | The name of the icon to render.<br><br>Available names depend on the icon library being used. |
| importance | "emphasized" \| "standard" \| "subdued" \| undefined | 'standard' | The tag's importance. |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The tag's size. |
| status | "error" \| "info" \| "neutral" \| "success" \| "warning" \| undefined | 'neutral' | The tag's status. |
| text | string \| undefined | | The tag's text. |

## Methods

This component has no methods.

## Events

This component has no events.

## Slots

This component has no slots.