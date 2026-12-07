# qds-apps-ind-dialog



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| close-on-esc | boolean | true | If true, pressing the Escape key will close the dialog. |
| dialog-title | string | '' | Title displayed in the dialog header. |
| disable-close | boolean | false | If true, hides the close icon in the header. |
| height | string | '' | Custom height of the dialog. |
| icon | string | '' | Optional icon to display in the header. |
| icon-library | string | '' | decide the type of icon library |
| open | boolean | false | Controls the visibility of the dialog. |
| show-divider | boolean | true | decide the type of icon library |
| show-footer | boolean | true | Controls whether the footer section is displayed. |
| size | "l" \| "m" \| "xl" | 'm' | Size of the dialog (`m`, `l`, or `xl`). |
| status | "error" \| "info" \| "neutral" \| "success" \| "warning" | 'error' | decide the type of safety dialog |
| variant | "standard" \| "status" | 'standard' | what kind of dialog box variant |
| width | string | '' | Custom width of the dialog (overrides size). |

## Methods

| Method | Signature | Description |
| - | - | - |
| close | close() => Promise<void> | Closes the dialog programmatically. |
| show | show() => Promise<void> | Opens the dialog programmatically. |

## Events

| Event | Detail | Description |
| - | - | - |
| dialogClose | void | Emitted when the dialog closes. |
| dialogOpen | void | Emitted when the dialog opens. |

## Slots

This component has no slots.