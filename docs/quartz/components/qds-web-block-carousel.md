---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Versioning Figma assets

# Writing settings
intent: Use
voice: Authoritative
tone: Neutral
density: Detailed
audience: Expert

# Content overview
summary:
  Guidelines for versioning Figma assets in Quartz, including the contribution
  lifecycle, branching, feedback collection, review requests, and handoff to
  developers.
answersTo:
  - What are the general versioning principles for Quartz?
  - How do I create a branch in Figma for Quartz contributions?
  - How do I merge updates from the main Figma file into my branch?
  - How can I collect feedback from beta testers in Figma?
  - How do I request a review for my Figma branch?
  - How do I flag changes as ready for development in Figma?
  - What is the handoff process for developers in Quartz?
topics:
  - Figma versioning
  - Branching
  - Feedback collection
  - Review process
  - Handoff to developers
  - Contribution lifecycle
  - Design systems
---

**Quartz is a long-lived product**, people will come and go. Keeping **a clean
history of work is crucial** to help future maintainers of Quartz understand
what was done and why.

Start by reading and understanding the [General versioning
principles][general-versioning], as they apply to all the assets of the system.

:::important Learn Figma branching before anything

As a designer, you may not be familiar with branching in Figma. This
[introductory video][branching-intro] gives a good overview.

:::

## Contribution lifecycle

Library owners are in charge of maintaining a good level of quality in the
library. We follow the [Figma branching best practices][branching-best-pratice]
is the recommended way of keeping the library stable while new features are
being designed and built.

Making changes to the library (or the [global templates file][global-templates])
requires to follow specific steps in order:

1. **[Create a branch][create-branch]** when you start working on a task
2. While **[designing][]** in your branch, regularly **[merge updates from the
   main file][update-from-main]**
3. **[Collect early feedback][collect-feedback]** from beta testers
4. **[Request a review][request-review]** from the library owners for final
   validation
5. When everything is fine, flag your changes as **[ready for
   dev][flag-dev-ready]**
6. **[Handoff to the developer][dev-handoff]** who will implement your designs.

:::tip Production release will come later

The library owners will [release your changes][releasing] in the library and the
global templates file **only when all design, dev and docs are ready**. See the
[general versioning principles][general-versioning] for details.

:::

### Create a branch

Because only library owners have write access to the library or templates file,
you must first **[create a new branch][create-branch-docs]** using a consistent
[branch naming convention][branch-naming].

### Get updates from the main file

While you're [designing][] in your branch, you will be notified that updates
from the main file are available. You should [merge these changes in your
branch][get-main-updates] as often as necessary. This will make the final review
of your changes faster for the library owners.

### Collect feedback from beta testers

Unfortunately, Figma does not publishing several versions of the same library,
meaning **you can't release a beta version** of the changes in a branch.

To let your early consumers test your changes, you have two options:

1. let your testers copy the new components from your branch and paste them in
   their design files
2. create a testing space in your library branch where your testers will paste
   their designs

Both options are fine, but be aware that in the second case, you have to grant
write access to your branch. Testers could accidentally make changes and break
your components. This can be reverted thanks to Figma history, but can sometimes
be painful to detect and fix.

:::tip This beta stage is precious to improve production release quality

Don't overlook beta testing. Requesting early feedback will help you catch
issues you may have missed despite your best efforts.

Your production releases will be **more reliable and predictable**.

:::

### Request a review

You should [request a review][figma-request-review] of your branch to the
library owners before sharing your designs with developers. The owners may
suggest fine-grained changes like API names, using a more appropriate design
token, etc.

### Flag changes as _ready for dev_

When your changes are ready for handoff, [flag them as _Ready for
dev_][figma-flag-dev-ready] in Figma. This will help developers quickly
identifying what they need to implement.

:::tip Use sections to flag content ready for dev

Although you can flag components or frames, sections are given a higher priority
in the Dev mode UI.

:::

### Hand off to developers

:::todo

The handoff process in detail:

- Preparing with annotations
- Handoff meeting with the list of topics to share

:::

:::success

You contributed a clean set of changes to the legacy of the project! The library
owners will [merge and publish your changes][releasing] in the next release.

:::

[general-versioning]: #/contribute/contributor-onboarding/versioning-principles
[branching-intro]: https://youtu.be/tbNCGEC2G1E
[branching-best-pratice]:
  https://www.figma.com/best-practices/branching-in-figma/
[create-branch]: #create-a-branch
[designing]: #/contribute/designing-for-quartz/designing/
[global-templates]:
  https://www.figma.com/design/89AEdkkQFdJ7Zcy2EoBxMa/quartz-open-%7C-1.0-beta-%7C-Templates?m=auto
[update-from-main]: #get-updates-from-the-main-file
[collect-feedback]: #collect-feedback-from-beta-testers
[request-review]: #request-a-review
[flag-dev-ready]: #flag-changes-as-ready-for-dev
[dev-handoff]: #hand-off-to-developers
[create-branch-docs]:
  https://help.figma.com/hc/en-us/articles/360063144053-Guide-to-branching#create
[branch-naming]: #/contribute/designing-for-quartz/naming-conventions/#branches
[get-main-updates]:
  https://help.figma.com/hc/en-us/articles/5665728006423-Get-updates-from-main-files
[figma-request-review]:
  https://help.figma.com/hc/en-us/articles/5691414603543-Request-a-branch-review
[figma-flag-dev-ready]:
  https://help.figma.com/hc/en-us/articles/9771500257687-Organize-your-canvas-with-sections#h_01HHN2CDAMSCQ3XVSEA2JYSEQJ
[releasing]: /contribute/designing-for-quartz/releasing/
