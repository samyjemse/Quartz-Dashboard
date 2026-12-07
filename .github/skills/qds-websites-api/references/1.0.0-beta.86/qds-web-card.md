# qds-web-card



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| appearance | "outline" \| "solid" \| "transparent" \| undefined | "solid" | The card's appearance. |
| aspect-ratio | "16:9" \| "1:1" \| "3:2" \| undefined | "16:9" | The aspect ratio of the media (width / height). |
| checkbox-label | string | "Select item" | The text that will show in the tooltip of the checkbox |
| favorite-label | string | "Mark as favorite" | The text that will show in the tooltip of the favorite button |
| href | string \| undefined | | The destination URL for the link, if the card have a <qds-title>. |
| image-alt | string \| undefined | | Alt text for the image to display. |
| image-display | "contain" \| "cover" \| undefined | | Controls how the image fits its container.<br><br>- `cover`: the image fills the container and may be cropped.<br>- `contain`: the image is fully visible, letterboxed if needed; a<br>  background color is applied to fill the empty space. |
| image-sizes | string \| undefined | | Allows to specify the layout width of the image for each of a list of media conditions. The value should be a string containing a comma-separated list of source size descriptors followed by an optional fallback size. |
| image-src | string \| undefined | | Src of the image to display. |
| importance | "emphasized" \| "standard" \| undefined | "standard" | The card's importance. |
| is-favorite | boolean | false | The default state for the favorite action button |
| layout | "grid" \| "list" \| undefined | "grid" | The card's layout. |
| selectable | boolean \| undefined | false | Whether to show a checkbox or not |
| selected | boolean \| undefined | false | The default value for the checkbox |
| show-favorite | boolean \| undefined | false | The default state for the favorite action button |
| target | "_blank" \| "_parent" \| "_self" \| "_top" \| string & Record<never, never> \| undefined | "_self" | Where to display the linked URL, as the name for a browsing context (a<br>tab, window, or<br>[`<iframe>`](https://developer.mozilla.org/docs/Web/HTML/Element/iframe).<br>The following keywords have special meanings for where to load the URL:<br><br>- `_blank`: usually a new tab, but users can configure browsers to open a new<br>  window instead.<br>- `_parent`: the parent browsing context of the current one. If no parent,<br>  behaves as `_self`.<br>- `_self`: the current browsing context.<br>- `_top`: the topmost browsing context (the "highest" context that's an<br>  ancestor of the current one). If no ancestors, behaves as `_self`. |
| video-src | string \| undefined | | Src of the video to display. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsCheck | { selected: boolean; } | Emitted when a change to the checkbox's state is committed by the user. |
| qdsFav | { isFavorite: boolean; } | Emitted when the favorite button is clicked. |

## Slots

| Slot | Description |
| - | - |
| asset | Asset content for the card (e.g., icon, image, etc.). |
| footer | Footer content for the card. |
| logo | Logo content for the card. |
| tags | Tags to display in the card. |