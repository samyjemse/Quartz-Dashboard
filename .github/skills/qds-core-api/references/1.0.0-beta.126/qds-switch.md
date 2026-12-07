# qds-switch



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| checked | boolean \| undefined | | Sets the switch's state. |
| disabled | boolean \| undefined | | Prevents the switch from being interacted with: it cannot be pressed or<br>focused. |
| form | HTMLFormElement \| null \| string | null | The [`<form>`](https://developer.mozilla.org/docs/Web/HTML/Element/form)<br>element to associate the switch with (its form owner).<br><br>The value of this property must be the id of a `<form>` in the same<br>document. If this property is not set, the `<qds-switch>` is associated<br>with its ancestor `<form>` element, if any.<br><br>This property lets you associate `<qds-switch>` elements to `<form>`s<br>anywhere in the document, not just inside a `<form>`. It can also override<br>an ancestor `<form>` element. |
| inline | boolean | false | Adds vertical margin to the switch for alignment.<br><br>This is useful when creating inline layouts so that the first lines have<br>the correct vertical centering. |
| labels | NodeListOf<HTMLLabelElement> \| null | null | Returns a list of the [`<label>`][] elements associated with the<br>`qds-switch` element.<br><br>[`<label>`]: https://developer.mozilla.org/docs/Web/HTML/Element/label |
| name | string \| undefined | | The name of the switch, which is submitted with the form data. |
| no-indicator | boolean | false | Display the status indicator.<br><br>By default, the indicator is visible. |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The switches's size. |
| validation-message | string | '' | The error message that would be shown to the user if the `<qds-switch>`<br>was to be checked for validity. |
| validity | ValidityState | VALID_STATE | The [`ValidityState`][] object for this `<qds-switch>`.<br><br>[`ValidityState`]: https://developer.mozilla.org/docs/Web/API/ValidityState |
| value | null \| number \| string \| undefined | | The value of the switch, submitted as a name/value pair with form data. |
| will-validate | boolean | false | True if `<qds-switch>` will be validated when the form is submitted;<br>false otherwise. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the switch loses focus. |
| qdsChange | void | Emitted when a change to the switch's state is committed by the user. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the switch gains focus. |

## Slots

This component has no slots.