# qds-progress-bar

The `<qds-progress-bar>` element displays an indicator showing the
completion progress of a task.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| labels | NodeList | {} as ElementInternals['labels'] | Returns a list of the [`<label>`][] elements associated with the<br>`qds-progress-bar` element.<br><br>[`<label>`]: https://developer.mozilla.org/docs/Web/HTML/Element/label |
| max | number \| string \| undefined | | Specifies how much work the task indicated by the progress bar requires.<br>`max` must have a value greater than 0 and be a valid floating point<br>number. |
| position | number | -1 | Returns the result of dividing the current value (`value`) by the maximum<br>value (`max`); if the progress bar is an indeterminate progress bar, it<br>returns `-1`. |
| size | "large" \| "small" \| "standard" \| undefined | 'standard' | The progress bar's size. |
| value | number \| string \| undefined | | Specifies how much of the task has been completed. It must be a valid<br>floating point number between `0` and `max`, or between `0` and `1` if<br>`max` is omitted. If this attribute is not specified, the progress bar is<br>indeterminate; this indicates that an activity is ongoing with no<br>indication of how long it is expected to take. |

## Methods

This component has no methods.

## Events

This component has no events.

## Slots

This component has no slots.