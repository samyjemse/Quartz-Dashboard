# qds-web-block-promo



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| appearance | "solid" \| "solid-emphasized" \| undefined | "solid" | The appearance of the block promo. |
| content-layout | "framed" \| "stretched" \| "unframed" \| undefined | "framed" | The layout of the content within the block promo. |
| content-position | "center" \| "end" \| "start" \| undefined | "start" | The position of the content within the block promo. |
| description | string \| undefined | | Text to display for the description. |
| description-list | string \| string[] \| undefined | | Text to display in an unordered list. As HTML attributes can only be strings,<br>the values array must be stringified by the consumer into a string to be internally parsed into a string[]. |
| image-alt | string \| undefined | | Alt text for the image to display. |
| image-position | "center" \| "end" \| "start" \| undefined | | |
| image-sizes | string | | Allows to specify the layout width of the image for each of a list of media conditions. The value should be a string containing a comma-separated list of source size descriptors followed by an optional fallback size. |
| image-src | string \| undefined | | Src of the image to display. |
| importance | "emphasized" \| "standard" \| "subdued" \| undefined | "standard" | The block's promo importance. |
| kicker | string \| undefined | | Text to display for the kicker. |
| main-title | string | | Text to display for the title. |
| size | "large" \| "small" \| "standard" \| undefined | "standard" | The block's promo size. |
| subtitle | string \| undefined | | Text to display for the subtitle. |
| title-tag | "h2" \| "h3" \| "h4" \| undefined | "h2" | HTML tag to use to render the title. |
| video-autoplay | boolean \| undefined | false | If specified, the video automatically begins to play back as soon as it can without stopping to finish loading the data. |
| video-src | string \| undefined | | Src of the video to display. |

## Methods

This component has no methods.

## Events

This component has no events.

## Slots

| Slot | Description |
| - | - |
| tags | Tags to display for the block promo. |