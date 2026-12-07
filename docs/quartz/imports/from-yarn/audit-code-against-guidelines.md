---
# SPDX-FileCopyrightText: © 2024 Schneider Electric
#
# SPDX-License-Identifier: Apache-2.0

name:   ⤷ 1. Design a component
about:        Template task to design a component
title: 'Design the `qds-<name>` component'
labels: Design
---

<!-- Design that component in Figma, involving community and following our internal best practices. -->

## Explore

- [ ] Search for good practices on reference websites
      (<https://www.nngroup.com/>, <https://uxdesign.cc/>, etc.)
- [ ] Ask our community how they're using this component and give examples
      (basic use case and edge cases)
- [ ] Select the _Design principles_ that will apply to this component (such as
      _design tokens abstractions_)

## Design in the Light theme _Core library_ file

- [ ] Create a branch dedicated to the new component
- [ ] Build the component on a dedicated page
- [ ] Create test frames inspired by the community use cases
- [ ] Share and ask for feedback from our community

## Completion

- [ ] Complete the design following the good practices from the [review
      checklist][]
- [ ] Clone the component and test frames in the Dark theme _Core library_ file
- [ ] Update the tokens in the Dark theme file
- [ ] Prepare design templates and property examples (will be moved to the
      _Design Templates_ file during release)

## Document

- [ ] Document the _Design principles_ specifications in the Light theme _Core
      library_ file
- [ ] Document the changes in the release notes reference component in the
      [_Internal utilities_][] library

## Peer review

- [ ] Copy the [review checklist][] markdown block and paste it into a comment
      below
- [ ] Set status to _Final review_ and assign this task to a peer
- [ ] Go through the checklist

When everything is okay, close this task.

[review checklist]:
  https://github.com/quartzds/.github/blob/main/CONTRIBUTING.md#simple-component1-figma-checklist
[_internal utilities_]:
  https://www.figma.com/file/pq1YuBwJiLoAffX0iivEYo/quartz-open-%7C-%F0%9F%94%92-Internal-utilities-%7C-%F0%9F%9B%91-Not-for-production-use?t=K78wF1a3Tp8SPFvc-6
