# qds-web-anchor

<qds-web-anchor> is an interactive element within the <qds-web-anchorbar> component that represents an individual heading or link corresponding to a specific content section on the page.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| disabled | boolean \| undefined | false | Prevents the anchor from being interacted with: it cannot be<br>selected or focused. |
| indicator-position | "block-end" \| "inline-end" \| "inline-start" \| undefined | "block-end" | The anchor's indicator position. |
| reference-id | string \| undefined | | The ID of the section this anchor references.<br>Clicking on the anchor will navigate to the specified section. |
| selected | boolean | false | Whether or not the anchor is selected. |
| size | "large" \| "small" \| "standard" | "standard" | The anchor's size. |
| text | string | | Primary text to display. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the anchor loses focus. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the anchor gains focus. |

## Slots

This component has no slots.