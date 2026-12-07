---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Components

# Writing settings
intent: Use
voice: Useful
tone: Neutral
density: Concise
audience: Beginner

# Content overview
summary:
  This page explains how to use Quartz components in Figma and code. It covers
  adding components in Figma, working with attributes, properties, events,
  methods, and slots, and handling differences from native HTML elements. It
  also provides guidance on waiting for components to load and enabling code
  completion in editors like Visual Studio Code.
answersTo:
  - How do I add Quartz components in Figma?
  - How do I use attributes and properties with Quartz components in code?
  - How do I handle events and methods for Quartz components?
  - What are slots in Quartz components, and how do I use them?
  - How do Quartz components differ from native HTML elements?
  - How do I prevent Flash of Undefined Custom Elements (FOUCE) when loading
    Quartz components?
  - How do I enable code completion for Quartz components in Visual Studio Code?
topics:
  - Adding components in Figma
  - Attributes and properties in Quartz components
  - Events and methods in Quartz components
  - Slots in Quartz components
  - Differences from native HTML elements
  - Preventing FOUCE (Flash of Undefined Custom Elements)
  - Code completion for Quartz components
---

import IconHeader from '@site/src/IconHeader'

import {
  Angular,
  PagePlatformSelector,
  PlatformFilter,
  Reactt,
  Vue,
  WebComponents,
} from '@site/src/PlatformFilter'

<IconHeader icon="boxes-short-tall">

# Components

Essential building blocks of your user interface.

<PagePlatformSelector />

</IconHeader>

## In Figma

First, check the [Figma setup guide][figma-setup] to enable the Quartz component
libraries in your file.

### Add components

Press ` Shift ` + ` I ` to search for components in the "Actions" panel without
losing your flow:

<figure>

![](./figma-add-component-actions-panel.webp)

<figcaption>Searching for a Button component in the "Actions" panel.</figcaption>
</figure>

Alternatively, use the "Assets" side panel and search for your component:

<figure>

![](./figma-add-component-assets-panel.webp)

<figcaption>Searching for a Button component in the "Assets" panel.</figcaption>
</figure>

Finally, drag and drop your selection to the canvas.

### Standard properties

See [Figma documentation][figma-props] to learn the basics.

#### Naming conventions

:::todo

Guidance for naming conventions in Figma is in progress.

:::

#### Icon properties

:::todo

Guidance for icon properties will be added here.

:::

#### Optional properties

:::todo

Guidance for optional properties, including icon toggles, will be added here.

:::

### Slots

:::soon

Figma just released the official _Slots_ feature. We're currently migrating our
components. We will provide guidance here when everything is ready.

:::

## In code

First, see the [Development setup guide][dev-setup] to install the component
libraries to use in your project.

Quartz components are standard [custom elements][]. If you're new to custom
elements, often referred to as "web components", this section introduces the
basics of using them.

### Attributes and properties

:::note Reminder

_Attributes_ are the key/value pairs added to the HTML element tag. For example,
`<qds-component attribute="value"></qds-component>`

_Properties_ are set through the JavaScript on the object representation of the
HTML tags.

:::

Many components have properties that can be set using attributes. For example,
setting attributes to a button element:

```html
<qds-button size="small" text="Click me"></qds-button>
```

is equivalent to:

```js
const myQdsButton = new QdsButton()
myQdsButton.size = 'small'
myQdsButton.text = 'Click me'
```

Some properties are boolean, so they only have true/false values. To activate a
boolean property, add the corresponding attribute without a value:

```html
<qds-button disabled text="Click me"></qds-button>
```

which is equivalent to:

```js
const myQdsButton = new QdsButton()
myQdsButton.disabled = true
myQdsButton.text = 'Click me'
```

Refer to a component's documentation for a complete list of its properties.

<PlatformFilter>

<WebComponents>

:::important Don't use self-closing tags!

Custom elements cannot have self-closing tags. Similar to `<script>` and
`<textarea>`, you must always include the full closing tag.

```html
<!-- Don't do this -->
<qds-input />

<!-- Always do this -->
<qds-input></qds-input>
```

:::

</WebComponents>

</PlatformFilter>

### Events

You can listen for standard events such as `click`, `mouseover`, etc. as you
normally would. However, it's important to note that many events emitted within
a component's shadow root will be [retargeted][] to the host element. This may
result in, for example, multiple `click` handlers executing even if the user
clicks just once. Furthermore, `event.target` will point to the host element,
making things even more confusing.

As a result, you should almost always listen for custom events instead. For
example, instead of listening to `click` to determine when a `<qds-checkbox>`
gets toggled, listen to `qdsChange`:

```html
<qds-checkbox text="Check me"></qds-checkbox>

<script>
  const checkbox = document.querySelector('qds-checkbox')
  checkbox.addEventListener('qdsChange', (event) => {
    console.log(event.target.checked ? 'checked' : 'not checked')
  })
</script>
```

All custom events are prefixed with `qds` to prevent collisions with standard
events and other libraries. Refer to a component's documentation for a complete
list of its custom events.

### Methods

Some components have methods you can call to trigger various behaviors. For
example, you can set focus on a Quartz button using the `focus()` method:

```html
<qds-button></qds-button>

<script>
  const button = document.querySelector('qds-button')
  button.focus()
</script>
```

Refer to a component's documentation for a complete list of its methods and
their arguments.

### Slots

Some components use slots to accept content inside of them. The most common slot
is the _default_ slot, which includes any content inside the component that
doesn't have a `slot` attribute.

For example, a title's default slot is used to populate its text:

```html
<qds-title>Title text</qds-title>
```

Refer to a component's documentation for a complete list of available slots.

## Differences from native elements

You might expect similarly named elements to share the same API as native
elements. Quartz makes its best effort to do this, but it will not always be
able to. Quartz components **are not** designed to be one-to-one replacements
for their HTML counterparts.

For example, `<input>` and `<qds-input>` both have a `size` attribute, but it
does different things. The former controls the width of the field based on the
type of the input and the latter controls the input's height.

:::important Don't make assumptions about a component's API!

To prevent unexpected behaviors, please **take the time to review the
documentation** and make sure you understand what each attribute, property,
method, and event is intended to do.

:::

## Waiting for components to load

Web components are registered with JavaScript, so depending on how and when you
load Quartz, you may notice a [Flash of Undefined Custom Elements (FOUCE)][]
when the page loads. There are a couple of ways to prevent this, both of which
are described in the linked article.

One option is to use the [`:defined`][] CSS pseudo-class to "hide" custom
elements that have not been registered yet. You can scope it to specific tags,
or hide all undefined custom elements as shown below:

```css
:not(:defined) {
  visibility: hidden;
}
```

As soon as a custom element is registered, it will immediately appear with all
of its styles, effectively eliminating FOUCE. Note the use of
`visibility: hidden` instead of `display: none` to reduce shifting as elements
are registered. The drawback to this approach is that custom elements can
potentially appear one by one instead of all at the same time.

Another option is to use [`customElements.whenDefined()`][], which returns a
promise that resolves when the specified element gets registered. You'll
probably want to use it with [`Promise.allSettled()`][] in case an element fails
to load for some reason.

A clever way to use this method is to hide the `<body>` with `opacity: 0` and
add a class that fades it in as soon as all your custom elements are defined:

```html
<style>
  body {
    opacity: 0;
  }

  body.ready {
    opacity: 1;
    transition: 0.25s opacity;
  }
</style>

<script type="module">
  await Promise.allSettled([
    customElements.whenDefined('qds-button'),
    customElements.whenDefined('qds-input'),
    customElements.whenDefined('qds-title'),
  ])

  // Button, input, and title are registered now! Add
  // the `ready` class so the UI fades in.
  document.body.classList.add('ready')
</script>
```

## Code Completion

### Visual Studio Code

Quartz ships with a file called `vscode.html-custom-data.json` that can be used
to describe its custom elements to Visual Studio Code. This enables code
completion for Quartz components (also known as "code hinting" or
"IntelliSense"). To enable it, you need to tell Visual Studio Code where the
file is.

1. [Install Quartz locally][dev-setup]
2. If it doesn't already exist, create a directory called `.vscode` at the root
   of your project
3. If it doesn't already exist, create a file inside that folder called
   `settings.json`
4. Add the following to the file:

```json
{
  "html.customData": [
    "./node_modules/@quartzds/core/dist/vscode.html-custom-data.json"
  ]
}
```

If `settings.json` already exists, you only need to add the above line to the
root of the object.

:::note

You may need to restart Visual Studio Code for the changes to take effect.

:::

### Other Editors

Most popular editors support custom code completion with a bit of configuration.
Please [submit a feature request][] for your editor of choice. PRs are also
welcome!

[figma-setup]: /build/installation/figma-setup/
[figma-props]:
  https://help.figma.com/hc/en-us/articles/5579474826519-Explore-component-properties
[dev-setup]: /build/installation/web-platform-setup/
[custom elements]:
  https://developer.mozilla.org/docs/Web/Web_Components/Using_custom_elements
[retargeted]: https://dom.spec.whatwg.org/#retarget
[Flash of Undefined Custom Elements (FOUCE)]:
  https://www.abeautifulsite.net/posts/flash-of-undefined-custom-elements/
[`:defined`]: https://developer.mozilla.org/docs/Web/CSS/:defined
[`customElements.whenDefined()`]:
  https://developer.mozilla.org/docs/Web/API/CustomElementRegistry/whenDefined
[`Promise.allSettled()`]:
  https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled
[submit a feature request]:
  https://github.com/quartzds/core-foundations/issues/new
