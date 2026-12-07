# qds-apps-ind-tab



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| badge | boolean \| number \| string \| undefined | | Displays an indicator if `true` or the empty string. Otherwise, displays a<br>counter badge if a number or string representing a number is used. |
| badge-counter-importance | "destructive" \| "emphasized" \| "standard" \| "subdued" \| "subdued-destructive" \| undefined | 'standard' | The tab's counter importance. |
| badge-description | string \| undefined | | The indicator or counter badge's accessible text that will be used by<br>screen readers. |
| badge-indicator-status | "error" \| "info" \| "neutral" \| "success" \| "warning" \| undefined | 'neutral' | The indicator's status. |
| closable | boolean | true | Determines whether the tab can be closed by the user. |
| disabled | boolean \| undefined | | Prevents the tab from being interacted with: it cannot be<br>selected or focused. |
| icon-library | string | 'default' | Specifies the icon library to use for rendering icons within the tab component. |
| icon-name | string \| undefined | | The name of the icon to display in the tab.<br>This should correspond to a valid icon identifier from the icon set used in the application.<br>Defaults to an empty string, indicating no icon will be shown. |
| icon-only | boolean | false | Displays the tab in a collapsed state without its text. The text will be<br>displayed in a tooltip instead.<br><br>This property has no effect if the tab does not have an icon set. |
| importance | "emphasized" \| "standard" | 'standard' | Defines the visual importance level of the tab.<br>- `emphasized`: Makes the tab more visually prominent<br>- `standard`: Default appearance with normal visual weight |
| panel | (() => string \| Element) \| Element \| string \| undefined | | The tab panel element associated with this tab. The `panel` specified<br>can be any of the following:<br><br>- A CSS selector string<br>- A reference to an [`Element`][]<br>- A function returning a reference to an [`Element`][] or a CSS selector<br>string<br><br>[`Element`]: https://developer.mozilla.org/docs/Web/API/Element |
| selected | boolean | false | Indicates whether the tab is currently selected.<br>When set to `true`, the tab will be visually highlighted and its content will be displayed.<br>Defaults to `false`. |
| text | string | | The text to be displayed on the tab. |
| tooltip-text | string | '' | The text to display inside the tooltip when hovering over the tab.<br>If empty, no tooltip will be shown. |
| type | "contained" | 'contained' | Defines the visual style of the tab.<br>- `"contained"`: The tab appears with a filled background.<br>- `"standard"`: The tab appears with a standard (default) style. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the tab loses focus. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the tab gains focus. |
| qdsTabClose | EventTarget \| undefined | Emits when the tab is requested to be closed. |

## Slots

This component has no slots.