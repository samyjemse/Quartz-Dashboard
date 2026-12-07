# qds-web-block-hero



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| description | string \| undefined | | The block-hero will show a description. |
| description-list | string \| string[] \| undefined | | Text to display in an unordered list. As HTML attributes can only be strings, the values array must be stringified by the consumer into a string to be internally parsed into a string[]. |
| href | string \| undefined | | The block-hero href for the background to be clickable. |
| image-alt | string \| undefined | | Alt text for the image to display. |
| image-sizes | string \| undefined | | Allows to specify the layout width of the image for each of a list of media conditions. The value should be a string containing a comma-separated list of source size descriptors followed by an optional fallback size. |
| image-src | string | | Src of the image to display. |
| importance | "emphasized" \| "standard" \| "subdued" \| undefined | "subdued" | The block-hero's importance can be specified. |
| kicker | string \| undefined | | The block-hero's kicker text can be specified. |
| main-title | string | | The block-hero will show a title heading. |
| size | "large" \| "small" \| "standard" \| undefined | "standard" | The block-hero's size can be specified. |
| subtitle | string | | The block-hero subtitle can be specified. |
| target | "_blank" \| "_parent" \| "_self" \| "_top" \| string & Record<never, never> \| undefined | "_self" | Where to display the linked URL, as the name for a browsing context (a<br>tab, window, or<br>[`<iframe>`](https://developer.mozilla.org/docs/Web/HTML/Element/iframe).<br>The following keywords have special meanings for where to load the URL:<br><br>- `_blank`: usually a new tab, but users can configure browsers to open a new<br>  window instead.<br>- `_parent`: the parent browsing context of the current one. If no parent,<br>  behaves as `_self`.<br>- `_self`: the current browsing context.<br>- `_top`: the topmost browsing context (the "highest" context that's an<br>  ancestor of the current one). If no ancestors, behaves as `_self`. |
| title-tag | "h1" \| "h2" \| "h3" \| "h4" \| undefined | "h1" | The block-hero heading level for the title can be specified. |
| video-autoplay | boolean \| undefined | | Indicates whether video playback should automatically begin as soon as enough media is available to do so without interruption. |
| video-src | string \| undefined | | Src of the video to display. |

## Methods

This component has no methods.

## Events

This component has no events.

## Slots

| Slot | Description |
| - | - |
| tags | Tags to display for the block hero. |