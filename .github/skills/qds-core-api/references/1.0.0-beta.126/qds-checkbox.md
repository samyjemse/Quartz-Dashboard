# qds-checkbox

`<qds-checkbox>` elements are rendered as boxes that are checked (ticked)
when activated, like you might see in an official government paper form. A
checkbox allows you to select single values for submission in a form (or not).

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| checkbox-only | boolean | false | Whether or not the text is displayed. |
| checked | boolean \| undefined | | Sets the checkbox's state. |
| disabled | boolean \| undefined | | Prevents the checkbox from being interacted with: it cannot be pressed or<br>focused. |
| form | HTMLFormElement \| null \| string | null | The [`<form>`][] element to associate the checkbox with (its form owner).<br><br>The value of this attribute must be the id of a `<form>` in the same<br>document. If this attribute is not set, the `<qds-checkbox>` is associated<br>with its ancestor `<form>` element, if any.<br><br>This attribute lets you associate `<qds-checkbox>` elements to `<form>`s<br>anywhere in the document, not just inside a `<form>`. It can also override<br>an ancestor `<form>` element.<br><br>[`<form>`]: https://developer.mozilla.org/docs/Web/HTML/Element/form |
| indeterminate | boolean \| undefined | | Sets the checkbox to an indeterminate state. This is usually applied to<br>checkboxes that represent a "select all/none" behavior when associated<br>checkboxes have a mix of checked and unchecked states. |
| inline | boolean | false | Adds vertical margin to the checkbox for alignment.<br><br>This is useful when creating inline layouts so that the first lines have<br>the correct vertical centering. |
| name | string \| undefined | | The name of the checkbox, which is submitted with the form data. |
| required | boolean \| undefined | | A value must be specified for the checkbox before the owning form can be<br>submitted.<br><br>See<br>[Client-side validation](https://developer.mozilla.org/docs/Web/HTML/Element/input#client-side_validation)<br>and the<br>[HTML attribute: `required`](https://developer.mozilla.org/docs/Web/HTML/Attributes/required)<br>for more information. |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The checkbox's size. |
| text | string | | The checkbox's text. |
| validation-message | string | '' | The error message that would be shown to the user if the `<qds-checkbox>`<br>was to be checked for validity. |
| validity | ValidityState | VALID_STATE | The [`ValidityState`][] object for this `<qds-checkbox>`.<br><br>[`ValidityState`]: https://developer.mozilla.org/docs/Web/API/ValidityState |
| value | null \| number \| string \| undefined | 'on' | The value of the checkbox, submitted as a name/value pair with form data. |
| will-validate | boolean | false | True if `<qds-checkbox>` will be validated when the form is submitted;<br>false otherwise. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the checkbox loses focus. |
| qdsChange | void | Emitted when a change to the checkbox's state is committed by the user. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the checkbox gains focus. |

## Slots

This component has no slots.