# qds-chip

`<qds-chip>` elements are interactive elements that represent selections.
Chips allow users to make a selection from a list of options or display
items like filters or tags.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| checked | boolean \| undefined | | Sets the selectable chip's state. |
| disabled | boolean \| undefined | | Prevents the chip from being interacted with: it cannot be pressed or<br>focused. |
| form | HTMLFormElement \| null \| string | null | The [`<form>`](https://developer.mozilla.org/docs/Web/HTML/Element/form)<br>element to associate the chip with (its form owner).<br><br>The value of this property must be the id of a `<form>` in the same<br>document. If this property is not set, the `<qds-chip>` is associated<br>with its ancestor `<form>` element, if any.<br><br>This property lets you associate `<qds-chip>` elements to `<form>`s<br>anywhere in the document, not just inside a `<form>`. It can also override<br>an ancestor `<form>` element. |
| icon-library | string | 'default' | The name of a registered icon library. |
| icon-name | string \| undefined | | The name of the icon to render.<br><br>Available names depend on the icon library being used. |
| name | string \| undefined | | The name of the chip, which is submitted with the form data. |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The chip's size. |
| text | string \| undefined | | The chip's text. |
| type | "closable" \| "selectable" \| undefined | 'selectable' | The chip's type. |
| value | null \| number \| string \| undefined | 'on' | The value of the chip, submitted as a name/value pair with form data. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the chip loses focus. |
| qdsChange | void | Emitted when a change to the selectable chip's state is committed by the user. |
| qdsClose | void | Emitted when the chip is closed. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the chip gains focus. |

## Slots

This component has no slots.