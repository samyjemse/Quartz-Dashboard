---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Writing for Quartz
sidebar_position: 60
toc_max_heading_level: 3

# Writing settings
intent: Grow
voice: Useful
tone: Neutral
density: Detailed
audience: Expert

# Content overview
summary:
  Guidelines for writing, editing, and reviewing Quartz documentation, including
  the writing model (intent, voice, tone, density, audience), workflow, and
  LLM-assisted review prompts.
answersTo:
  - What are the Schneider Electric General Writing Standards for Quartz?
  - What are the five layers of the Quartz writing model?
  - How do I define the intent, voice, tone, density, and audience for a Quartz
    page?
  - What is the workflow for writing or revising Quartz documentation?
  - How do I use the front matter to document writing settings in MDX files?
  - How can I use LLMs to review Quartz documentation?
  - What are the special components available for Quartz documentation?
  - How do I ensure consistency in Quartz documentation?
topics:
  - Writing guidelines
  - Documentation standards
  - Intent, voice, tone, density, audience
  - LLM-assisted review
  - Docusaurus components
  - MDX front matter
  - Writing workflow
---

import IconHeader from '@site/src/IconHeader'

<IconHeader icon="pen">

# Writing for Quartz

Use this section when you write, edit, or review Quartz documentation.

</IconHeader>

:::tip This section is for contributors

Use these guidelines to choose the right intent, voice, tone, density, and
audience level before you start writing.

:::

## Before you write

Start with the global [Schneider Electric General Writing
Standards][global-brand-guidelines]. Those standards remain the primary writing
baseline for Quartz documentation. This section does not replace them. It adds
the Quartz-specific layer that helps contributors make page-level decisions
about reader goal, voice, tone, level of detail, and audience fit.

Quartz also includes additional LLM-oriented guidance so AI tools can review and
improve documentation against the same standards. A reusable review prompt is
provided later on this page.

## The writing model

Quartz documentation uses five layers. Together, they define what a page should
do for the reader and how it should do it. The layers should be chosen in order:

- [**Intent**][guidelines-Intent]: defines what the user is aiming at.
- [**Voice**][guidelines-Voice]: defines the relationship with the reader.
- [**Tone**][guidelines-Tone]: adjusts the level of formality and distance.
- [**Density**][guidelines-Density]: controls pace and explanatory depth.
- [**Audience**][guidelines-Audience]: defines the assumed context and
  terminology.

See the [Writing guidelines][guidelines] page for a detailed description of each
layer.

## Writing workflow

Use this sequence when you create a new page or substantially revise an existing
one.

1. Review the global [Schneider Electric General Writing
   Standards][global-brand-guidelines] and then the [Quartz Writing
   guidelines][guidelines].
2. Decide what the page needs to do for the reader by choosing its intent,
   voice, tone, density, and audience. Set or update them in the front matter of
   the MDX file.
3. Draft or revise the content so the structure, wording, and depth match the
   selected settings.
4. Review the page against the checklist provided in the [Writing
   guidelines][guidelines] page.
5. Run an LLM-assisted review using the prompt below, together with any
   repository-specific LLM writing guidance available to your workflow.

### Defining page settings

That model is recorded in the front matter of each MDX page so the settings are
visible, reviewable, and configurable at page level. The front matter appears at
the top of the file, between `---` separators. A typical example looks like
this:

```yaml
title: My page title

intent: Use
voice: Useful
tone: Neutral
density: Concise
audience: Intermediate
```

These fields are not decorative metadata. They document the writing choices for
that page and make review easier for human contributors and LLM-assisted review
workflows.

### Typical LLM review prompt

Use the following prompt to ask an LLM to review a specific page against the
Quartz writing guidelines. The prompt does not need to be more detailed because
the LLM-specific guidance file provides the review instructions.

:::note

This prompt uses the LLM-specific guidelines provided in the documentation
sources. Do not forget to reference these guidelines in your prompt.

:::

```md
Review the following Quartz MDX page. Strictly follow the instructions provided
in the `/llms/writing-guidelines.md` file.
```

## Special components

This documentation website is built with [Docusaurus][]. It also includes custom
components that support common Quartz documentation patterns.

Use the [Docusaurus components][] page when you need detailed descriptions,
usage guidance, and examples for those components.

[global-brand-guidelines]: http://brand.se.com/content/general-writing-standards
[guidelines]: /contribute/writing-for-quartz/writing-guidelines/
[guidelines-Intent]: /contribute/writing-for-quartz/writing-guidelines/#intent
[guidelines-Voice]: /contribute/writing-for-quartz/writing-guidelines/#voice
[guidelines-Tone]: /contribute/writing-for-quartz/writing-guidelines/#tone
[guidelines-Density]: /contribute/writing-for-quartz/writing-guidelines/#density
[guidelines-Audience]:
  /contribute/writing-for-quartz/writing-guidelines/#audience
[Docusaurus]: https://docusaurus.io/
[Docusaurus components]: /contribute/writing-for-quartz/docusaurus-components/
