# qds-web-pagination-load-more



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| chunks | boolean | false | Displays chunks variant. |
| compressed | boolean | false | Enables compressed mode for the pagination component, displaying a more compact UI suitable for smaller screens or space-constrained layouts. |
| current-page | number | 1 | Sets the current active page in the pagination component.<br>This value is one-based (the first page is 1). |
| items-per-page | number | 10 | The amount of items displayed per page. |
| labels | string | '{"endOfItems": "End of items", "nextItemsPerPage": "Load next {itemsPerPage}", "previousItemsPerPage": "Load previous {itemsPerPage}", "range": "**Showing {range}** of {totalItems} items"}' | Defines the labels used for pagination controls and range display.<br><br>This property accepts either a `Labels` object or a JSON string representing a `Labels` object.<br>When used as an HTML attribute, provide a stringified object (e.g., '{"endOfItems": "End of items", "nextItemsPerPage": "Load next {itemsPerPage}", "previousItemsPerPage": "Load previous {itemsPerPage}", "range": "**Showing {range}** of {totalItems} items"}').<br>When set as a property in JavaScript or JSX, you may use a plain object (e.g., { endOfItems: "End of items", nextItemsPerPage: "Load next {itemsPerPage}", previousItemsPerPage: "Load previous {itemsPerPage}", range: "**Showing {range}** of {totalItems} items" }).<br><br>Properties:<br>- endOfItems: Label shown when the end of the items is reached (default: "End of items").<br>- nextItemsPerPage: Label for the next items per page button, supports {itemsPerPage} placeholder (default: "Load next {itemsPerPage}").<br>- previousItemsPerPage: Label for the previous items per page button, supports {itemsPerPage} placeholder (default: "Load previous {itemsPerPage}").<br>- range: Label for the range display, supports {range} and {totalItems} placeholders (default: "**Showing {range}** of {totalItems} items"). |
| progress-bar | boolean | true | Displays results displaying progress bar. |
| results-counter | boolean | true | Displays results counter. |
| total-items | number \| undefined | | The total number of items across all pages. Used to calculate the total number of pages when combined with `itemsPerPage`. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsPaginationChange | { currentPage: number; itemsPerPage: number; } | Emitted when a change to the pagination's state is committed by the user. |

## Slots

This component has no slots.