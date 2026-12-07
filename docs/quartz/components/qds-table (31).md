# qds-label

`<qds-label>` elements represent a caption for an item in a user interface.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| importance | "emphasized" \| "standard" \| undefined | 'standard' | The label's importance. |
| inline | boolean | false | Adds vertical margin to the label for alignment.<br><br>This is useful when creating inline layouts so that the first lines have<br>the correct vertical centering. |
| required | boolean | false | Specify the labelled item as required by appending a red asterisk (*). |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The label's size. |
| text | string \| undefined | | The label's text. |
| tooltip-target | (() => string \| ReferenceElement) \| Element \| VirtualElement \| string \| undefined | | The element to which the tooltip is anchored.<br>By default, the tooltip is anchored to the label itself when this prop is not set. |

## Methods

This component has no methods.

## Events

This component has no events.

## Slots

This component has no slots.