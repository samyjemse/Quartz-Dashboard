# qds-web-megamenu-content



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| description | string \| undefined | | The megamenu content description. |
| href-title | string \| undefined | | The URL link associated with the qds-web-title-link. |
| item-id | string \| undefined | | The itemId value of each megamenu item. |
| selector-href | string | | The URL link associated with the selector. |
| selector-target | "_blank" \| "_parent" \| "_self" \| "_top" \| string & Record<never, never> \| undefined | | Where to display the linked URL, as the name for a browsing context (a<br>tab, window, or<br>[`<iframe>`](https://developer.mozilla.org/docs/Web/HTML/Element/iframe).<br>The following keywords have special meanings for where to load the URL:<br><br>- `_blank`: usually a new tab, but users can configure browsers to open a new<br>  window instead.<br>- `_parent`: the parent browsing context of the current one. If no parent,<br>  behaves as `_self`.<br>- `_self`: the current browsing context.<br>- `_top`: the topmost browsing context (the "highest" context that's an<br>  ancestor of the current one). If no ancestors, behaves as `_self`. |
| selector-text | string \| undefined | | The text content of the selector. |
| target | "_blank" \| "_parent" \| "_self" \| "_top" \| string & Record<never, never> \| undefined | | Where to display the linked URL, as the name for a browsing context (a<br>tab, window, or<br>[`<iframe>`](https://developer.mozilla.org/docs/Web/HTML/Element/iframe).<br>The following keywords have special meanings for where to load the URL:<br><br>- `_blank`: usually a new tab, but users can configure browsers to open a new<br>  window instead.<br>- `_parent`: the parent browsing context of the current one. If no parent,<br>  behaves as `_self`.<br>- `_self`: the current browsing context.<br>- `_top`: the topmost browsing context (the "highest" context that's an<br>  ancestor of the current one). If no ancestors, behaves as `_self`. |
| text | string | | The text content of qds-web-title-link. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsClick | void | Emitted when the navItem is clicked. |
| qdsMegamenuItemClose | boolean | Emitted when the megamenu items are closed. |
| qdsNavItemClose | boolean | Emitted when the nav tabs are closed. |
| qdsNavItemOpen | boolean | Emitted when the corresponding megamenu is opened. |

## Slots

| Slot | Description |
| - | - |
| banner | Banner content for the megamenu content. |
| start | Content to display in the start slot of the megamenu content. |