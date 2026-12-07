---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Writing settings
intent: Discover
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

# Content overview
summary:
  The select component allows users to choose a single option from a predefined
  list, ensuring consistent data entry. This overview covers its anatomy, usage
  guidelines, design best practices, and writing recommendations.
answersTo:
  - What is the purpose of the select component?
  - When should I use a select component instead of a text area or form input?
  - What are the key elements of the select component anatomy?
  - What are the design guidelines for maintaining consistency in select
    components?
  - How should I write labels for select components to ensure clarity and
    usability?
  - What are the best practices for using icons and statuses in select
    components?
  - How do I handle disabled or read-only states in select components?
topics:
  - Select component usage and purpose
  - Select vs. text area vs. form input
  - Anatomy of the select component
  - Design guidelines for consistency and alignment
  - Writing guidelines for select labels
  - Icon and status usage
  - Disabled and read-only states
---

import { TwoCols } from '@site/src/Columns'
import { Careful, Do, Dont, Example } from '@site/src/DoDont'
import StorybookComponentPreview from '@site/src/StorybookComponentPreview'

> A select component lets users pick a single option from a predefined list,
> making data entry in forms consistent and efficient.

<StorybookComponentPreview
  component="select"
  story="select"
></StorybookComponentPreview>

## General usage

### When to use

- To let users choose a country or region from a list
- To select a preferred language
- To pick a category or type from predefined options
- To set a user’s role or permission level
- To select a year, month, or other date-related value from a list

### Common mistakes

<TwoCols>

<div>

#### Select vs. text area

Use a select component when your users need to choose one option from a
predefined list. This helps ensure consistent and valid responses. Use a text
area when the users need to provide detailed, multi-line input, such as feedback
or description.

</div>

<div>

#### Select vs. form input

Use a select component when you want users to choose from a set list of options,
ensuring standardized responses. Use the form input when users need to enter
short but unique, free-form data that isn’t limited to predefined choices.

</div>

</TwoCols>

## Anatomy

Each Quartz component is built on the atomic design approach. Elements
highlighted refer to nested components that come from Quartz Open.

<figure className="qds-main-subsection qds-theme-light">

![](anatomy.webp)

<figcaption>Anatomy of the `qds-select` component</figcaption>
</figure>

1. container
2. [`qds-checkbox`](../checkbox/)
3. text
4. qds-mini-button
5. qds-mini-button
6. focus ring (optional)

## Guidelines

:::info Images may not match actual Quartz components

The guidelines demonstrate recommended and discouraged practices concerning the
use of a component. They shouldn’t be viewed as templates.

:::

### Design guidelines

#### Maintain consistent sizing

The size of a nested component is adjusted to the size of the main component.
Don’t change the nested component’s size manually to avoid inconsistencies.

<TwoCols>

<Dont theme="light">

![](dont-maintain-consistent-sizing.webp)

</Dont>

<Do theme="light">

![](do-maintain-consistent-sizing.webp)

</Do>

</TwoCols>

<TwoCols>

<div>

#### Use default icons

Avoid manually changing the select icon and keep the chevron. For elements like
a calendar, use the form input component instead.

</div>

<Dont theme="light">

![](dont-use-default-icons.webp)

</Dont>

</TwoCols>

<TwoCols>

<div>

#### Communicate with statuses

Use the `status` property to represent different situations visually. This is
useful when the user tries to do something that the field doesn’t allow (e.g.
pick multiple options).

</div>

<Example theme="light">

![](neutral-communicate-with-statuses.webp)

</Example>

</TwoCols>

<TwoCols>

<div>

#### Use Active setting

Make sure to always have the `state` property set to "Active" when the field is
being used.

</div>

<Example theme="light">

![](neutral-use-active-setting.webp)

</Example>

</TwoCols>

<TwoCols>

<div>

#### Avoid disabling a form field

We recommend setting the fields you don’t want your users to fill as read-only
instead. This way, screen readers will be able to see it. It also makes the
fields more visible.

:::info

"Read-only" is preferred to a "Disabled" state for accessibility reasons.

:::

</div>

<Example theme="light">

![](neutral-avoid-disabling-a-form-field.webp)

</Example>

</TwoCols>

### Writing guidlines

Make sure to review the general guidelines for **Writing for User Interface**.

The guidelines on this page refer to writing form **labels** specifically. For
guidelines on accompanying text, such as success or error messages, go to the
**Form message component page**.

#### Keep it short

Single words or simple phrases should be enough for most form labels. Whenever
possible, avoid full sentences or long, compound phrases.

<TwoCols>

<Dont theme="light">

![](dont-keep-it-short.webp)

</Dont>

<Do theme="light">

![](do-keep-it-short.webp)

</Do>

</TwoCols>

#### Keep it clear

Make sure the user always knows what sort of input is required of them. Your
labels need to communicate the expected response clearly and plainly.

<TwoCols>

<Dont theme="light">

![](dont-keep-it-clear.webp)

</Dont>

<Do theme="light">

![](do-keep-it-clear.webp)

</Do>

</TwoCols>

<TwoCols>

<div>

#### Keep it consistent

Make sure that your labels are consistent grammatically. If you use a noun for
one single-word label, use nouns for all of them.

</div>

<Dont theme="light">

![](dont-keep-it-consistent.webp)

</Dont>

</TwoCols>

#### Use sentence case

To maintain consistency, accessibility, and readability, we recommend writing
all form labels and helper text in sentence case (“Buy now”) rather than title
case (“Buy Now”).

<TwoCols>

<Dont theme="light">

![](dont-use-sentence-case.webp)

</Dont>

<Do theme="light">

![](do-use-sentence-case.webp)

</Do>

</TwoCols>

#### Use commas for multiple options

When multiple options are selected, use commas to separates them when the user
closes the list. Don’t change the wording of the content itself.

<TwoCols>

<Dont theme="light">

![](dont-use-commas-for-multiple-options.webp)

</Dont>

<Do theme="light">

![](do-use-commas-for-multiple-options.webp)

</Do>

</TwoCols>
