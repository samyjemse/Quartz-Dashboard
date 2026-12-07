# qds-web-pagination



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| base-href | string \| undefined | | The base URL template for pagination links.<br>Use `{page}` as a placeholder, which will be replaced with the actual page number.<br>For example: `/products?page={page}` |
| compressed | boolean | false | Enables compressed mode for the pagination component, displaying a more compact UI suitable for smaller screens or space-constrained layouts. |
| current-page | number | 1 | Sets the current active page in the pagination component.<br>This value is one-based (the first page is 1). |
| items-per-page | number | 10 | The amount of items displayed per page. |
| items-per-page-options | number[] \| string \| undefined | | Defines the selectable options for the number of items displayed per page.<br><br>This property accepts either an array of numbers or a JSON string representing an array of numbers.<br>When used as an HTML attribute, provide a stringified array (e.g., '[10, 20, 50]').<br>When set as a property in JavaScript or JSX, you may use a native array (e.g., [10, 20, 50]). |
| labels | string | '{"itemsPerPage": "Items per page", "page": "Page", "range": "{range} of {totalItems} items"}' | Defines the labels used for pagination controls and range display.<br><br>This property accepts either a `Labels` object or a JSON string representing a `Labels` object.<br>When used as an HTML attribute, provide a stringified object (e.g., '{"itemsPerPage":"Items per page","page":"Page","range":"{range} of {totalItems} items"}').<br>When set as a property in JavaScript or JSX, you may use a plain object (e.g., { itemsPerPage: "Items per page", page: "Page", range: "{range} of {totalItems} items" }). |
| show-range | boolean | false | Determines whether the range of items and the items-per-page selector are displayed in the pagination component.<br><br>When set to `true`, the component will show the current item range (e.g., "1–10 of 100") and allow users to select the number of items per page.<br>When set to `false`, these controls will be hidden. |
| total-items | number | | The total number of items across all pages. Used to calculate the total number of pages when combined with `itemsPerPage`. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsPaginationChange | { currentPage: number; itemsPerPage: number; url?: string \| undefined; } | Emitted when a change to the pagination's state is committed by the user. |

## Slots

This component has no slots.