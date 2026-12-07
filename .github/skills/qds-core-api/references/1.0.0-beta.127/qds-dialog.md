# qds-dialog

The `<qds-dialog>` element represent a dialog box or other interactive
component, such as a dismissible alert, inspector, or subwindow.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| closable | boolean \| undefined | | Adds a close button to the dialog. |
| open | boolean | false | Indicates whether or not the dialog is open. You can toggle this attribute<br>to show and hide the dialog, or you can use the `show()` and `close()`<br>methods and this attribute will reflect the dialog’s open state. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsCancel | void | Emitted when the user instructs the browser that they wish to dismiss the<br>currently open dialog. The browser fires this event when the user presses<br>the `Esc` key.<br><br>When a dialog is dismissed with the `Esc` key, both the `qdsCancel` and<br>`qdsClose` events are fired. |
| qdsClose | void | Emitted when the dialog has been closed. |

## Slots

This component has no slots.