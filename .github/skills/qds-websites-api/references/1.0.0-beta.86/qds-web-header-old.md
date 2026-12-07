# qds-web-header-old



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| alt-brandlogo | string \| undefined | "Brand Logo" | Specifies the alternative text for the `<img>` tag displaying the brand logo.<br>This text provides a textual representation of the brand logo, enhancing<br>accessibility and assisting with SEO. |
| href-brandlogo | string | | Represents the href for the Brand version logo. |
| href-impactlogo | string | | Represents the href for the impact logo. |
| href-selogo | string | | Represents the href for the main logo. |
| label-cancel | string | | Represents the string for search cancellation. |
| label-skip | string | "Skip to main content" | The label text that is displayed for the skip link.<br>typically something like "Skip to main content". |
| prevent-collapse | boolean | false | <br>If this property is set to true then the header will not collapse when scrolling down. |
| src-brandlogo | string \| undefined | | Represents the src for the Brand version logo. |
| src-impactlogo | string | | Represents the src for the impact logo. |
| src-selogo-mobile | string | | Represents the src for the mobile SE logo. |
| src-selogo-web | string | | Represents the src for the web SE logo. |

## Methods

This component has no methods.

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