# qds-web-header



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| alt-brandlogo | string \| undefined | "Brand Logo" | Specifies the alternative text for the `<img>` tag displaying the brand logo.<br>This text provides a textual representation of the brand logo, enhancing<br>accessibility and assisting with SEO. |
| alt-selogo | string \| undefined | "Schneider Electric" | Specifies the alternative text for the `<img>` tag displaying the logo.<br>This text provides a textual representation of the logo, enhancing<br>accessibility and assisting with SEO. |
| close-search-event | string | | The name of the event to listen for closing the search (customizable).<br>If set, the component will listen for this event on the document and close the search when triggered. |
| href-brandlogo | string | | Represents the href for the Brand version logo. |
| href-selogo | string | | Represents the href for the main logo. |
| label-cancel | string | | Represents the string for search cancellation. |
| label-skip | string | "Skip to main content" | The label text that is displayed for the skip link.<br>typically something like "Skip to main content". |
| src-brandlogo | string \| undefined | | Represents the src for the Brand version logo. |
| src-selogo-mobile | string | | Represents the src for the mobile SE logo. |
| src-selogo-web | string | | Represents the src for the web SE logo. |
| type | "compact" \| "default" | "default" | specifies the type of header that determines the layout of its elements.. |

## Methods

| Method | Signature | Description |
| - | - | - |
| closeSearch | closeSearch() => Promise<void> | Closes the search input in the header and removes focus from the search input element. |
| openSearch | openSearch() => Promise<void> | Opens the search input in the header and focuses the search input element. |

## Events

| Event | Detail | Description |
| - | - | - |
| qdsNavItemClose | boolean | Emitted when the corresponding megamenu is closed. |

## Slots

| Slot | Description |
| - | - |
| actions | Actions to display in the header. |
| cta | Call to Action button for the header. |
| eyebrow | Eyebrow content for the header. |
| nav | Navigation content for the header. |
| overlay | Overlay content for the header. |
| search | Search bar for the header. |