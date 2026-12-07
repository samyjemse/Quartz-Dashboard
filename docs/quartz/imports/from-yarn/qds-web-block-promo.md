---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Releasing Figma assets

# Writing settings
intent: Use
voice: Authoritative
tone: Neutral
density: Detailed
audience: Expert

# Content overview
summary:
  Guidelines for releasing Figma assets in Quartz, including the release
  lifecycle, best practices for production releases, and version management
  principles.
answersTo:
  - What is the release lifecycle for Figma assets in Quartz?
  - How do I release a production version of Figma assets?
  - How do I collect feedback from beta testers for Figma assets?
  - What are the best practices for releasing Figma assets in Quartz?
  - How do I announce a release of Figma assets?
  - What is the vertical release process in Quartz?
topics:
  - Figma releases
  - Release lifecycle
  - Production releases
  - Beta testing
  - Release announcements
  - Version management
---

Releasing Figma assets is the **second step** of the _[Vertical release
process][vertical-release]_ described in the [Version management
principles][versioning-principles] page.

:::note

Although understanding the Quartz Figma release process is interesting to all
designers, this page is primarily for library owners.

:::

## Making good releases

Releasing is a critical step in the lifecycle of your facet. As a repository
owner, you're in charge of delivering **predictable** and **reliable** updates:

- **predictable**: the list of changes is clearly documented so that your
  consumers know what to expect from it (new features, bug fixes, breaking
  changes).
- **reliable**: the update is actually doing what it pretends, not bringing
  unexpected changes or side effects.

To help with this, follow the [designing good practices][good-design] and the
instructions below.

### Where libraries are published

All assets consumed by designers are located in the [Quartz Design
System][figma-qds] team space under the _⚡️ Libraries_ project. This includes:

- the universal [_core_ library][figma-core-lib]
- the [_websites prism_][figma-websites-lib] and _applications prism_ (yet to
  come) foundations libraries
- additional _facet libraries_ (including yours)
- the global [Templates][figma-templates] file, showcasing everything that's
  available in the system

## Release lifecycle

Follow these steps to ensure a good designer experience to your consumers when
they will update your packages:

1. Collect feedback from beta testers
2. Make any necessary fixes and release a new beta version
3. Mark the branch as ready for implementation
4. When stable, [release a production version][release-prod]
5. Continue the [vertical release process][vertical-release]

:::rule Don't release Figma assets before code

Because it's the [code release][releasing-dev] which defines the proper version
number, Figma release must happen **after**.

:::

### Release a production version

Once the preview packages on the next branch have been tested and validated, you
can merge the `next` branch into the `main` branch.

Only the repository owners are allowed to push to the `next` and `main`
branches. Because you checked the quality of the contribution in the beta stage,
you don't need to create a Pull Request for that merge.

:::faq How often to release production versions?

The scope and frequency of production releases is up to your team. We recommend
releasing often; that's why we automated the process using `semantic-release`.

:::

:::todo

Review the "you don't need to create a Pull Request for merging into main"
assumption with dev leads

:::

The CI workflow is going through the same steps as the beta stage, with the
following differences:

- it creates a **production version** (following the [Semantic
  versioning][semver] rules)
- it publishes the package with the `latest` npm tag.

### Announce the release

:::todo

- Who/where to announce
- Announcement template

:::

## An example release history

The following Git diagram shows an example release history using
`semantic-release` with the custom Quartz preset:

```mermaid
gitGraph
accTitle: Example of a release history involving several branches, beta and production releases.

commit id:" " tag:"1.0.0"
  branch next
  commit id:"  "
    branch feat/123-foo-syntax
    commit id:"chore: update dependencies"
    commit id:"feat: support the Foo syntax"
    commit id:"build: lint the Foo syntax"
  checkout next
  merge feat/123-foo-syntax tag:"1.1.0-beta.1"
checkout main
merge next tag:"1.1.0"
  checkout next
    branch fix/456-bar-syntax-bug
    commit id:"fix: bar syntax error"
    commit id:"docs: update bar parser diagram"
  checkout next
  merge fix/456-bar-syntax-bug tag:"1.1.1-beta.1"
checkout main
merge next tag:"1.1.1"
  checkout next
    branch feat/789-button-tooltip
    commit id:"feat(button)!: show tooltip when truncated"
  checkout next
  merge feat/789-button-tooltip tag:"2.0.0-beta.1"
checkout main
merge next tag:"2.0.0"
```

You can see typical release and versioning scenarios:

1. The `feat/123-foo-syntax` branch is adding a new feature, so the next version
   would be `1.1.0`
   - As it is merged into the `next` branch, a `1.1.0-beta.1` beta version is
     released.
   - Then, the `next` branch is merged into `main`, which releases the `1.1.0`
     production version.

2. The `fix/456-bar-syntax-bug` branch is fixing a bug, so the next version
   would be `1.1.1`.
   - As it is merged into the `next` branch, a `1.1.0-beta.1` beta version is
     released.
   - Then, the `next` branch is merged into `main`, which releases the `1.1.1`
     production version.

3. Finally, the `feat/789-button-tooltip` branch is adding a new feature, but it
   is also introducing breaking changes (as depicted by the exclamation mark `!`
   near the commit type), so the next version would be `2.0.0`.
   - As it is merged into the `next` branch, a `2.0.0-beta.1` beta version is
     released.
   - Then, the `next` branch is merged into `main`, which releases the `2.0.0`
     production version.

[vertical-release]:
  #/contribute/contributor-onboarding/versioning-principles/#making-a-release
[versioning-principles]:
  #/contribute/contributor-onboarding/versioning-principles/
[releasing-dev]: #/contribute/developing-for-quartz/releasing/
[good-design]: #/contribute/designing-for-quartz/designing/
[figma-qds]:
  https://www.figma.com/files/885557049779989537/team/886175936902639334
[figma-core-lib]:
  https://www.figma.com/design/OP90NilP7NXNvaUt0v7E9T/quartz-open-%7C-1.0-beta-%7C-Library?m=auto
[figma-websites-lib]:
  https://www.figma.com/design/slpqTi2oOvoIvOpSoDIWQE/quartz-open-%7C-%F0%9F%A7%AA-Websites-%7C-1.2-alpha?m=auto
[figma-templates]:
  https://www.figma.com/design/89AEdkkQFdJ7Zcy2EoBxMa/quartz-open-%7C-1.0-beta-%7C-Templates?m=auto
[release-prod]: #release-a-production-version
[semver]: /contribute/developing-for-quartz/versioning/#semantic-versioning/
