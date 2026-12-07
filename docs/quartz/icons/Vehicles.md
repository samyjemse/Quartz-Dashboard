---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

intent: Discover

voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience
---

import { TwoCols } from '@site/src/Columns'
import { Careful, Do, Dont, Example } from '@site/src/DoDont'
import StorybookComponentPreview from '@site/src/StorybookComponentPreview'

> The text area component allows users to enter long-form, multi-line text,
> making it ideal for comments, feedback, or detailed input in forms.

<StorybookComponentPreview
  component="textarea"
  story="text-area"
></StorybookComponentPreview>

## General usage

### When to use

- To collect user feedback or comments
- To request detailed descriptions or explanations
- To allow users to enter multi-line addresses
- To capture notes or additional information
- To gather responses to open-ended survey questions

### Common mistakes

<TwoCols>

<div>

#### Text area vs. select

Use a text area component when users need to enter detailed, free-form text,
such as feedback or explanations. Select components are best when users should
choose one or multiple options from a predefined list.

</div>

<div>

#### Text area vs. form input

Use a text area component when users need to provide longer, multi-line
responses (like comments or descriptions). Choose the form input for short,
single-line entries, such as names or email addresses.

</div>

</TwoCols>

## Anatomy

Each Quartz component is built on the atomic design approach. Elements
highlighted refer to nested components that come from Quartz Open.

<figure className="qds-main-subsection qds-theme-light">

![](anatomy.webp)

<figcaption>Anatomy of the `qds-text-area` component</figcaption>
</figure>

1. container
2. scroll _(optional)_
3. focus ring _(optional)_
4. resize handle _(optional)_
5. text

## Guidelines

:::info Images may not match actual Quartz components

The guidelines demonstrate recommended and discouraged practices concerning the
use of a component. They shouldn’t be viewed as templates.

:::

### Design guidelines

#### Maintain consistent sizing

In Quartz, nested components are linked to the size of the main component. Don’t
change nested component sizes. This ensures visual harmony and provides a
consistent reading experience.

<TwoCols>

<Dont theme="light">

![](dont-maintain-sizing-consistency.webp)

</Dont>

<Do theme="light">

![](do-maintain-sizing-consistency.webp)

</Do>

</TwoCols>

<TwoCols>

<div>

#### Don't resize manually

Don’t change the height of the text area when it’s empty. By default, the
component resizes based on its contents, limited to a certain height (5 to 10
lines of text).

</div>

<Dont theme="light">

![](dont-do-not-resize-manually.webp)

</Dont>

</TwoCols>

<TwoCols>

<div>

#### Communicate status

Use the `status` property to reflect the state of the field. This includes, for
example, error messages if there aren’t enough characters, or if the user
entered unsupported characters.

</div>

<Example theme="light">

![](neutral-communicate-status.webp)

</Example>

</TwoCols>

<TwoCols>

<div>

#### Mark Active state

Use the placeholder setting (set to “false”) in the `state` property when the
field is being used.

</div>

<Example theme="light">

![](neutral-mark-active-state.webp)

</Example>

</TwoCols>

<TwoCols>

<div>

#### Communicate “Read only”

Use the “read only” state when you want to block users’ interactions with the
component. Make sure to make this state clearly visible.

:::info

“Read only” is preferred to the disabled state for accessibility reasons.

:::

</div>

<Example theme="light">

![](neutral-communicate-read-only.webp)

</Example>

</TwoCols>

### Writing guidelines

Make sure to review the general guidelines for **Writing for User Interface.**

#### Keep it short

Your text area labels should be between one or three words max, wherever
possible. Alternatively, use short sentences.

<TwoCols>

<Dont theme="light">

![](dont-keep-it-short.webp)

</Dont>

<Do theme="light">

![](do-keep-it-short.webp)

</Do>

</TwoCols>

#### Keep it simple

Your labels should be clear, concise and easy to understand. Go for plain
language (like “get” instead of “obtain”). Avoid jargon, acronyms, idioms or
phrasal verbs.

<TwoCols>

<Dont theme="light">

![](dont-keep-it-simple.webp)

</Dont>

<Do theme="light">

![](do-keep-it-simple.webp)

</Do>

</TwoCols>

#### Keep it consistent

Make sure that you write labels that are consistent grammatically. If you use a
single word, like a noun, for one label, use nouns for all of them.

<TwoCols>

<Dont theme="light">

![](dont-keep-it-consistent.webp)

</Dont>

<Do theme="light">

![](do-keep-it-consistent.webp)

</Do>

</TwoCols>

#### Keep it relevant

Make sure your labels accurately describe the field or element they’re attached
to.

<TwoCols>

<Dont theme="light">

![](dont-keep-it-relevant.webp)

</Dont>

<Do theme="light">

![](do-keep-it-relevant.webp)

</Do>

</TwoCols>

#### Use sentence case

To maintain consistency, accessibility, and readability, we recommend writing
all text area labels in sentence case (“Buy now”) rather than title case (“Buy
Now”).

<TwoCols>

<Dont theme="light">

![](dont-use-sentence-case.webp)

</Dont>

<Do theme="light">

![](do-use-sentence-case.webp)

</Do>

</TwoCols>
