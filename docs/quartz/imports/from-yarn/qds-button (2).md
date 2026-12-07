# qds-apps-ind-table



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| | TableColumn[] | [] | Defines the table column configuration.<br>Each object should specify the key, label, and optional templates or styles. |
| enable-search | boolean | false | Enables a search input to filter rows based on text. |
| enable-selection-toolbar | boolean | true | When enabled, shows a toolbar when rows are selected.<br>Useful for showing bulk action buttons. |
| enable-titlebar | boolean | true | Enables titlebar on the header of table |
| | RowData[] | [] | The data rows to be rendered in the table.<br>Each row object should have a unique `id` property. |
| | string[] | [] | Defines which fields of each row are used when filtering via search. |
| selection-mode | "multiple" \| "single" | 'multiple' | Defines selection behavior.<br>'single' allows only one row selection; 'multiple' allows selecting multiple rows. |
| selection-type | "checkbox" \| "none" \| "star" | 'none' | Style type of the row selection checkbox.<br>Options: 'default' (normal checkbox), 'star' (used for starred/favorite style). |
| table-title | string | '' | The title text shown above the table. |

## Methods

| Method | Signature | Description |
| - | - | - |
| clearSelection | clearSelection() => Promise<void> | Clears all selected rows in the table. |
| getFilteredRows | getFilteredRows(searchString: string) => Promise<unknown> | Sorts the table data based on the given column key and order.<br>Also emits a `sortChange` event. |
| getSelectedRows | getSelectedRows() => Promise<RowData[]> | Returns an array of currently selected row objects. |
| selectAllRows | selectAllRows() => Promise<void> | Selects all rows in the table (only applicable when selectionMode is 'multiple'). |
| sortByColumn | sortByColumn(columnKey: string, direction: "asc" \| "desc" \| undefined) => Promise<void> | Sorts the table data based on the given column key and order.<br>Also emits a `sortChange` event. |

## Events

| Event | Detail | Description |
| - | - | - |
| gridSelectionChange | RowData[] | Fires when the selection state of rows changes.<br>Emits the array of selected row objects. |
| searchInputChange | SearchInputEventEmitter | Fires when the user types into the search input.<br>Emits the current input string. |
| sortChange | SortEventEmitter | Fires when a column is sorted.<br>Emits the column key and the order ('asc', 'desc', or undefined). |

## Slots

This component has no slots.