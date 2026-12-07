# qds-avatar

The avatar component is a visual representation of a user or entity, typically through a profile picture, icon, or initials.
It is used to provide a consistent way to identify users across different parts of an interface,
such as messages, comments, or user profiles.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| avatar-alt | string \| undefined | | The alt text for the avatar's image. |
| avatar-src | string \| undefined | | The URL of the avatar image to display. |
| badge | boolean \| undefined | false | Displays an indicator if `true`. |
| badge-description | string \| undefined | | The indicator badge's accessible text that will be used by<br>screen readers. |
| badge-indicator-status | "error" \| "info" \| "neutral" \| "success" \| "unavailable" \| "warning" \| undefined | 'success' | The indicator's status. |
| icon-library | string \| undefined | 'default' | The name of a registered icon library. |
| icon-name | string \| undefined | | The name of the icon to render.<br><br>Available names depend on the icon library being used. |
| kicker | string \| undefined | | Text to display for the kicker. |
| label | string \| undefined | | Text to display for the label. |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The avatar's size. |
| vertical | boolean | false | Display the avatar in a vertical direction. |

## Methods

This component has no methods.

## Events

This component has no events.

## Slots

This component has no slots.