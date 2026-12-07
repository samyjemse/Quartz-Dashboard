# qds-dropdown



## Properties

| Property | Type | Default | Description |
| - | - | - | - |
| auto-update-options | AutoUpdateOptions \| undefined | | Options to pass to Floating UI's<br>[`autoUpdate()` function](https://floating-ui.com/docs/autoUpdate). |
| disabled | boolean | false | Prevents the dropdown from being shown by user interaction. The dropdown<br>can still be displayed by calling the `show()` method. |
| flip-options | undefined \| { padding?: Padding \| undefined; rootBoundary?: RootBoundary \| undefined; elementContext?: ElementContext \| undefined; altBoundary?: boolean \| undefined; boundary?: Boundary \| undefined; crossAxis?: boolean \| "alignment" \| undefined; mainAxis?: boolean \| undefined; fallbackPlacements?: Placement[] \| undefined; fallbackStrategy?: "bestFit" \| "initialPlacement" \| undefined; fallbackAxisSideDirection?: "none" \| "start" \| "end" \| undefined; flipAlignment?: boolean \| undefined; } | | Options to pass to Floating UI's<br>[`flip` middleware](https://floating-ui.com/docs/flip).<br><br>The [`crossAxis` option](https://floating-ui.com/docs/flip#crossaxis) is<br>set to the value of the `noShift` property by default for interoperability<br>with the [`shift` middleware](https://floating-ui.com/docs/shift). |
| keep-open-on-select | boolean | false | By default, the dropdown is closed when an item is selected. This attribute will keep it open instead. Useful for<br>dropdowns that allow for multiple interactions. |
| no-flip | boolean | false | Disable Floating UI's<br>[`flip` middleware](https://floating-ui.com/docs/flip). |
| no-shift | boolean | false | Disable Floating UI's<br>[`shift` middleware](https://floating-ui.com/docs/shift). |
| offset-options | ((state: { x: number; y: number; initialPlacement: Placement; strategy: Strategy; platform: Platform; placement: Placement; middlewareData: MiddlewareData; rects: ElementRects; elements: Elements; }) => { crossAxis?: number \| undefined; alignmentAxis?: number \| null \| undefined; }) \| undefined \| { crossAxis?: number \| undefined; alignmentAxis?: number \| null \| undefined; } | | Options to pass to Floating UI's<br>[`offset` middleware](https://floating-ui.com/docs/offset).<br><br>The [`mainAxis` option](https://floating-ui.com/docs/offset#mainaxis) is<br>not supported. |
| placement | "bottom" \| "bottom-end" \| "bottom-start" \| "left" \| "left-end" \| "left-start" \| "right" \| "right-end" \| "right-start" \| "top" \| "top-end" \| "top-start" | 'bottom-start' | Where to place the dropdown relative to the `target`. |
| shift-options | undefined \| ({ padding?: Padding \| undefined; rootBoundary?: RootBoundary \| undefined; elementContext?: ElementContext \| undefined; altBoundary?: boolean \| undefined; boundary?: Boundary \| undefined; crossAxis?: boolean \| undefined; mainAxis?: boolean \| undefined; limiter?: { fn: (state: MiddlewareState) => Coords; options?: any; } \| undefined; }) | | Options to pass to Floating UI's<br>[`shift` middleware](https://floating-ui.com/docs/shift). |
| strategy | "absolute" \| "fixed" \| undefined | | The CSS position strategy to use. |
| target | (() => string \| ReferenceElement) \| Element \| VirtualElement \| string | | The trigger element that will trigger the dropdown. The target specified<br>can be any of the following:<br><br>- A CSS selector string<br>- A reference to an [`Element`][] or [Virtual Element][]<br>- A function returning a reference to an [`Element`][],<br>[Virtual Element][], or a CSS selector string<br><br>[`Element`]: https://developer.mozilla.org/docs/Web/API/Element<br>[Virtual Element]: https://floating-ui.com/docs/virtual-elements |

## Methods

| Method | Signature | Description |
| - | - | - |
| close | close() => Promise<void> | Closes the dropdown. |
| focusFirstItem | focusFirstItem() => Promise<void> | |
| show | show() => Promise<void> | Shows the dropdown. |
| updateGap | updateGap() => Promise<void> | Updates the gap between the dropdown and its target element. |

## Events

| Event | Detail | Description |
| - | - | - |
| qdsCancel | void | Emitted when the user instructs the browser that they wish to dismiss the<br>current open dropdown by pressing the `Esc` key.<br><br>When a dropdown is dismissed with the `Esc` key, both the `qdsCancel` and<br>`qdsClose` events are emitted. |
| qdsClose | void | Emitted when the dropdown is closed. |

## Slots

| Slot | Description |
| - | - |
| Content to display in the dropdown. | |