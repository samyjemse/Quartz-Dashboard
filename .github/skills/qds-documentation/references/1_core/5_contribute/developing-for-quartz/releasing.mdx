---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Releasing code

# Writing settings
intent: Use
voice: Authoritative
tone: Neutral
density: Detailed
audience: Expert

# Content overview
summary:
  A detailed guide on releasing code in Quartz, including the release lifecycle,
  semantic-release automation, npm tags, beta and production releases, and best
  practices for ensuring predictable and reliable updates.
answersTo:
  - What is the release lifecycle for code in Quartz, and how does it work?
  - How do I release a beta version of code in Quartz?
  - How do I release a production version of code in Quartz?
  - How does semantic-release automate releases in Quartz?
  - What are npm tags, and how are they used in Quartz?
  - How do I collect feedback from early testers for Quartz releases?
  - What is the vertical release process in Quartz, and how does it relate to
    code releases?
  - How do I announce a Quartz release to consumers?
  - What are the best practices for making predictable and reliable Quartz
    releases?
  - How does the Quartz semantic-release preset work?
topics:
  - Code releases
  - Release lifecycle
  - Semantic-release
  - NPM tags
  - Beta releases
  - Production releases
  - Release automation
  - GitHub Actions
  - Versioning
  - Changelog generation
---

Releasing code libraries is the **first step** of the _[Vertical release
process][vertical-release]_ described in the [Version management
principles][versioning-principles] page.

:::note

Although understanding the Quartz code release process is interesting to all
developers, this page is primarily for repository owners.

:::

## Making good releases

Releasing is a critical step in the lifecycle of your facet. As a repository
owner, you're in charge of delivering **predictable** and **reliable** updates:

- **predictable**: the list of changes is clearly documented so that your
  consumers know what to expect from it (new features, bug fixes, breaking
  changes).
- **reliable**: the update is actually doing what it pretends, not bringing
  unexpected changes or side effects.

To support this, in addition to [writing good code][good-code], we use the
[`semantic-release` tool][semantic-release] in our CI to **automate the
release**.

### Where packages are published

Packages are published to several registries [depending on the
license][licensing-principles] they use in their `package.json` file. The
following table shows in which registries the packages are published for each
license used in Quartz:

| License                | Public [NPM registry][npm-public] | Quartz's private [GitHub Packages][github-packages] | Schneider Electric internal registry |
| ---------------------- | --------------------------------- | --------------------------------------------------- | ------------------------------------ |
| **Private**            | ❌                                | ✅                                                  | ✅                                   |
| _Apache 2.0_           | ✅                                | ✅                                                  | ✅                                   |
| _Creative Commons 4.0_ | ✅                                | ✅                                                  | ✅                                   |

This logic is included in the [Quartz `semantic-release`
preset][semantic-release-preset] (see further).

:::info All packages are released under the `@quartzds` scope

All registries use the `@quartzds` scope to host the Quartz packages. See the
[Naming conventions][naming-conventions] page for detailed naming rules.

:::

### How semantic-release works

> `semantic-release` uses the commit messages to **determine the consumer
> impact** of changes in the codebase. Following [formalized conventions for
> commit messages][conventional-commits], `semantic-release` automatically
> **determines the next semantic version number**, **generates a changelog** and
> **publishes the release**.

— Excerpt from the [`semantic-release`][semantic-release] documentation

The workflows in [GitHub Actions][github-actions] are configured to execute the
following jobs:

1. Run the **linting**, **testing** and **build** steps
2. Run `semantic-release` in `--dry-mode` to check the release will go fine
   without actually pushing packages into the wild
3. Run `semantic-release` (only on the `next` and `main` branches) to:
   - compute and update the version number in your `package.json` file

- generate and update the release notes in the `CHANGELOG.md` file
- publish the packages with the `next` or `latest` npm tag on the appropriate
  registries

### Quartz preset for semantic-release

To ease and standardize the automated releases, Quartz provides a
[`semantic-release` preset][semantic-release-preset]. This preset is included in
your `package.json` and provides the specific rules and configurations for
Quartz:

- the commit types, as described in the [Conventional commits
  section][conventional-commits] of the Versioning page
- the target registries based on the license declared in the `license` field of
  the `package.json` file
- the numbering rules (including the `-beta.X` suffix)
- which [npm tag][npm-tags] to apply depending on the branch
- and other configuration details

### About npm tags

**[npm tags][npm-tags]** can be used to provide an **alias** instead of version
numbers.

A tag can be used when installing packages as a reference to a version instead
of using a specific version number:

```shell
npm install @quartzds/<name>@<tag>`
```

By default, the `latest` tag is used by npm to identify the current version of a
package, and `npm install <pkg>` (without any `@<version>` or `@<tag>`
specifier) installs the latest tag.

Quartz uses the following tags:

- `next`: the **latest beta** release of a package
- `latest`: the **latest production** release of a package

## Release lifecycle

Follow these steps to ensure a good developer experience to your consumers when
they will update your packages:

1. [Release a beta version][release-beta]
2. [Collect feedback][collect-feedback] from early testers
3. Make any necessary fixes and release a new beta version
4. When stable, [release a production version][release-prod]
5. Continue the [vertical release process][vertical-release]

### Release a beta version

As explained in the [Versioning][] page, contributed Pull Requests (PRs) should
first be merged into the `next` branch.

:::todo

Elaborate

:::

### Collect feedback from early testers

Once this beta release is done, you should **notify your consumers** (reporters
of a bug, pilot projects for new features) and **ask them to test** the update.

:::tip This beta stage is precious to improve production release quality

Don't overlook beta releases. Requesting early feedback will help you catch
issues you may have missed despite your best efforts during development.

Your production releases will be **more reliable and predictable**.

:::

### Release a production version

Once the preview packages on the next branch have been tested and validated, you
can merge the `next` branch into the `main` branch.

Only the repository owners are allowed to push to the `next` and `main`
branches. Because you checked the quality of the contribution in the beta stage,
you don't need to create a Pull Request for that merge.

:::tip How often to release production versions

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
[good-code]: /contribute/developing-for-quartz/coding/
[semantic-release]: https://semantic-release.gitbook.io/semantic-release
[licensing-principles]:
  #/contribute/contributor-onboarding/licensing-principles/
[npm-public]: https://www.npmjs.com/
[github-packages]: https://docs.github.com/en/packages
[naming-conventions]: /contribute/developing-for-quartz/naming-conventions/
[github-actions]:
  https://docs.github.com/en/actions/about-github-actions/understanding-github-actions
[npm-tags]: https://docs.npmjs.com/cli/v10/commands/npm-dist-tag#purpose
[semantic-release-preset]:
  https://github.com/quartzds/tooling/tree/next/packages/semantic-release
[conventional-commits]:
  /contribute/developing-for-quartz/versioning/#conventional-commits
[release-beta]: #release-a-beta-version
[collect-feedback]: #collect-early-feedback
[release-prod]: #release-a-production-version
[versioning]: /contribute/developing-for-quartz/versioning/
[semver]: /contribute/developing-for-quartz/versioning/#semantic-versioning/
