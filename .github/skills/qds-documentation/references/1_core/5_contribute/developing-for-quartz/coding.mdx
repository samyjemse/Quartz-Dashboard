---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Coding components

# Writing settings
intent: Use
voice: Authoritative
tone: Neutral
density: Detailed
audience: Expert

# Content overview
summary:
  Best practices and guidelines for coding Quartz components, covering API
  design, component structure, styling, accessibility, and code quality tools.
answersTo:
  - What are the best practices for coding Quartz components?
  - How do I design good APIs for Quartz components?
  - What are the supported web frameworks in Quartz?
  - How do I style Quartz components?
  - How do I ensure accessibility in Quartz components?
  - What are the coding conventions for Quartz components?
  - How do I use internal core components in Quartz?
  - What tools are used for code quality in Quartz?
topics:
  - Component coding
  - API design
  - Web frameworks
  - Styling components
  - Accessibility
  - Code quality
  - Internal components
  - Licensing
---

import stencilDocs from '@quartzds/core/docs.json'
import StencilApiTable from '@site/src/StencilApiTable'

Creating and **maintaining software libraries is difficult**, especially with an
open contribution model. We use several tools to help writing better code with
consistent naming and formatting.

:::important Pay attention to details

Because our libraries are used by thousands of developers, **every decision you
take has a huge impact**. Pay attention to details and make sure to follow the
best practices described on this page.

:::

## Supported web frameworks

The web ecosystem is constantly evolving, new frameworks and platforms appearing
every year.

Quartz strategy is to provide **standard web components** that will work with
every current and future web frameworks. Additional support for popular
frameworks is provided on a best-effort basis.

### Stencil.js for prism foundation libraries

**Prism foundation packages** all implement their components using the
[Stencil.js][stencil] library. Stencil generates native web components in a
library, as well as framework wrappers ([Angular][], [React][], [Vue][]) that
improve the developer experience in those frameworks.

With time, the foundation teams have mastered Stencil to optimize the generated
libraries, including [hydration][stencil-hydration] to support [SSR][].

### Facet libraries

To keep contribution easy for facet maintainers, we don't enforce using Stencil.

You can start contributing components only for the framework that is most used
among the projects consuming your facet. Then you can grow the supported
frameworks with the help of your community.

:::info Stencil is close to React

It's worth considering using it if you're already familiar with React. You will
save time on the long run.

:::

## Crafting good APIs

Most component properties are [specified upfront by the
designer][designer-define-apis], but you should also double-check the following
principles and ask your designer to make changes as necessary:

- be **as close as possible to native web components**' APIs
- be **consistent with the transversal system principles**

Then, make sure to follow the **naming translation** described in the
[Designer-Developer continuity][design-dev-continuity] page.

### Follow native web components APIs and behaviors

Use the [MDN documentation][mdn-components] as the best reference for checking
native web components properties and behaviors.

:::important Don't underestimate that step!

Beyond documenting the component APIs, the [MDN Documentation][mdn-components]
also provides invaluable advice on less-known features, limitations,
implementation traps, etc. This is a robust source to feed your component
documentation as well.

:::

### Be consistent with the transversal system principles

There are a few transversal concept that are reflected consistently in the API:

- [Importance][]: some components provide the **`importance`** property,
  accepting only these values: `subdued`, `standard` (default), `emphasized`.
- [Size][]: controls provide the **`size`** property, accepting only these
  values: `small`, `standard` (default), `large`.
- Some components are tied to the [Content hierarchy][content-hierarchy] and
  provide the following properties:
  - **`level`**, accepting the `main`, `panel`, `navigation`, `popup`, and
    `accessory` values
  - **`level`**, accepting the `root`(not always), `section` and `subsection`
    values

### Provide common native APIs

:::todo Needs input from dev leads

- Utility functions in code
- How to consume them in other modules

:::

### Make components accessible

:::todo Needs input from dev leads

- Utility functions in code
- How to consume them in other modules

:::

### Make components composable

(Borrowed from [Shoelace Best Practices][shoelace])

Components should be composable, meaning you can easily reuse them with and
within other components. This reduces the overall size of the library, expedites
feature development, and maintains a consistent user experience.

:::todo Needs input from dev leads

- Naming convention for nested components (e.g. tabbars, breadcrumbs, etc.)
- Implementation tips?

:::

### Boolean properties

(Borrowed from [Shoelace Best Practices][shoelace])

Boolean props should always default to false, otherwise there's no way for the
user to unset them using only attributes. To keep the API as friendly and
consistent as possible, use a property such as `noHeader` and a corresponding
kebab-case attribute such as `no-header`.

When naming boolean props that hide or disable things, prefix them with `no-`,
e.g. `no-spin-buttons` and avoid using other verbs such as `hide-` and
`disable-` for consistency.

## Coding components

### Component structure

:::todo Needs confirmation from dev leads

:::

(Borrowed from [Shoelace Best Practices][shoelace])

When authoring components, please try to follow the same structure and
conventions found in other components. Classes, for example, generally follow
this structure:

- Static properties/methods
- Private/public properties (that are not reactive)
- `@query` decorators
- `@state` decorators
- `@property` decorators
- [Lifecycle methods][stencil-lifecycle]
- Private methods
- `@watch` decorators
- Public methods
- The `render()` method

Please avoid using the `public` keyword for class fields. It's simply too
verbose when combined with decorators, property names, and arguments.

However, please **do add `private`** in front of any property or method that is
intended to be private.

### Conditional slots

:::todo Needs confirmation from dev leads

See
[Shoelace contributing page](https://shoelace.style/resources/contributing#conditional-slots)

:::

(Borrowed from [Shoelace Best Practices][shoelace])

When a component relies on the presence of slotted content to do something,
don't assume its initial state is permanent. Slotted content can be added or
removed any time and components must be aware of this.

### Emit only custom events

(Borrowed from [Shoelace Best Practices][shoelace])

Components must only emit custom events, and all custom events must start with
`qds` as a namespace. For example: `qdsChange`.

:::todo Needs input from dev leads

Why we should not override native events?

:::

### Change events emit only as a result of user input

(Borrowed from [Shoelace Best Practices][shoelace])

When change events are emitted by components, they should be named `qdsChange`
and they should only be emitted as a result of user input.

Programmatic changes, such as setting `el.value = '…'` should not result in a
change event being emitted. This is consistent with how native form controls
work.

### Use the `qds-icon` internal core component

Do not inline SVG icons inside components. If a component requires an icon, use
the internal `qds-icon` from the `@quartzds/core` library:

```tsx
<qds-icon
  aria-hidden="true"
  data-size={this.#computedSize}
  library="core"
  name="checked"
/>
```

Use the `library="core"` parameter to use the "core" library of mandatory icons,
instead of the default library (which has an unpredictable custom set of icons).

:::todo Needs input from dev leads

How to import `qds-icon` from facets libraries

:::

### Internal icons

Always use the `core` library for icons which are part of the component itself,
like the _check_ icon for a checkbox or _chevrons_ for dropdowns.

These internal icons must not be directly configurable by the user, but they may
change depending on the component state or other component parameters. This must
remain in the internal logic of the component.

:::todo

How to request a new icon in the core library?

:::

### Expand/collapse icons

(Borrowed from [Shoelace Best Practices][shoelace])

Create two slots called `expand-icon` and `collapse-icon` and render them both
in the DOM, using CSS to show/hide only one based on the current open state.
Avoid conditionally rendering them.

:::todo Needs confirmation from dev leads

:::

### Do not focus disabled components

(Borrowed from [Shoelace Best Practices][shoelace])

When an item within a keyboard navigable set is disabled (e.g. tabs, trees, menu
items, etc.), the disabled item should not receive focus via keyboard, click, or
tap. It should be skipped just like in operating system menus and in native HTML
form controls.

**There is no exception to this**. If a particular item requires focus for
assistive devices to provide a good user experience, the item should not be
disabled and, upon activation, it should inform the user why the respective
action cannot be completed.

## Styling components

### Do not add margin to components

Each component should have no margin to allow easy and precise positioning by
its parent container.

### Class names

All components use a [shadow DOM][shadow-dom], so styles are completely
encapsulated from the rest of the document. As a result, class names used inside
a component won't conflict with class names outside the component, so we're
**free to name them anything we want**.

:::todo Needs naming convention from dev leads

:::

### Set host display mode

(Borrowed from [Shoelace Best Practices][shoelace])

All components have a host element, which is a reference to the `<qds-*>`
element itself. Make sure to **always set the host element's display property**
to an appropriate value. When possible, use the same display mode than the
matching native web component.

```css
:host {
  display: block;
}
```

### Do not set styles on the host

(Borrowed from [Shoelace Best Practices][shoelace])

Aside from `display`, avoid setting styles on the host element when possible.
The reason for this is that styles applied to the host element are not
encapsulated. Instead, create a base element that wraps the component's
internals and style that instead.

### Do not use Tailwind in component libraries

Quartz provide an optional [Tailwind preset][tailwind-preset], but we don't want
to enforce our consumers to use [Tailwind][]. Do not add dependencies to
Tailwind in the component packages.

:::info Exception

You can use Tailwind with Quartz's preset to build the Storybook website of your
library.

:::

### Share common classes in a shared CSS file

You can share utilities in an internal `shared.css` stylesheet that you can use
in a component's stylesheets with the [`@import` at-rule][at-import] :

```css
@import url('../shared.css');
```

CSS files are optimized at build time, so only the classes actually used will be
kept in component bundles.

### Do not expose CSS custom properties

Quartz purpose is to implement a consistent brand expression. This is enforced
by the component properties specified by the designers.

Do not expose CSS custom properties that would allow consumers to tweak the
internal component styles.

:::info Exception

You can expose a few CSS custom properties to allow layout adjustments. For
example, a parent component may need to tweak its child components to support a
good responsive behavior.

:::

## Checking code quality

We use the following tools to help **writing good and consistent code** and
**monitor its quality**.

### Formatting code

Formatting involves two things:

- applying formatting rules to your code
- checking that all files follow the formatting rules

We use the following formatting tools:

- [Prettier][] to format most of the files, with a [custom configuration
  preset][prettier-preset]
- [Remark][] to format Markdown files, with a [custom configuration
  preset][remark-preset]
- [Retext][] (automatically run by Remark) to check natural language aspects,
  with a [custom configuration preset][retext-preset]

**Applying formatting rules** can be done in two ways:

- asking Visual Studio Code to [format the current file][vscode-formatting]
- globally by running the `yarn fix` script

**Checking formatting** is part of the [linting stage][linting].

### Linting code

[Linting][lint-wikipedia] refers to **static code analysis** used to flag
programming errors, bugs, stylistic errors and suspicious constructs.

We use the following linting tools:

- [ESLint][] for JavaScript/TypeScript, with a [custom configuration
  preset][eslint-preset]
- [Stylelint][] for CSS, with a [custom configuration preset][stylelint-preset]

They can be run in different ways:

- manually running the `yarn lint` script
- when the CI detects a Pull Request (or a push to a branch)
- when you commit, the [`pre-commit` hook][git-hooks] runs them on the _staged
  files only_.

### pre-commit hook

We use [husky][] to install a [`pre-commit` hook][git-hooks] that will use
[lint-staged][] to run linting and formatting checks **only on the staged
files** (which is much faster).

## Licensing assets

Because Quartz has different licensing models, we must properly indicate
copyright and licenses used in our assets:

- Ensure that **all assets have an explicit copyright notice** of the form:
  `© <YEAR> Schneider Electric`.
- Ensure that **all assets have an explicit license notice**, using the
  appropriate license (see the [Licensing principles][licensing-principles] page
  for details).
- Conform to the [REUSE][] specifications and use the associated tooling (see
  below).

### Tooling

We use [the `reuse` python tool][reuse-tool] to update and check copyright and
license across the entire system. See the [tutorial][reuse-tutorial] for
guidance on installation and usage.

### Adding copyright and licensing to files

Use the following commands to automatically inject the proper metadata in your
file headers.

- Single file (replace`<token>` elements with proper values):

  `reuse addheader --copyright="© <year> Schneider Electric" --license=<spdx-license> --copyright-style=spdx-symbol <files>`

- Entire folder

  `reuse addheader --copyright="© <year> Schneider Electric" --license=<spdx-license> --copyright-style=spdx-symbol --skip-unrecognised -r <folder>`

Of course, you can also copy and paste headers from existing files of the same
format.

### Adding copyright and licensing to an uncommentable file

Because not all files can be commented, you can provide a `REUSE.toml` file at
the root of your project to indicate licenses in bulk, as [explained in this FAQ
entry][reuse-toml].

Don't forget to add the licensing header to the `REUSE.toml` file itself:

{/* REUSE-IgnoreStart */}

```toml
# SPDX-FileCopyrightText: © <year> Schneider Electric
#
# SPDX-License-Identifier: <license>
```

{/* REUSE-IgnoreEnd */}

### Downloading license files

Running `reuse lint` will tell you if license files are missing.

Your repository should come with the license files already downloaded into the
`LICENSES` folder, but in case you have to update the license you use, you can
automatically download the missing license files using `reuse download --all`.

### Licensing static assets

Static assets may be downloaded by end-users (for example when browsing a cloud
app or a website), but not all of them can embed licensing information. This
section provides specific guidance for some file types.

#### SVG files

Quartz's [`icon-generator` tool][icon-generator] adds licensing information when
generating our icon libraries.

Manually add the following compact header to all other SVG files (logos,
illustrations, etc.):

```svg
<!-- SPDX-FileCopyrightText: © <year> Schneider Electric SPDX-License-Identifier: LicenseRef-Proprietary -->
```

#### Raster images

:::todo To be defined (never needed yet)

:::

## Appendix: internal core components

The core library provides a few hidden components that can be used by the other
Quartz libraries.

:::danger Internal use only

These components are meant to be **used only within the Quartz libraries**. **Do
not use them directly in a product** which uses Quartz.

:::

### `qds-icon`

:::todo Needs review and update from dev leads

- Quick intro
- How to size: icon size + touch area safe zone

:::

#### Properties

<StencilApiTable componentTag="qds-icon" category="props" data={stencilDocs} />

#### Events

<StencilApiTable componentTag="qds-icon" category="events" data={stencilDocs} />

### To be continued

:::todo Needs review and update from dev leads

:::

[stencil]: https://stenciljs.com/
[angular]: https://angular.io/
[react]: https://react.dev/
[vue]: https://vuejs.org/
[stencil-hydration]: https://stenciljs.com/docs/hydrate-app
[ssr]:
  https://stenciljs.com/docs/static-site-generation-server-side-rendering-ssr
[designer-define-apis]:
  #/contribute/designing-for-quartz/designing/#defining-component-properties
[design-dev-continuity]: /learn/system-foundations/design-dev-continuity/
[mdn-components]: https://developer.mozilla.org/en-US/docs/Web/HTML/Element
[importance]: /learn/design-essentials/importance/
[size]: /learn/design-essentials/controls/#size
[content-hierarchy]: /learn/design-essentials/content-hierarchy/
[shoelace]: https://shoelace.style/resources/contributing#best-practices
[stencil-lifecycle]: https://stenciljs.com/docs/component-lifecycle
[shadow-dom]:
  https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM
[tailwind-preset]: /build/installation/web-platform-setup#install-tailwind
[tailwind]: https://tailwindcss.com/
[at-import]: https://developer.mozilla.org/en-US/docs/Web/CSS/@import
[git-hooks]:
  https://git-scm.com/book/en/v2/Customizing-Git-Git-Hooks#_committing_workflow_hooks
[husky]: https://typicode.github.io/husky/
[lint-wikipedia]: https://en.wikipedia.org/wiki/Lint_(software)
[eslint]: https://eslint.org/
[eslint-preset]: https://github.com/quartzds/tooling/tree/next/packages/eslint
[stylelint]: https://stylelint.io/
[stylelint-preset]:
  https://github.com/quartzds/tooling/tree/next/packages/stylelint
[lint-staged]: https://github.com/lint-staged/lint-staged
[prettier]: https://prettier.io/
[prettier-preset]:
  https://github.com/quartzds/tooling/tree/next/packages/prettier
[remark]: https://github.com/remarkjs/remark
[remark-preset]:
  https://github.com/quartzds/tooling/tree/next/packages/remark-preset
[retext]: https://github.com/retextjs/retext
[retext-preset]:
  https://github.com/quartzds/tooling/tree/next/packages/retext-preset
[vscode-formatting]:
  https://code.visualstudio.com/docs/editor/codebasics#_formatting
[linting]: #linting
[licensing-principles]:
  #/contribute/contributor-onboarding/licensing-principles/
[reuse]: https://reuse.software/
[reuse-tool]: https://github.com/fsfe/reuse-tool
[reuse-tutorial]: https://reuse.software/tutorial/
[reuse-toml]: https://reuse.software/faq/#bulk-license
[icon-generator]: https://github.com/quartzds/icon-generator
