---
# SPDX-FileCopyrightText: © 2024 Schneider Electric
#
# SPDX-License-Identifier: Apache-2.0

name:   ⤷ 3. Release the documentation
about:        Template task to release the documentation
title: 'Release the documentation website'
labels: Documentation
assignees: quartz-fm
---

<!-- After releasing the Web library and the Figma libraries, the documentation can finally be released. -->

## Set up

- [ ] After creation, set this task status to _On hold_

## Review

- [ ] Set this task status to _Final review_
- [ ] Copy the [release checklist][] markdown block and paste it into a comment
      below
- [ ] Go through the checklist

## Prepare release on GitHub Cloud

- [ ] On the `next` branch, create a version archive in Docusaurus:
      `yarn docusaurus docs:version X.Y.0`
- [ ] Check the CI tests passes
- [ ] Merge both release notes from development & design

## Release on GitHub Cloud

- [ ] Merge the `next` branch into the `main` branch

## Check the release on GitHub Enterprise

- [ ] Go to the [_Actions_ page][] of the internal GitHub Enterprise repository
- [ ] Manually trigger the [`Sync public website contents from GitHub Cloud`
      workflow][]
- [ ] Check that the [`CI - Internal website` workflow][] is automatically
      triggered, or manually trigger it
- [ ] Check that the internal website is properly republished
- [ ] Close this task and move to the announcement release task

[release checklist]:
  https://github.com/quartzds/.github/blob/main/CONTRIBUTING.md#documentation
[_Actions_ page]:
  https://github.schneider-electric.com/quartzds/quartzds.github.io/actions
[`Sync public website contents from GitHub Cloud` workflow]:
  https://github.schneider-electric.com/quartzds/quartzds.github.io/actions/workflows/cloud-sync.yml
[`CI - Internal website` workflow]:
  https://github.schneider-electric.com/quartzds/quartzds.github.io/actions/workflows/ci-internal.yml
