---
# SPDX-FileCopyrightText: © 2024 Schneider Electric
#
# SPDX-License-Identifier: Apache-2.0

name: 📦 Core library release
about: Task template to plan a proper core library release
title: '📦 Release the _name_ milestone'
labels: Product management
assignees: quartz-fm
---

<!-- Follow these steps to prepare a robust release, with a predictable impact for our users. -->

## Epics in this release

- #epic-task-id

**RELEASED VERSION**: _To be completed after web libraries release_

## Set up the milestone

- [ ] Create the milestone in the `core` repository, properly documenting its
      scope and target release date
- [ ] Clone the milestone in related repositories (website, tokens, etc.)
- [ ] Update filters in the
      [_Next milestone_ tabs](https://github.com/orgs/quartzds/projects/8/views/11)
      from the _Core library_ project board

## Set up the release tasks

- [ ] Create the [_Web library release_ subtask][] and report its id in the
      _Release tasks_ section below
- [ ] Create the [_Figma library release_ subtask][] and report its id in the
      _Release tasks_ section below
- [ ] Create the [_Documentation release_ subtask][] and report its id in the
      _Release tasks_ section below
- [ ] Create the [_Release announcement_ subtask][] and report its id in the
      _Release tasks_ section below

## Implement the epics

- [ ] Set all the release tasks _On hold_ while the epics are implemented

## Prepare the release

- [ ] One week before the target date, stop any ongoing work. Postpone the open
      tasks to the next milestone.
- [ ] Run the release tasks in order

## Release tasks (in order)

- [ ] #web-release-task-id
- [ ] #figma-release-task-id
- [ ] #doc-release-task-id
- [ ] #announcement-task-id

[_web library release_ subtask]:
  https://github.com/quartzds/core-foundations/issues/new?assignees=martensm&labels=Development&template=100-10-web-library-release.md&title=Release+the+web+libraries
[_figma library release_ subtask]:
  https://github.com/quartzds/core-foundations/issues/new?assignees=jamesconnollyse&labels=Design&template=100-20-figma-library-release.md&title=Release+the+Figma+libraries
[_documentation release_ subtask]:
  https://github.com/quartzds/core-foundations/issues/new?assignees=quartz-fm&labels=Documentation&template=100-30-documentation-release.md&title=Release+the+documentation+website
[_release announcement_ subtask]:
  https://github.com/quartzds/core-foundations/issues/new?assignees=quartz-fm&labels=Community+management&template=100-90-announcement.md&title=Announce+the+release
