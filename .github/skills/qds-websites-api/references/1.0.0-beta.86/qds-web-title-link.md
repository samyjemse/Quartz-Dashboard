# qds-web-title-link

Do not use separately!
Is a part of navigational components only!
`<qds-web-title-link>` Ghost link is a hyperlink that is intentionally styled to be transparent or nearly invisible until it is interacted with, to reduce visual clutter while still providing access to additional content or actions.

## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| disabled | boolean \| undefined | false | Prevents the titleLink from being interacted with: it cannot be pressed or<br>focused. |
| href | string \| undefined | | When set, clicking on the title-link will redirect to the href specified. |
| icon-library | string | "default" | The name of a registered icon library. |
| icon-name | string \| undefined | | The name of the icon to render.<br><br>Available names depend on the icon library being used. |
| size | "hero" \| "large" \| "small" \| "standard" | "standard" | The titleLink's size. |
| tag | "h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6" \| undefined | | The title link's tag. Should be used if the title link is used as a heading. |
| target | "_blank" \| "_parent" \| "_self" \| "_top" \| string & Record<never, never> \| undefined | | Where to display the linked URL, as the name for a browsing context (a<br>tab, window, or<br>[`<iframe>`](https://developer.mozilla.org/docs/Web/HTML/Element/iframe).<br>The following keywords have special meanings for where to load the URL:<br><br>- `_blank`: usually a new tab, but users can configure browsers to open a new<br>  window instead.<br>- `_parent`: the parent browsing context of the current one. If no parent,<br>  behaves as `_self`.<br>- `_self`: the current browsing context.<br>- `_top`: the topmost browsing context (the "highest" context that's an<br>  ancestor of the current one). If no ancestors, behaves as `_self`. |
| text | string \| undefined | | The titleLink's text. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsBlur | { readonly relatedTarget: EventTarget \| null; } | Emitted when the titleLink loses focus. |
| qdsFocus | { readonly relatedTarget: EventTarget \| null; } | Emitted when the titleLink gains focus. |
| qdsNavItemClose | boolean | Emitted when the corresponding megamenu is closed. |
| qdsNavItemOpen | boolean | Emitted when the corresponding megamenu is opened. |

## Slots

This component has no slots.