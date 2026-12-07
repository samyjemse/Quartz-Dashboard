# qds-radio

`<qds-radio>` elements are rendered as circles that are filled when
selected. They are generally used in **radio groups** — collections of radio
buttons describing a set of related options.

Only one radio button in a given radio group can be selected at the same
time.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| checked | boolean \| undefined | | Sets the radio button's state. |
| disabled | boolean \| undefined | | Prevents the radio button from being interacted with: it cannot be pressed<br>or focused. |
| form | string \| undefined | | The [`<form>`](https://developer.mozilla.org/docs/Web/HTML/Element/form)<br>element to associate the radio button with (its form owner).<br><br>The value of this property must be the id of a `<form>` in the same<br>document. If this property is not set, the `<qds-radio>` is associated<br>with its ancestor `<form>` element, if any.<br><br>This property lets you associate `<qds-radio>` elements to `<form>`s<br>anywhere in the document, not just inside a `<form>`. It can also override<br>an ancestor `<form>` element. |
| inline | boolean | false | Adds vertical margin to the radio for alignment.<br><br>This is useful when creating inline layouts so that the first lines have<br>the correct vertical centering. |
| name | string \| undefined | | Specify the radio group this radio button belongs to.<br><br>Once a radio group is established, selecting any radio button in that<br>group automatically deselects any currently-selected radio button in the<br>same group. |
| required | boolean \| undefined | | Specify the group the radio button belongs to as required.<br><br>If any radio button in a same-named group of radio buttons has the<br>`required` attribute, a radio button in that group must be checked,<br>although it doesn't have to be the one with the attribute applied. |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The radio button's size. |
| text | string \| undefined | | The radio button's text. |
| value | null \| number \| string \| undefined | | The value of the radio button, submitted as a name/value pair with form<br>data. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the radio button loses focus. |
| qdsChange | void | Emitted when the radio button is checked by the user. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the radio button gains focus. |

## Slots

This component has no slots.