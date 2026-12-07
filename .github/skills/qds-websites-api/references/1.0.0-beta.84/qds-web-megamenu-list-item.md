# qds-web-megamenu-list-item



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| href | string \| undefined | | When set, clicking on this megamenu list item, will redirect to the href specified. |
| icon-library | string \| undefined | "default" | The name of a registered icon library. |
| icon-name | string \| undefined | | The name of the icon to render.<br><br>Available names depend on the icon library being used. |
| photo | string \| undefined | | When specified, the list item will show a photo on the left |
| subtext | string \| undefined | | Text to display for the subtext. |
| tag | "h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6" \| undefined | | The title link's tag. |
| target | "_blank" \| "_parent" \| "_self" \| "_top" \| string & Record<never, never> \| undefined | | Where to display the linked URL, as the name for a browsing context (a<br>tab, window, or<br>[`<iframe>`](https://developer.mozilla.org/docs/Web/HTML/Element/iframe).<br>The following keywords have special meanings for where to load the URL:<br><br>- `_blank`: usually a new tab, but users can configure browsers to open a new<br>  window instead.<br>- `_parent`: the parent browsing context of the current one. If no parent,<br>  behaves as `_self`.<br>- `_self`: the current browsing context.<br>- `_top`: the topmost browsing context (the "highest" context that's an<br>  ancestor of the current one). If no ancestors, behaves as `_self`. |
| text | string | | Primary text to display. |
| title-link | boolean \| undefined | | Whether or not this megamenu list item will behave as `qds-web-title-link` or not. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsNavItemClose | boolean | Emitted when the megamenu is closed. |
| qdsNavItemOpen | boolean | Emitted when the megamenu is opened. |

## Slots

This component has no slots.