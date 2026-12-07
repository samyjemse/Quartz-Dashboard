---
# SPDX-FileCopyrightText: © 2024 Schneider Electric
#
# SPDX-License-Identifier: Apache-2.0

name:   ⤷ 2. Release the Figma libraries
about:        Template task to release the Figma libraries
title: 'Release the Figma libraries'
labels: Design
assignees: quartz-fm
---

<!-- The web library release has defined the final version number. The Figma libraries can now be published under the same version number. -->

## Set up

- [ ] After creation, set this task status to _On hold_

## Prepare release

- [ ] Report the version number from the parent _Release epic task_ in the
      release notes reference component of the [_Internal utilities_][] library
- [ ] Publish the [_Internal utilities_][] library
- [ ] Update the release notes' instance in both themes of the _Core library_
      file
- [ ] Update the release notes' instance in the _Design templates_ file
- [ ] Merge individual component branches into the main branch

## Review

- [ ] Set this task status to _Final review_
- [ ] Copy the [release checklist][] markdown block and paste it into a comment
      below
- [ ] Go through the checklist

## Publish the library

- [ ] Double-check the list of changes that will be published
- [ ] Use the version number as the title
- [ ] Copy the release notes from the [_Internal utilities_][] library and paste
      them into the description
- [ ] Do publish

## Cascade updates

- [ ] Update the library in the _Design templates_ file
- [ ] Move the new component documentation from the _Core library_ file to the
      _Design templates_ file (cut and paste)
- [ ] Close this task and move to the documentation release task

[_internal utilities_]:
  https://www.figma.com/file/pq1YuBwJiLoAffX0iivEYo/quartz-open-%7C-%F0%9F%94%92-Internal-utilities-%7C-%F0%9F%9B%91-Not-for-production-use?t=K78wF1a3Tp8SPFvc-6
[release checklist]:
  https://github.com/quartzds/.github/blob/main/CONTRIBUTING.md#figma-library
