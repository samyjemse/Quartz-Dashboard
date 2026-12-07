# qds-apps-ind-snackbar



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| can-close | boolean | true | If canClose sets true, Explicit close button for snackbar to close whenever user needs |
| duration | number \| undefined | 5000 | Duration(in ms) of snackbar visibility |
| icon-library | string | 'default' | Icon name to display in the snackbar |
| icon-name | string | '' | Icon name to display in the snackbar |
| link-label | string \| undefined | | Label/name of the link |
| link-position | "end" \| "start" | 'end' | Position of the link(start, end) |
| open | boolean | false | If open sets true, snackbar will be visible |
| status | "error" \| "info" \| "success" \| "warning" \| undefined | 'info' | Status of the snackbar(info, warning, error, success) |
| text | string | | Snackbar text message |

## Methods

| Method | Signature | Description |
| - | - | - |
| closeSnackbar | closeSnackbar() => Promise<void> | |
| openSnackbar | openSnackbar() => Promise<void> | |

## Events

| Event | Detail | Description |
| - | - | - |
| qdsClose | any | This Event will emit when snackbar is closed |
| qdsLink | any | This Event is used to handle the link click event |

## Slots

This component has no slots.