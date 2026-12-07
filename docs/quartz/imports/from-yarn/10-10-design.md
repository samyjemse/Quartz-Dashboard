---
# SPDX-FileCopyrightText: © 2024 Schneider Electric
#
# SPDX-License-Identifier: Apache-2.0

name:   ⤷ 1. Release the web libraries
about:        Template task to release the web libraries
title: 'Release the web libraries'
labels: Development
assignees: martensm
---

<!-- The web library is the first to release so that `semantic-release` determines the final version number for that release. This version number will then be used when releasing the Figma libraries and the documentation. -->

## Set up

- [ ] After creation, set this task status to _On hold_

## Review

- [ ] Set this task status to _Final review_
- [ ] Copy the [release checklist][] markdown block and paste it into a comment
      below
- [ ] Go through the checklist

## Release

- [ ] Merge the `next` branch into the `main` branch
- [ ] Once the CI finishes running, report the released version to the parent
      _Release epic task_ header
- [ ] Quickly check the release outputs: NPM packages, GitHub release with the
      release notes
- [ ] Close this task and move to the design release task

[release checklist]:
  https://github.com/quartzds/.github/blob/main/CONTRIBUTING.md#web-library
