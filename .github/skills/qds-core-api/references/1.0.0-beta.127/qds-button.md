# qds-button

The `<qds-button>` element is an interactive element activated by a user
with a mouse, keyboard, finger, voice command, or other assistive technology.
Once activated, it then performs a programmable action, such as submitting a
[form](https://developer.mozilla.org/docs/Learn/Forms)
or opening a dialog.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| action | "dropdown" \| "dropdown-close" \| "next" \| undefined | | The name of the action icon to render. |
| badge | boolean \| number \| string \| undefined | | Displays an indicator if `true` or the empty string. Otherwise, displays a<br>counter badge if a number or string representing a number is used. |
| badge-description | string \| undefined | | The indicator or counter badge's accessible text that will be used by<br>screen readers. |
| badge-indicator-status | "error" \| "info" \| "neutral" \| "success" \| "unavailable" \| "warning" \| undefined | 'neutral' | The indicator's status. |
| disabled | boolean \| undefined | | Prevents the button from being interacted with: it cannot be pressed or<br>focused. |
| download | string \| undefined | | Tells the browser to download the linked file as this filename. Only used<br>when `href` is set. |
| form | HTMLFormElement \| null \| string | null | The [`<form>`][] element to associate the button with (its form owner).<br><br>The value of this attribute must be the id of a `<form>` in the same<br>document. If this attribute is not set, the `<qds-button>` is associated<br>with its ancestor `<form>` element, if any.<br><br>This attribute lets you associate `<qds-button>` elements to `<form>`s<br>anywhere in the document, not just inside a `<form>`. It can also override<br>an ancestor `<form>` element.<br><br>[`<form>`]: https://developer.mozilla.org/docs/Web/HTML/Element/form |
| formaction | string \| undefined | | The URL that processes the information submitted by the button. Overrides<br>the [`action`](https://developer.mozilla.org/docs/Web/HTML/Element/button#attr-formaction)<br>attribute of the button's form owner. Does nothing if there is no form owner. |
| formmethod | "dialog" \| "get" \| "post" \| undefined | | If the button is a submit button (it's inside/associated with a `<form>`<br>and doesn't have `type="button"`), this attribute specifies the<br>[HTTP method][] used to submit the form, or `dialog` which won't submit<br>the form. Possible values:<br><br>- `get`: The form data are appended to the form's action URL, with a ? as<br>a separator, and the resulting URL is sent to the server. Use this method<br>when the form has no side effects, like search forms.<br>- `post`: The data from the form are included in the body of the HTTP<br>request when sent to the server. Use when the form contains information<br>that shouldn't be public, like login credentials.<br>- `dialog`: Close the dialog box in which the button finds itself, if any,<br>and do not submit the button's form owner.<br><br>If specified, this attribute overrides the `method` attribute of the<br>button's form owner.<br><br>[HTTP method]: https://developer.mozilla.org/docs/Web/HTTP/Methods |
| formnovalidate | boolean | false | If the button is a submit button, this attribute specifies that the form<br>is not to be<br>[validated](https://developer.mozilla.org/docs/Learn/Forms/Form_validation)<br>when it is submitted. If this attribute is specified, it overrides the<br>[`novalidate`](https://developer.mozilla.org/docs/Web/HTML/Element/form#attr-novalidate)<br>attribute of the button's form owner. |
| formtarget | "_blank" \| "_parent" \| "_self" \| "_top" \| string & Record<never, never> | '_self' | If the button is a submit button, this attribute is an author-defined name<br>or standardized, underscore-prefixed keyword indicating where to display<br>the response from submitting the form. This is the `name` of, or keyword<br>for, a browsing context (a tab, window, or<br>[`<iframe>`](https://developer.mozilla.org/docs/Web/HTML/Element/iframe)).<br>If this attribute is specified, it overrides the<br>[`target`](https://developer.mozilla.org/docs/Web/HTML/Element/form#attr-target)<br>attribute of the button's form owner. The following keywords have special<br>meanings:<br><br>- `_blank`: Load the response into a new unnamed browsing context — usually<br>a new tab or window, depending on the user's browser settings.<br>- `_parent`: Load the response into the parent browsing context of the<br>current one. If there is no parent, this option behaves the same way as<br>`_self`.<br>- `_self`: Load the response into the same browsing context as the current<br>one.<br>- `_top`: Load the response into the top-level browsing context (that is,<br>the browsing context that is an ancestor of the current one, and has no<br>parent). If there is no parent, this option behaves the same way as<br>`_self`. |
| href | string \| undefined | | When set, the underlying button will be rendered as an `<a>` with this<br>`href` instead of a `<button>`. |
| icon-library | string | 'default' | The name of a registered icon library. |
| icon-name | string \| undefined | | The name of the icon to render.<br><br>Available names depend on the icon library being used. |
| icon-only | boolean | false | |
| importance | "destructive" \| "emphasized" \| "standard" \| "subdued" \| "subdued-destructive" \| undefined | 'standard' | The button's importance. |
| labels | NodeList | {} as ElementInternals['labels'] | Returns a list of the [`<label>`][] elements associated with the<br>`qds-button` element.<br><br>[`<label>`]: https://developer.mozilla.org/docs/Web/HTML/Element/label |
| name | string \| undefined | | The name of the button, submitted as a pair with the button's `value` as<br>part of the form data, when that button is used to submit the form.<br>Ignored when `href` is set. |
| rel | string \| undefined | 'noopener' | When href is define and the button act as a link (`<a>`), the `rel` will be added to the element. |
| size | "hero" \| "large" \| "small" \| "standard" \| undefined | 'standard' | The button's size. |
| target | "_blank" \| "_parent" \| "_self" \| "_top" \| string & Record<never, never> \| undefined | | Where to display the linked URL, as the name for a browsing context (a<br>tab, window, or<br>[`<iframe>`](https://developer.mozilla.org/docs/Web/HTML/Element/iframe).<br>The following keywords have special meanings for where to load the URL:<br><br>- `_blank`: usually a new tab, but users can configure browsers to open a new<br>  window instead.<br>- `_parent`: the parent browsing context of the current one. If no parent,<br>  behaves as `_self`.<br>- `_self`: the current browsing context.<br>- `_top`: the topmost browsing context (the "highest" context that's an<br>  ancestor of the current one). If no ancestors, behaves as `_self`. |
| text | string | | The button's text. |
| tooltip-placement | "bottom" \| "bottom-end" \| "bottom-start" \| "left" \| "left-end" \| "left-start" \| "right" \| "right-end" \| "right-start" \| "top" \| "top-end" \| "top-start" | 'top' | Placement of the overflow tooltip. |
| type | "button" \| "reset" \| "submit" \| undefined | | The type of button.<br><br>`button`: The button has no default behavior, and does nothing when<br>pressed by default. It can have client-side scripts listen to the<br>element's events, which are triggered when the events occur.<br><br>`submit`: The button submits the form data to the server. This is the<br>default if the attribute is not specified for buttons associated with a<br>`<form>`, or if the attribute is an empty or invalid value.<br><br>`reset`: The button resets all the controls to their initial values. |
| validation-message | string | '' | The error message that would be shown to the user if the `<qds-button>`<br>was to be checked for validity. |
| validity | ValidityState | VALID_STATE | The [`ValidityState`][] object for this `<qds-button>`.<br><br>[`ValidityState`]: https://developer.mozilla.org/docs/Web/API/ValidityState |
| value | string \| undefined | | Defines the value associated with the button's `name` when it's submitted<br>with the form data. This value is passed to the server in params when the<br>form is submitted using this button. Ignored when `href` is set. |
| will-validate | boolean | false | True if `<qds-button>` will be validated when the form is submitted; false<br>otherwise. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the button loses focus. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the button gains focus. |

## Slots

This component has no slots.