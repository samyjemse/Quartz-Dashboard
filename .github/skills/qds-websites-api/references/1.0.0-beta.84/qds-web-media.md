# qds-web-media



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| autoplay | boolean \| undefined | false | If specified, the video automatically begins to play back as soon as it can without stopping to finish loading the data. |
| button-size | "hero" \| "large" \| undefined | "large" | The button's size. |
| image-alt | string \| undefined | | Alt text for the image to display. |
| image-sizes | string \| undefined | | Allows to specify the layout width of the image for each of a list of media conditions. The value should be a string containing a comma-separated list of source size descriptors followed by an optional fallback size. |
| image-src | string \| undefined | | A URL for an image to be shown.<br>In videos it's shown while the video is downloading. If this attribute isn't specified, nothing is displayed until the first frame is available, then the first frame is shown as the poster frame. |
| label-name | string | | Descriptive name for the video element |
| loading | "eager" \| "lazy" \| undefined | "lazy" | Can be used to instruct the browser to defer loading of images/iframes that are off-screen until the user scrolls near them.<br>Lazy: Used to defer fetching a resource until some conditions are met.<br>Eager: Used to fetch a resource immediately. |
| loop | boolean \| undefined | false | If specified, the browser will automatically seek back to the start upon reaching the end of the video. |
| media-height | string \| undefined | | The intrinsic height of the image element, in pixels. Must be an integer without a unit. |
| media-width | string \| undefined | | The intrinsic width of the image element, in pixels. Must be an integer without a unit. |
| muted | boolean \| undefined | false | Indicates the default audio mute setting contained in the video. |
| open-modal | boolean \| undefined | false | The video will open in a modal |
| src-subtitles | string | "" | Address of the track (.vtt file). Must be a valid URL. This attribute must be specified and its URL value must have the same origin as the document |
| subtitles-kind | "captions" \| "chapters" \| "metadata" \| "subtitles" \| undefined | "subtitles" | How the text track is meant to be used. If omitted the default kind is subtitles. If the attribute contains an invalid value, it will use metadata. |
| subtitles-language | string | "en" | Language of the track text data. It must be a valid BCP 47 language tag. If the kind attribute is set to subtitles, then srclang must be defined. |
| type | "video/mp4" \| "video/webm" \| undefined | "video/mp4" | Specifies the MIME media type of the image or other media type |
| video-src | string | | The URL of the video to embed.<br>If not specified, the image will be shown. |

## Methods

| Method | Signature | Description |
| - | - | - |
| pause | pause() => Promise<void> | |
| play | play() => Promise<void> | |

## Events

This component has no events.

## Slots

This component has no slots.