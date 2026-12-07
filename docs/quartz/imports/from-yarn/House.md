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
  The Switch component is a binary toggle used to enable or disable features,
  settings, or options. This overview covers its anatomy, usage guidelines,
  design and writing best practices, and common mistakes to avoid.
answersTo:
  - What is the purpose of the Switch component?
  - When should I use a Switch instead of a Checkbox or Radio button?
  - What are the key elements of the Switch component anatomy?
  - What are the design guidelines for using Switches effectively?
  - How should I write labels for Switches to ensure clarity and consistency?
  - What are common mistakes to avoid when using Switches?
  - How do I ensure Switches are accessible and user-friendly?
topics:
  - Switch component purpose and usage
  - Switch vs. Checkbox vs. Radio button
  - Anatomy of the Switch component
  - Design guidelines for consistency and alignment
  - Writing guidelines for Switch labels
  - Common mistakes and best practices
  - Accessibility and user experience
---

import { TwoCols } from '@site/src/Columns'
import { Careful, Do, Dont, Example } from '@site/src/DoDont'
import StorybookComponentPreview from '@site/src/StorybookComponentPreview'

> A switch is a UI component that allows users to toggle between two states,
> typically “on” and “off.” It's commonly used for settings or preferences that
> have a binary choice.

<StorybookComponentPreview
  component="switch"
  story="switch"
></StorybookComponentPreview>

## General usage

### When to use

- To allow users to enable or disable a specific feature or setting (e.g.,
  “Enable notifications,” “Dark mode”)
- To control a binary option that takes effect immediately upon toggling
- To represent a state that can be changed independently of other controls

### Common mistakes

<TwoCols>

<div>

#### Switch vs. checkbox

Switches are generally used for immediate actions, or for settings that take
effect without explicit confirmation. The checkboxes are typically used for
selecting multiple items in a list, or for submitting choices within a form.

</div>

<div>

#### Switch vs. radio

Radio buttons are used when a user must select one option from a mutually
exclusive set of choices. Switches are for independent on/off states.

</div>

</TwoCols>

## Anatomy

Each Quartz component is built on the atomic design approach. Elements
highlighted refer to nested components that come from Quartz Open.

<figure className="qds-main-subsection qds-theme-light">

![](anatomy.webp)

<figcaption>Anatomy of the `qds-switch` component</figcaption>
</figure>

1. Track
2. Knob
3. Focus ring
4. Status icon

## Guidelines

:::info Images may not match actual Quartz components

The guidelines demonstrate recommended and discouraged practices concerning the
use of a component. They shouldn’t be viewed as templates.

:::

### Design guidelines

#### Maintain consistent sizes

Make sure all your switch elements are the same size. This ensures visual
harmony, and provides a consistent reading experience.

<TwoCols>

<Dont theme="light">

![](dont-size-consistency.webp)

</Dont>

<Do theme="light">

![](do-size-consistency.webp)

</Do>

</TwoCols>

#### Apply changes on toggle

The switch should be self-sufficient. It doesn't need any additional steps to be
validated. Make sure that it reacts as soon as it's activated.

<TwoCols>

<Dont theme="light">

![](dont-changes-are-applied-once-the-switch-is-toggled.webp)

</Dont>

<Do theme="light">

![](do-changes-are-applied-once-the-switch-is-toggled.webp)

</Do>

</TwoCols>

<TwoCols>

<div>

#### Don't change the icon

The "on/off" icons in the switch are universal and easily recognizable. If you
replace them, you risk confusing your users.

</div>

<Dont theme="light">

![](dont-do-not-override-the-icon.webp)

</Dont>

</TwoCols>

<TwoCols>

<div>

#### Keep icons consistent

If you decide to enable status icons for a toggle switch, apply them to all the
other switches in the list, too.

</div>

<Dont theme="light">

![](dont-icon-consistency.webp)

</Dont>

</TwoCols>

<TwoCols>

<div>

#### Add descriptions

The Quartz toggle switch must always have a textual description of the action it
performs. The component alone doesn't provide enough clarity to the user.

:::info

If the switch is aligned with a label, it will then take the inline property.

:::

</div>

<Example theme="light">

![](neutral-switch-has-to-be-described.webp)

</Example>

</TwoCols>

<TwoCols>

<div>

#### Align your toggles accordingly

For easier reading and access to the trigger, the label should always precede
the toggle. Place it to the left for LTR languages (and to the right for RTL
languages).

</div>

<Dont theme="light">

![](dont-label-on-the-left.webp)

</Dont>

</TwoCols>

### Writing guidelines

For general copy guidelines, review the page **Writing for user interface**.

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

All the toggles on your page should be grammatically consistent. If you use one
format, like "On/Off" for one switch, make sure to use the same format for other
switches, too.

<TwoCols>

<Dont theme="light">

![](dont-keep-it-consistent.webp)

</Dont>

<Do theme="light">

![](do-keep-it-consistent.webp)

</Do>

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
