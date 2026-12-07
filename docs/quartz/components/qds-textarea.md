# qds-select

The `<qds-select>` element represents a control that provides a menu of
options.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| autocomplete | AutoComplete \| undefined | | Provides a hint for a [user agent's][] autocomplete feature. See<br>[the HTML `autocomplete` attribute][] for a complete list of values and<br>details on how to use `autoComplete`.<br><br>[user agent's]: https://developer.mozilla.org/docs/Glossary/User_agent<br>[the HTML `autocomplete` attribute]: https://developer.mozilla.org/docs/Web/HTML/Attributes/autocomplete |
| disabled | boolean \| undefined | | Prevents the select from being interacted with: it cannot be pressed or<br>focused. |
| form | HTMLFormElement \| null \| string | null | The [`<form>`][] element to associate the select with (its form owner).<br><br>The value of this attribute must be the id of a `<form>` in the same<br>document. If this attribute is not set, the `<qds-select>` is associated<br>with its ancestor `<form>` element, if any.<br><br>This attribute lets you associate `<qds-select>` elements to `<form>`s<br>anywhere in the document, not just inside a `<form>`. It can also override<br>an ancestor `<form>` element.<br><br>[`<form>`]: https://developer.mozilla.org/docs/Web/HTML/Element/form |
| length | number | 0 | Returns the number of elements in the [`<option>`s collection][].<br><br>[`<option>`s collection]: https://developer.mozilla.org/docs/Web/API/HTMLOptionsCollection |
| multiple | boolean \| undefined | | Indicates that multiple options can be selected in the list. If it is not<br>specified, then only one option can be selected at a time. When `multiple`<br>is specified, most browsers will show a scrolling list box instead of a<br>single line dropdown. |
| name | string \| undefined | | The name of the select, which is submitted with the form data. |
| options | HTMLOptionsCollection | EMPTY_OPTIONS_COLLECTION | An [`HTMLOptionsCollection`][] of the [`<option>`][] elements contained by<br>the `<qds-select>` element.<br><br>[`HTMLOptionsCollection`]: https://developer.mozilla.org/docs/Web/API/HTMLOptionsCollection<br>[`<option>`]: https://developer.mozilla.org/docs/Web/HTML/Element/option |
| required | boolean \| undefined | | An `<option>` with a non-empty string value must be selected before this<br>select can be submitted.<br><br>See [Client-side validation] and the [HTML attribute: `required`] for more<br>information.<br><br>[Client-side validation]: https://developer.mozilla.org/docs/Web/HTML/Element/input#client-side_validation<br>[HTML attribute: `required`]: https://developer.mozilla.org/docs/Web/HTML/Attributes/required |
| selected-index | number | -1 | The index of the first or last selected [`<option>`][] element, depending<br>on the value of `multiple`. The value `-1` indicates that no element is<br>selected.<br><br>[`<option>`]: https://developer.mozilla.org/docs/Web/HTML/Element/option |
| selected-options | HTMLCollectionOf<HTMLOptionElement> | EMPTY_OPTIONS_COLLECTION | Collection of the [`<option>`][] elements contained within the<br>`<qds-select>` element that are currently selected.<br><br>[`<option>`]: https://developer.mozilla.org/docs/Web/HTML/Element/option |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The select's size.<br><br>> ***NOTE:*** The native [`size` HTML attribute] is not supported. CSS<br>`height` should be used instead if this functionality is needed.<br><br>[`size` HTML attribute]: https://developer.mozilla.org/docs/Web/HTML/Attributes/size |
| status | "error" \| "success" \| "warning" \| undefined | | The select's status. |
| type | "select-multiple" \| "select-one" | 'select-one' | Returns `select-multiple` if the `multiple` attribute is true;<br>`select-one` otherwise. |
| validation-message | string | '' | The error message that would be shown to the user if the `<qds-select>`<br>was to be checked for validity. |
| validity | ValidityState | VALID_STATE | The [`ValidityState`][] object for this `<qds-select>`.<br><br>[`ValidityState`]: https://developer.mozilla.org/docs/Web/API/ValidityState |
| value | string \| undefined | | The `value` property of the first selected [`<option>`][] element, or the<br>empty string if no options are selected.<br><br>[`<option>`]: https://developer.mozilla.org/docs/Web/HTML/Element/option |
| will-validate | boolean | false | True if `<qds-select>` will be validated when the form is submitted;<br>false otherwise. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the select loses focus. |
| qdsChange | void | Emitted when an alteration to the select's value is committed by the<br>user. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the select gains focus. |
| qdsInput | { readonly data: string \| null; readonly inputType: string; readonly isComposing: boolean; } | Emitted when the select's value changes. |

## Slots

This component has no slots.