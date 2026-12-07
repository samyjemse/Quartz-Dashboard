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

> A tooltip component shows brief, contextual information when users hover over,
> or focus on, an element. It helps clarify the element's purpose without
> cluttering the interface.

<StorybookComponentPreview
  component="tooltip"
  story="tooltip"
></StorybookComponentPreview>

## General usage

### When to use

- To offer guidance for interactive elements on hover or focus
- To provide extra information or clarification for an icon or button
- To explain abbreviations or technical terms
- To show helpful hints for form fields
- To display error details or warnings without cluttering the interface

### Common mistakes

<TwoCols>

<div>

#### Tooltip vs. dialog

The tooltip displays information on hover. It doesn't require action. The dialog
is a window that blocks user interaction, and requires action on the user’s
part.

</div>

<div>

#### Tooltip vs. dropdown menu

Use a tooltip component to provide quick, non-interactive hints or explanations
for an element. Use a dropdown menu component when you need users to select
something from a list of options, or to perform actions related to that element.

</div>

<div>

#### Tooltip vs. card

Use a tooltip for brief, non-essential information. Use a card for more
detailed, more interactive, or persistent content.

</div>

</TwoCols>

## Anatomy

Each Quartz component is built on the atomic design approach. Elements
highlighted refer to nested components that come from Quartz Open.

<figure className="qds-main-subsection qds-theme-light">

![](anatomy.webp)

<figcaption>Anatomy of the `component$` component</figcaption>
</figure>

1. [qds-title](../../title/title.mdx) _(optional)_
2. qds-slot _(optional)_
3. container

## Guidelines

:::info Images may not match actual Quartz components

The guidelines demonstrate recommended and discouraged practices concerning the
use of a component. They shouldn’t be viewed as templates.

:::

### Design guidelines

#### Consider when a tooltip is needed

Make sure to use tooltips only when necessary. Try not to rely on them too much;
they can still clutter the page and overload the user. If you find yourself
explaining things via tooltip too often, it might be a sign that your design has
deeper usability issues that you should address at the source.

<TwoCols>

<Dont theme="light">

![](dont-consider-when-a-tooltip-is-needed.webp)

</Dont>

<Do theme="light">

![](do-consider-when-a-tooltip-is-needed.webp)

</Do>

</TwoCols>

<TwoCols>

<div>

#### Don't resize tooltips manually

The tooltip is a content-based component. Its size will adapt automatically to
fit what you write within it.

</div>

<Dont theme="light">

![](dont-do-not-resize-tooltips-manually.webp)

</Dont>

</TwoCols>

<TwoCols>

<div>

#### Align with your trigger

Make sure that the arrow of the tooltip is pointing on the trigger at all times.

</div>

<Dont theme="light">

![](dont-align-with-your-trigger.webp)

</Dont>

</TwoCols>

<TwoCols>

<div>

#### Keep tooltips visible

Watch out for triggers that could be on the edges of the viewport. This could
potentially cut off your tooltip. Use the position of the arrow to ensure that
the tooltip is always completely visible.

</div>

<Dont theme="light">

![](dont-keep-tooltips-visible.webp)

</Dont>

</TwoCols>

<TwoCols>

<div>

#### Use tooltips for icon buttons

Avoid using graphics alone to convey meaning. Even the most commonly
recognizable icons may not be clear to everyone. To ensure usability and
accessibility, always have a tooltip attached to interactive elements such as
icon buttons that don’t have text labels.

</div>

<Do theme="light">

![](do-use-tooltips-for-icon-buttons.webp)

</Do>

</TwoCols>

<TwoCols>

<div>

#### Truncate with tooltips

Your labels should be short. If the label does exceed a certain length, apply
truncation with an ellipsis (“...”). A tooltip will display the full text on
hover, in focus states, and for the long press on mobile.

:::info

The tooltip has set default behavior. It should be placed according to the
component's position.

:::

</div>

<Example theme="light">

![](neutral-truncate-with-tooltips.webp)

</Example>

</TwoCols>

### Writing guidelines

For general copy guidelines, review the page **Writing for user interface.**

#### Keep it short

Avoid long, complex sentences. Try to keep your message to one sentence, up to
three sentences max wherever possible.

<TwoCols>

<Dont theme="light">

![](dont-keep-it-short.webp)

</Dont>

<Do theme="light">

![](do-keep-it-short.webp)

</Do>

</TwoCols>

#### Keep it simple

Your tooltips should be clear, concise and easy to understand. Go for plain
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

<TwoCols>

<div>

#### Stick to the point

Your message should be focused, without unnecessary details.

</div>

<Dont theme="light">

![](dont-stick-to-the-point.webp)

</Dont>

</TwoCols>

<TwoCols>

<div>

#### Include titles where appropriate

Titles may not be necessary for short, glossary-style tooltips that explain a
term, expand on an abbreviation or an acronym, or for truncation. But for longer
tooltips which explain more complex elements, we recommend that you add a title
to them that will give a brief summary of what the information is about.

</div>

<Do theme="light">

![](do-include-titles-where-appropriate.webp)

</Do>

</TwoCols>

<TwoCols>

<div>

#### Keep it consistent

Make sure that your tooltips follow the same grammatical pattern. If your first
tooltip sounds like “The grid refers to the network of electric cables powered
by your local energy company,” use the same format for all other tooltip
instances.

</div>

<Dont theme="light">

![](dont-keep-it-consistent.webp)

</Dont>

</TwoCols>

#### Use sentence case

To maintain consistency, accessibility, and readability, we recommend writing
all tooltips text in sentence case (“Buy now”) rather than title case (“Buy
Now”).

<TwoCols>

<Dont theme="light">

![](dont-use-sentence-case.webp)

</Dont>

<Do theme="light">

![](do-use-sentence-case.webp)

</Do>

</TwoCols>
