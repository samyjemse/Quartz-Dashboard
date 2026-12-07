# qds-web-accordion-item



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| badge | number \| string \| undefined | | Displays a counter badge if a number or string representing a number is used. |
| badge-description | string \| undefined | | The counter badge's accessible text that will be used by<br>screen readers. |
| divider | boolean \| undefined | true | Control whether to display the bottom divider line or not.<br><br>By default, the divider is visible and uses the full width of the accordion item.<br><br>Set the divider value to `false` to hide it completely. |
| is-expanded | boolean | false | Accordion initial state |
| text | string | | The accordion item's title. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsAccordionItemCollapse | { parent: HTMLElement \| null; } | Collapses the accordion items which are not already expanded |

## Slots

This component has no slots.