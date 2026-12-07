# qds-web-carousel



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| auto-scroll-speed | number \| undefined | 40 | Constant auto-scroll speed in pixels per second. |
| full-width | boolean | | |
| importance | "emphasized" \| "standard" | "standard" | |
| indicator | "auto" \| "manual" | "manual" | Carousel indicator variant. |
| indicator-position | "bottom-center" \| "bottom-end" \| "bottom-start" \| "top-center" \| "top-end" \| "top-start" | "top-end" | Determines the position of the qds-web-carousel-indicator in the qds-web-carousel component. |
| interval | number \| undefined | 5000 | The amount of time to delay between automatically cycling an item. |
| item-min-width | "auto" \| number | 300 | Determines the minimum width in pixels of the children of the carousel. Use `"auto"` to preserve each child's intrinsic width. |
| label | string | | Defines a string value that can be used to name the carousel. |

## Methods

This component has no methods.

## Events

| Event | Detail | Description |
| - | - | - |
| qdsCarouselChange | { firstVisibleItemIndex: number; totalCarouselItems: number; } | |

## Slots

This component has no slots.