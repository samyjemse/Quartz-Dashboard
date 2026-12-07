---
# SPDX-FileCopyrightText: © 2024 Schneider Electric
#
# SPDX-License-Identifier: Apache-2.0

name:   ⤷ 3. Document a component
about:        Template task to document a component
title: 'Document the `qds-<name>` component'
labels: Documentation
assignees: quartz-fm
---

<!-- Document how to use that component on our website. -->

## Task setup

- [ ] After creating this task, transfer it to the [`quartzds.github.io`
      repository][]

## Page setup

- [ ] Create a page in the _Build > Quartz core > Components_ section
- [ ] Copy the definition from the documentation into the component header
      (which should itself come from [the MDN website][])

## _Usage_ section

**Voice principle**: [Use | Useful][]

- [ ] Introduce quickly the component, listing and linking to the _general
      component principles_
- [ ] [Embed a storybook preview][] for this component
- [ ] Create a subsection for every component property

### _Property_ subsection

- [ ] Quickly introduce the purpose of the property. Introduce UX good practices
      related to that property.
- [ ] Add _Do/Don't_ examples when relevant
- [ ] Add live code previews for the typical use cases with that property

## _Best practices_ section

**Voice principle**: [Use | Authoritative][]

This section lists the key practices to follow when using this component.

- [ ] Add a _Usability_ subsection listing if applicable
- [ ] Add an _Accessibility_ subsection listing if applicable
- [ ] Add a _Sustainability_ subsection listing if applicable
- [ ] Add a _Writing_ subsection listing if applicable

## _Component reference_ section

**Voice principle**: [Use | Useful][]

Use the `StencilApiTable` component to automatically fill the following tables:

- [ ] Properties
- [ ] Events
- [ ] Slots

## Peer review

- [ ] Copy the [review checklist][] markdown block and paste it into a comment
      below
- [ ] Set status to _Final review_ and assign this task to a peer
- [ ] Go through the checklist

When everything is okay, close this task.

[`quartzds.github.io` repository]:
  https://github.com/quartzds/quartzds.github.io/issues
[the MDN website]: https://developer.mozilla.org/en-US/docs/Web/HTML/Element
[embed a storybook preview]:
  https://github.com/quartzds/general/wiki/How-to-embed-a-specific-Storybook-component-page-into-Docusaurus-documentation
[use | authoritative]:
  https://github.com/quartzds/general/wiki/Tone-and-Voice-principles#authoritative-voice-formal-and-concise-1
[use | useful]:
  https://github.com/quartzds/general/wiki/Tone-and-Voice-principles#useful-voice-neutral-and-concise
[review checklist]:
  https://github.com/quartzds/.github/blob/main/CONTRIBUTING.md#simple-component1-documentation-checklist
