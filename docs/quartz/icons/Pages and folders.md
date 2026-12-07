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
  The tag component displays non-interactive labels for categories, statuses, or
  attributes. This overview covers its anatomy, usage guidelines, design best
  practices, and writing recommendations.
answersTo:
  - What is the purpose of the tag component?
  - When should I use a tag vs. a chip or button?
  - What are the key elements of the tag component anatomy?
  - What are the design guidelines for using tags effectively?
  - How should I write labels for tags to ensure clarity and relevance?
  - How do I handle multiple tags in a single layout?
  - When should I use subdued or emphasized tags?
topics:
  - Tag component usage and purpose
  - Tag vs. chip vs. button
  - Anatomy of the tag component
  - Design guidelines for consistency and alignment
  - Writing guidelines for tag labels
  - Handling multiple tags and layouts
  - Subdued and emphasized tag variations
---

import { TwoCols } from '@site/src/Columns'
import { Careful, Do, Dont, Example } from '@site/src/DoDont'
import StorybookComponentPreview from '@site/src/StorybookComponentPreview'

> A tag component displays a small, non-interactive label that highlights
> categories, statuses, or key attributes of content.

<StorybookComponentPreview
  component="tag"
  story="tag"
></StorybookComponentPreview>

## General usage

### When to use

- To indicate categories or topics on articles or cards
- To show status labels, like “New” or “Archived”
- To display keywords or attributes for items
- To highlight priorities or levels (e.g., “High”, “Medium”, “Low”)
- To mark items with contextual info, such as “Beta” or “Draft”

### Common mistakes

<TwoCols>

<div>

#### Tag vs. chip

Use a tag component to display static labels or categories for content. Choose a
chip component when you need interactive elements (such as removable items, user
selections, or filters) that can be clicked or managed by the user.

</div>

<div>

#### Tag vs. button

Use a tag component to display non-interactive labels or categories that provide
context about content. Use a button component when you want users to perform an
action, such as submitting a form or triggering a function.

</div>

</TwoCols>

## Anatomy

Each Quartz component is built on the atomic design approach. Elements
highlighted refer to nested components that come from Quartz Open.

<figure className="qds-main-subsection qds-theme-light">

![](anatomy.webp)

<figcaption>Anatomy of the `qds-tag` component</figcaption>
</figure>

1. container
2. qds-badge-indicator (optional)
3. icon (optional)
4. text (optional)

## Guidelines

:::info Images may not match actual Quartz components

The guidelines demonstrate recommended and discouraged practices concerning the
use of a component. They shouldn’t be viewed as templates.

:::

### Design guidelines

#### Don't override the component

The tag already includes sizes and colors based on use cases. Do not override
them to avoid breaking the design.

<TwoCols>
<Dont theme="light">

![](dont-do-not-override-the-component.webp)

</Dont>
<Do theme="light">

![](do-do-not-override-the-component.webp)

</Do>
</TwoCols>

<TwoCols>

<div>

#### Only wrap text when necessary

When the text is data-driven and cannot be edited, wrapping it into multiple
lines may be necessary to preserve accessibility. However, this should be
avoided whenever possible, as it disrupts horizontal layouts.

</div>

<Dont theme="light">

![](dont-wrap-text-onto-multiple-lines-only-when-necessary.webp)

</Dont>

</TwoCols>

<TwoCols>

<div>

#### Align message and component

Make sure that the content of the tag is reflected inside the tag. Use the
`status` property to ensure that they match.

</div>

<Do theme="light">

![](do-align-message-and-component.webp)

</Do>

</TwoCols>

<TwoCols>

<div>

#### Keep multiple tags consistent

You can use multiple tags, for example to describe a product. In such cases,
make sure the tags are all kept in the same size, importance, and status.

</div>

<Example theme="light">

![](neutral-multiple-tags.webp)

</Example>

</TwoCols>

<TwoCols>

<div>

#### Use subdued tags

In some contexts (for example, in a table), it may be a good idea to use the
subdued version of the tag. This way the tag isn't too highlighted compared to
the rest of your content.

</div>

<Example theme="light">

![](neutral-subdued.webp)

</Example>

</TwoCols>

<TwoCols>

<div>

#### Emphasize important tags

To highlight critical information, you can use the emphasized version of the
tag. This is meant to strongly attract the user’s attention.

</div>

<Example theme="light">

![](neutral-emphasized.webp)

</Example>

</TwoCols>

### Writing guidelines

For general copy guidelines, review the page **Writing for user interface**.

<TwoCols>

<div>

#### Keep it short

Tags tend to be small. Single words or simple phrases should be enough. Avoid
full sentences or long, compound phrases.

**Note:** This doesn’t apply to user-generated tags, which you don’t have
control over.

</div>

<Dont theme="light">

![](dont-keep-it-short.webp)

</Dont>
<Do theme="light">

![](do-keep-it-short.webp)

</Do>
</TwoCols>

<TwoCols>

<div>

#### Keep it relevant

Make sure that your tags accurately describe the element they’re attached to.
Use the `status` property to ensure they match.

</div>

<Do theme="light">

![](do-keep-it-relevant.webp)

</Do>
</TwoCols>

<TwoCols>

<div>

#### Avoid punctuation

Much like chips, tags shouldn’t contain any punctuation at all. Don’t use
periods, commas, em-dashes, or hyphens. Separate more complex tag labels.

</div>

<Dont theme="light">

![](dont-avoid-punctuation.webp)

</Dont>
<Do theme="light">

![](do-avoid-punctuation.webp)

</Do>
</TwoCols>

<TwoCols>

<div>

#### Use sentence case

Start your tag labels with a capital letter to improve readability. This helps
make each tag visually and cognitively distinct. Don’t write them in
all-capitals or in title case, unless the tag label contains proper nouns.

</div>

<Dont theme="light">

![](dont-use-sentence-case.webp)

</Dont>
<Do theme="light">

![](do-use-sentence-case.webp)

</Do>
</TwoCols>
