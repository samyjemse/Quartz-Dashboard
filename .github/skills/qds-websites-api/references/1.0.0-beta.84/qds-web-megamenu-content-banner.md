# qds-web-megamenu-content-banner



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| button-text | string \| undefined | | <br>The banner's button text. |
| description | string \| undefined | | The banner's description paragraphe. |
| href | string \| undefined | | The banner's button href. |
| src | string | | The source URL of the banner's image. |
| target | "_blank" \| "_parent" \| "_self" \| "_top" \| string & Record<never, never> \| undefined | | Where to display the linked URL, as the name for a browsing context (a<br>tab, window, or<br>[`<iframe>`](https://developer.mozilla.org/docs/Web/HTML/Element/iframe).<br>The following keywords have special meanings for where to load the URL:<br><br>- `_blank`: usually a new tab, but users can configure browsers to open a new<br>  window instead.<br>- `_parent`: the parent browsing context of the current one. If no parent,<br>  behaves as `_self`.<br>- `_self`: the current browsing context.<br>- `_top`: the topmost browsing context (the "highest" context that's an<br>  ancestor of the current one). If no ancestors, behaves as `_self`. |
| text | string \| undefined | | The banner's title. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsNavItemClose | boolean | Emitted when the corresponding megamenu is closed. |
| qdsNavItemOpen | boolean | Emitted when the megamenu is opened. |

## Slots

This component has no slots.