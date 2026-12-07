# qds-icon-tab

<qds-icon-tab> is a navigational element that is used in different horizontal or vertical navigation bars
(Main Navigation, secondary navigation, Tab bar, etc.)
as trigger points for opening a menu list or switching content in Tab bar.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| badge | boolean \| number \| string \| undefined | | Displays an indicator if `true` or the empty string. Otherwise, displays a<br>counter badge if a number or string representing a number is used. |
| badge-counter-importance | "destructive" \| "emphasized" \| "standard" \| "subdued" \| "subdued-destructive" \| undefined | 'standard' | The tab's counter importance. |
| badge-description | string \| undefined | | The indicator or counter badge's accessible text that will be used by<br>screen readers. |
| badge-indicator-status | "error" \| "info" \| "neutral" \| "success" \| "unavailable" \| "warning" \| undefined | 'neutral' | The indicator's status. |
| disabled | boolean \| undefined | | Prevents the tab from being interacted with: it cannot be<br>selected or focused. |
| href | string \| undefined | | When set, the underlying tab will be rendered as an `<a>` with this<br>`href` instead of a `<button>`.<br><br>This property has no effect if the tab has an `action`. |
| icon-library | string | 'default' | The name of a registered icon library. |
| icon-name | string | | The name of the icon to render.<br><br>Available names depend on the icon library being used. |
| importance | "standard" \| "subdued" \| undefined | 'standard' | The tab's importance. |
| indicator-position | "block-end" \| "block-start" \| "inline-end" \| "inline-start" \| undefined | 'block-end' | The tab's indicator position. |
| panel | (() => string \| Element) \| Element \| string | | The tab panel element associated with this tab. The `panel` specified<br>can be any of the following:<br><br>- A CSS selector string<br>- A reference to an [`Element`][]<br>- A function returning a reference to an [`Element`][] or a CSS selector<br>string<br><br>[`Element`]: https://developer.mozilla.org/docs/Web/API/Element |
| selected | boolean | false | Whether or not the tab is selected. |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The tab's size. |
| text | string \| undefined | | Icon tab's accessible name. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the tab loses focus. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the tab gains focus. |

## Slots

This component has no slots.