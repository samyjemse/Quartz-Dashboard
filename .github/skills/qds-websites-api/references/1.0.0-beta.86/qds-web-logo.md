# qds-web-logo



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| href | string \| undefined | | The href URL for the logo image link.<br><br>If provided, the image will be wrapped in an anchor element. |
| image-alt | string | | The alt text for the logo. |
| image-lang | string | "en" | The language of the logo name. |
| image-src | string | | The source URL for the logo image. |
| target | "_blank" \| "_parent" \| "_self" \| "_top" \| string & Record<never, never> \| undefined | "_self" | Where to display the linked URL of the anchor.<br>The following keywords have special meanings for where to load the URL:<br><br>- `_blank`: usually a new tab, but users can configure browsers to open a new<br>  window instead.<br>- `_parent`: the parent browsing context of the current one. If no parent,<br>  behaves as `_self`.<br>- `_self`: the current browsing context.<br>- `_top`: the topmost browsing context (the "highest" context that's an<br>  ancestor of the current one). If no ancestors, behaves as `_self`. |

## Methods

This component has no methods.

## Events

This component has no events.

## Slots

This component has no slots.