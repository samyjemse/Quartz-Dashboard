# qds-web-footer-subscription



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| cta-label | string \| undefined | | The text to display in the CTA. |
| disable-subscribe | boolean \| undefined | false | Value checked to disable the submit button when there is an extra validation step<br>in the <slot name="action"/>.<br><br>By default it is set to false, the fixed "input-group" elements of the component have their own<br>validation that allows the submit action only if they are correctly completed. |
| input-label | string | "Email" | The text to display in the input label. |
| input-placeholder | string | "name@email.com" | The text to display in the input placeholder. |
| select-default-option | string | "Choose an option..." | The text to display in the select default option. |
| select-label | string | "I am a" | The text to display in the select label. |
| select-options | string \| string[] \| undefined | | Text to display as the select options. As HTML attributes can only be strings, the values array must be<br>stringified by the consumer into a string to be internally parsed into a string[]. |
| status | "error" \| "pending" \| "success" | "pending" | Value that indicates the status of the request.<br><br>By default it is set to "pending" as there won't be any request until the submit button is clicked.<br><br>When the user submits the form, the status will still be "pending" until the server responds.<br>Once a response has been received, the consumer must set this value to "success" or "error"<br>depending on the response status. |
| subtitle-feedback | string | | The subtitle text to display in the feedback message after the form is submitted. |
| text | string | | The text to display in the title. |
| title-feedback | string | | The title text to display in the feedback message after the form is submitted. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsSubmit | { email: string; userType: string; } | |

## Slots

| Slot | Description |
| - | - |
| action | Additional action elements (e.g., checkbox, captcha) for the subscription form. |