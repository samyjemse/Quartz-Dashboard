# qds-icon-button

The `<qds-icon-button>` is an interactive element activated by a user
with a mouse, keyboard, finger, voice command, or other assistive technology.
Once activated, it performs a programmable action, such as submitting a
[form](https://developer.mozilla.org/docs/Learn/Forms)
or opening a dialog.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| badge | boolean \| number \| string \| undefined | | Displays an indicator if `true` or the empty string. Otherwise, displays a<br>counter badge if a number or string representing a number is used. |
| badge-description | string \| undefined | | The indicator or counter badge's accessible text that will be used by<br>screen readers. |
| badge-indicator-status | "error" \| "info" \| "neutral" \| "success" \| "unavailable" \| "warning" \| undefined | 'neutral' | The indicator's status. |
| disabled | boolean | false | Prevents the icon button from being interacted with: it cannot be pressed or<br>focused. |
| download | string \| undefined | | Tells the browser to download the linked file as this filename. Only used<br>when `href` is set. |
| href | string \| undefined | | When set, the underlying button will be rendered as an `<a>` with this<br>`href` instead of a `<button>`. |
| icon-library | string | 'default' | The name of a registered icon library. |
| icon-name | string | | The name of the icon to render.<br><br>Available names depend on the icon library being used. |
| importance | "destructive" \| "emphasized" \| "standard" \| "subdued" \| "subdued-destructive" \| undefined | 'standard' | The icon button's importance. |
| rel | string \| undefined | 'noopener' | When href is define and the button act as a link (`<a>`), the `rel` will be added to the element. |
| size | "hero" \| "large" \| "small" \| "standard" \| undefined | 'standard' | The icon button's size. |
| target | "_blank" \| "_parent" \| "_self" \| "_top" \| string & Record<never, never> \| undefined | | Where to display the linked URL, as the name for a browsing context (a<br>tab, window, or<br>[`<iframe>`](https://developer.mozilla.org/docs/Web/HTML/Element/iframe).<br>The following keywords have special meanings for where to load the URL:<br><br>- `_blank`: usually a new tab, but users can configure browsers to open a new<br>  window instead.<br>- `_parent`: the parent browsing context of the current one. If no parent,<br>  behaves as `_self`.<br>- `_self`: the current browsing context.<br>- `_top`: the topmost browsing context (the "highest" context that's an<br>  ancestor of the current one). If no ancestors, behaves as `_self`. |
| text | string \| undefined | | The icon button's accessible name. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the icon button loses focus. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the icon button gains focus. |

## Slots

This component has no slots.