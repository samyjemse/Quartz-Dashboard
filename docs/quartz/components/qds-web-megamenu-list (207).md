---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Block Promo

# Writing settings
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

# Content overview
summary:
  Use the Block Promo component to highlight offers, events, products, or
  messages below the hero area, with guidance on content, hierarchy, and
  consistency.
answersTo:
  - What is the Block Promo component?
  - When should I use Block Promo?
  - When should I avoid using Block Promo?
  - How does Block Promo differ from Block Hero?
  - What best practices apply to Block Promo content?
  - Which title properties can I configure on Block Promo?
  - How should Block Promo support marketing and promotional messaging?
topics:
  - Block Promo
  - Promotional content
  - Marketing messages
  - Block Hero comparison
  - Title properties
  - Calls to action
  - Website content blocks
---

import stencilDocs from '@quartzds/websites/docs.json'
import CherryPickComponent from '@site/src/CherryPickComponent'
import StencilApiTable from '@site/src/StencilApiTable'
import StorybookComponentPreview from '@site/src/StorybookComponentPreview'
import ApplyWebsitesStyles from '@site/src/ApplyWebsitesStyles'

<ApplyWebsitesStyles />

> The **Block Promo** component highlights special offers, promotions, or key
> marketing messages. It is placed below the hero block.

## Overview

<StorybookComponentPreview
  component="block-promo"
  story="block-promo"
  prism="websites"
></StorybookComponentPreview>

## Common usage

### When to use Block Promo?

Use `qds-web-block-promo` to catch visitors' attention and provide brief
information about products, events, and similar topics. It usually includes a
title, a short description, and a call to action that encourages users to
explore further. Common use cases include:

- Promoting a video about an event, product, service, or technology.
- Promoting information about an event, product, service, or technology.
- Introducing an article section.
- Promoting special offers.

### When not to use Block Promo?

Do not use this component instead of Block Hero.

### Best practices

- Do not overload the block with too much text. Use concise titles.
- Make sure that the contrast level between text and background is high enough.
- Provide an option to allow users to stop and resume video.

### Block Promo vs. Block Hero

The **Block Promo** and the **Block Hero** have similar purposes and do look
very alike but must be used consistently across your product.

Block Promo is always placed below Block Hero, while Block Hero is used as the
first block on the page.

## Properties

The `qds-web-block-promo` contains a `qds-title` component,
[here](/build/components/title) its documentation. The following title
properties can be set:

- mainTitle
- titleTag
- subtitle
- kicker

```jsx live
<qds-web-block-promo
  title-tag="h3"
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
></qds-web-block-promo>
```

### mainTitle

The `mainTitle` property is the only mandatory one and sets the title text to
display on the `qds-title` component.

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  description="Having helped **thousands of customers** do more with less, we are proving the power of digitisation in energy management and industrial automation."
  description-list="Real-time product and availability;Simplified quotes interface;Order history and shipping details"
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
></qds-web-block-promo>
```

### titleTag

The `titleTag` property sets the tag to specify the title's level on the
`qds-title`. If the `titleTag` isn't specified, it will be `h2` by default, but
depending on the content where this component will be used the level could be
changed.

> As recommended by the web standards, the `<h1>-<h6>` tags should be used to
> describe the semantic structure of the document, not to set visual styles of
> the headings.
>
> The `qds-title` component enables this good practice by decoupling the visual
> hierarchy, defined by its layer and importance properties, from the semantic
> structure, defined by its tag property
>
> — <cite>Definition from the [`qds-title` docs][]</cite>

In the following example, the `qds-block-promo` section uses an `h3` level:

### kicker

The `kicker` property sets the text to display on the `qds-title`:

### subtitle

The `subtitle` property sets the subtitle text to display on the `qds-title`:

### appearance

The `appearance` property sets the background color. It supports two variations:

- **solid**: Default background aligned with the overall layout tone.
- **solid-emphasized**: Alternative background color for visual contrast and
  separation. This variation is especially useful when content should blend into
  the flow of the page while maintaining flexibility in structure and alignment.

These background options allow designers to adjust visual weight depending on
the context and content priority.

### contentPosition

The `contentPosition` property controls the block's content alignment.

The `standard` variant supports two content alignment options, allowing
designers to adjust content based on layout intent:

- **start**: Aligns content to the left (or according to the reading direction).
- **end**: Aligns content to the right.

The `emphasized` variant supports the previous two and an extra one:

- **center**: Horizontally centers all content within the block.

:::important

When using Block Promo within a carousel, all slides must use the same
`contentPosition` value. Mixing different alignment values across slides is
**forbidden** because it will cause the carousel to malfunction.

:::

### contentLayout

The `contentLayout` property supports tighter or more open compositions within
these three options:

#### framed

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  description="Having helped thousands of customers do more with less, we are proving the power of digitalisation in energy management and industrial automation."
  importance="standard"
  content-layout="framed"
></qds-web-block-promo>
```

#### unframed

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  description="Having helped thousands of customers do more with less, we are proving the power of digitalisation in energy management and industrial automation."
  importance="standard"
  content-layout="unframed"
></qds-web-block-promo>
```

#### stretched

When `stretched` is enabled, the block uses layout padding and responsive width
constraints.

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  description="Having helped thousands of customers do more with less, we are proving the power of digitalisation in energy management and industrial automation."
  importance="standard"
  content-layout="stretched"
></qds-web-block-promo>
```

&#9888; The `stretched` content layout variant must not be used as a standalone
full-width block. It is intended only for use as an embedded layout block within
sections. Misuse may lead to layout inconsistencies or accessibility issues.

### description

The `description` property sets the text to display on the description under the
`qds-title`.

If **bold** text is needed, simply use `**` before and after the text to wrap
it, and it will automatically turn into bold.

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  description="Having helped **thousands of customers** do more with less, we are proving the power of digitisation in energy management and industrial automation."
  description-list="Real-time product and availability;Simplified quotes interface;Order history and shipping details"
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
></qds-web-block-promo>
```

### descriptionList

The `descriptionList` property is optional and sets the text description to be
displayed in an unordered list.

As HTML attributes can only be strings, the `descriptionList` array must be also
a `string`.

Consumers can either use `;` to separate different values in the list or
stringify the `string[]` with `JSON.stringify()`.

In the example below, we are using the first approach.

If **bold** text is needed, simply use `**` before and after the text to wrap
it, and it will automatically turn into bold.

### imageSrc

The `imageSrc` property specifies the source path or url of the promo image to
display.

- To specify the source path or url based on the responsive image [srcSet][]
  attribute add one or more strings separated by commas, indicating possible
  image sources for the user agent to use.
- Alternatively, when a videoSrc is set, the image is shown while the video is
  downloading. If this attribute isn't specified, nothing is displayed until the
  first frame is available, then the first frame is shown as the poster frame.
- This image will be shown when the video opens in a modal.

### imageAlt

The `imageAlt` property specifies the alternative text of the promo image. By
default all the images are considered to be decorative and 'imageALT' will be
empty. Use this property to add a value only when it is really needed and image
is meaningful for understandng the content of the block.

### imagePosition

:::careful deprecated

This prop will be removed in a future release. Use **[content-position][]**
instead.

:::

The `imagePosition` property specifies the position of the promo image to
display when in `small` size.

The default value is `end`, but can be also set to `start`.

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  description="Having helped thousands of customers do more with less, we are proving the power of digitisation in energy management and industrial automation."
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  image-position="start"
></qds-web-block-promo>
```

### importance

The Block Promo follow the transversal [Importance][] principle through its
`importance` property.

#### standard

The `standard` importance is the default one. Usually includes title,
description and CTA. Video and slider **can be used**; make sure to review the
[videoSrc][] section for proper usage. Usually has white background placed over
grey background to be more prominent on page.

The component can be customised based on where it is used and its purpose. It
can be used for articles at the _subsection_ level. In that case, CTAs are not
required and tags can be added.

It has been designed for 3 [sizes][]: `small`, `standard` and `large`.

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  description="Having helped thousands of customers do more with less, we are proving the power of digitisation in energy management and industrial automation."
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  importance="standard"
></qds-web-block-promo>
```

_Recommendation_

<table>
  <thead>
    <tr>
      <th colSpan={3}>CHARACTERS</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th>Small Size</th>
      <th>Standard Size</th>
      <th>Large Size</th>
    </tr>
    <tr>
      <td>
        <em>kicker:</em>
        <p>
          min 6 → max 60 <br />
          (recommended - 25)
        </p>
        <em>title:</em>
        <p>
          min 6 → max 70 <br />
          (recommended - 30)
        </p>
        <em>subtitle:</em>
        <p>
          min 6 → max 60 <br />
          (recommended - 30)
        </p>
        <em>description:</em>
        <p>
          min 25 → max 200 <br />
          (recommended - 140)
        </p>
        <em>CTA:</em>
        <p>20</p>
        <em>bullet point list:</em>
        <p>bullet points</p>
      </td>
      <td>
        <em>kicker:</em>
        <p>
          min 6 → max 60 <br />
          (recommended - 25)
        </p>
        <em>title:</em>
        <p>
          min 6 → max 125 <br />
          (recommended - 30)
        </p>
        <em>subtitle:</em>
        <p>
          min 6 → max 60 <br />
          (recommended - 30)
        </p>
        <em>description:</em>
        <p>
          min 25 → max 200 <br />
          (recommended - 140)
        </p>
        <em>CTA:</em>
        <p>20</p>
        <em>bullet point list:</em>
        <p>bullet points</p>
      </td>
      <td>
        <em>kicker:</em>
        <p>
          min 6 → max 60 <br />
          (recommended - 25)
        </p>
        <em>title:</em>
        <p>
          min 6 → max 100 <br />
          (recommended - 30)
        </p>
        <em>subtitle:</em>
        <p>
          min 6 → max 60 <br />
          (recommended - 30)
        </p>
        <em>description:</em>
        <p>
          min 65 → max 260 <br />
          (recommended - 140)
        </p>
        <em>CTA:</em>
        <p>20</p>
        <em>bullet point list:</em>
        <p>no bullet points</p>
      </td>
    </tr>
  </tbody>
</table>

<table>
  <thead>
    <tr>
      <th colSpan={3}>
        IMAGES <br /> (Recommended minimum image size)
      </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th>Small Size</th>
      <th>Standard Size</th>
      <th>Large Size</th>
    </tr>
    <tr>
      <td>
        <p>700 x 300 pixels</p>
      </td>
      <td>
        <p>700 x 400 pixels</p>
      </td>
      <td>
        <p>800 x 500 pixels</p>
      </td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colSpan={3}>
        &#9888; Use only approved images by Schneider Electric.
      </td>
    </tr>
  </tfoot>
</table>

#### subdued

The `subdued` importance is a simple block **without** background image, video
or slider. Usually placed at the bottom of the screen. In this importance
images, videos, or sliders cannot be used.

- When used as Block Promo:

  Title and description are centre aligned. Has white background with paddings
  placed over grey background.

- When used as Heading for an article:

  CTAs can be omitted. Title and description are placed on grey background
  without paddings.

It has been designed for 3 [sizes][]: `small`, `standard` and `large`.

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  description="Having helped thousands of customers do more with less, we are proving the power of digitalisation in energy management and industrial automation."
  importance="subdued"
></qds-web-block-promo>
```

_Recommendation_

<table>
  <thead>
    <tr>
      <th colSpan={3}>CHARACTERS</th>
    </tr>
    <tr>
      <th>Small Size</th>
      <th>Standard Size</th>
      <th>Large Size</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <em>kicker:</em>
        <p>
          min 6 → max 60 <br />
          (recommended - 25)
        </p>
        <em>title:</em>
        <p>
          min 6 → max 65 <br />
          (recommended - 40)
        </p>
        <em>subtitle:</em>
        <p>
          min 6 → max 60 <br />
          (recommended - 20)
        </p>
        <em>description:</em>
        <p>
          min 65 → max 200 <br />
          (recommended - 200)
        </p>
        <em>CTA:</em>
        <p>20</p>
      </td>
      <td>
        <em>kicker:</em>
        <p>
          min 6 → max 60 <br />
          (recommended - 25)
        </p>
        <em>title:</em>
        <p>
          min 6 → max 125 <br />
          (recommended - 40)
        </p>
        <em>subtitle:</em>
        <p>
          min 6 → max 60 <br />
          (recommended - 20)
        </p>
        <em>description:</em>
        <p>
          min 65 → max 200 <br />
          (recommended - 200)
        </p>
        <em>CTA:</em>
        <p>20</p>
      </td>
      <td>
        <em>kicker:</em>
        <p>
          min 6 → max 60 <br />
          (recommended - 25)
        </p>
        <em>title:</em>
        <p>
          min 6 → max 65 <br />
          (recommended - 40)
        </p>
        <em>subtitle:</em>
        <p>
          min 6 → max 60 <br />
          (recommended - 25)
        </p>
        <em>description:</em>
        <p>
          min 65 → max 200 <br />
          (recommended - 200)
        </p>
        <em>CTA:</em>
        <p>20</p>
      </td>
    </tr>
  </tbody>
</table>

#### emphasized

The `emphasized` importance is a prominent section on page that includes
information about events, products, and similar topics. Title, description, and
CTAs are required. This importance is usually used at the _section_ level. In
this importance, videos or sliders cannot be used.

The component can be customised based on where it is used and its purpose.

It has been designed for 3 [sizes][]: `small`, `standard` and `large`.

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  description="Having helped thousands of customers do more with less, we are proving the power of digitalisation in energy management and industrial automation."
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  importance="emphasized"
></qds-web-block-promo>
```

_Recommendation_

<table>
  <thead>
    <tr>
      <th colSpan={3}>CHARACTERS</th>
    </tr>
    <tr>
      <th>Standard Center Aligned Size</th>
      <th>Standard Ledft / Right Aligned Size</th>
      <th>Large Size</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <em>kicker:</em>
        <p>_-_</p>
        <em>title:</em>
        <p>_-_</p>
        <em>subtitle:</em>
        <p>_-_</p>
        <em>description:</em>
        <p>_-_</p>
        <em>CTA:</em>
        <p>_-_</p>
      </td>
      <td>
        <em>kicker:</em>
        <p>max 25</p>
        <em>title:</em>
        <p>max 40</p>
        <em>subtitle:</em>
        <p>max 40</p>
        <em>description:</em>
        <p>max 160</p>
        <em>CTA:</em>
        <p>20</p>
      </td>
      <td>
        <em>kicker:</em>
        <p>max 25</p>
        <em>title:</em>
        <p>max 40</p>
        <em>subtitle:</em>
        <p>max 40</p>
        <em>description:</em>
        <p>max 160</p>
        <em>CTA:</em>
        <p>20</p>
      </td>
    </tr>
  </tbody>
</table>

### size

The Block Promo follows the transversal control [size-principle][]. Use the
`standard` size unless you're in one of the specific contexts described on that
page.

**small**

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  description="Having helped thousands of customers do more with less, we are proving the power of digitisation in energy management and industrial automation."
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  size="small"
></qds-web-block-promo>
```

**standard**

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  description="Having helped thousands of customers do more with less, we are proving the power of digitisation in energy management and industrial automation."
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  size="standard"
></qds-web-block-promo>
```

**large**

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  description="Having helped thousands of customers do more with less, we are proving the power of digitisation in energy management and industrial automation."
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  size="large"
></qds-web-block-promo>
```

### videoSrc

The `videoSrc` property specifies the source path or url of the promo video to
display.

Video version is available for `standard` importance. Block promo supports:

- Native `.webm`, `.mp4` or `.avi` format.
- External URL from **YouTube** and **Youku** platforms.

:::important

Videos used in promo blocks should only be high‑level “promo visuals” without
any text or diagrams; any video that contains important information or requires
readability must instead open in a modal so the content can scale properly.

:::

#### Native video

Manual play, it starts when the user clicks on the play button.

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  description="Having helped thousands of customers do more with less, we are proving the power of digitisation in energy management and industrial automation."
  importance="standard"
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  video-src="https://videos.pexels.com/video-files/855181/855181-hd_1920_1080_25fps.mp4"
></qds-web-block-promo>
```

#### YouTube and Youku video URL

The video is displayed in an iFrame inside a modal when clicking the play
button.

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  description="Having helped thousands of customers do more with less, we are proving the power of digitisation in energy management and industrial automation."
  importance="standard"
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  video-src="https://www.youtube.com/watch?v=Y44hHETtHQs"
></qds-web-block-promo>
```

### videoAutoplay

The `videoAutoplay` property, when specified, causes the video to automatically
begin playback as soon as it is able.

When it is set to true, the video will be muted by default to comply with
[Autoplay policy in Chrome browser][].

## Implementation tips

### Slot

The Block Promo component can contain [controls][] as [slot][].

We ask you to consider the following if you are going to use it:

- When rendering a `qds-web-block-promo` component with `size="large"` the
  `qds-button` has to be `variant="hero"`.
- When rendering a group of controls the firts `qds-button` has to be
  `importance="emphasized"` and the second one `importance="standard"`.

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  description="Having helped thousands of customers do more with less, we are proving the power of digitisation in energy management and industrial automation."
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
  size="large"
>
  <qds-button
    size="large"
    text="Link"
    importance="emphasized"
    href="#"
  ></qds-button>
  <qds-button size="large" text="Button" importance="standard"></qds-button>
</qds-web-block-promo>
```

#### Tags slot

The Block Promo component can contain [tags][] as [slot][] in `standard`
importance; the maximum amount recommended is two.

When adding tags, take into account the following:

- If there is just one tag:
  - The `qds-tag` must have a `slot` attribute with a "tags" value.

- If there are two tags:
  - These must be grouped in a list using `<ul><li>` structure.

  - The `ul` must have a `slot` attribute with a "tags" value.

```jsx live
<qds-web-block-promo
  main-title="Title"
  subtitle="Subtitle"
  kicker="Kicker"
  description="Having helped thousands of customers do more with less."
  description-list="Real-time product and availability;Simplified quotes interface;Order history and shipping details"
  image-src="https://images.theconversation.com/files/616698/original/file-20240902-16-9evti2.jpg"
>
  <ul slot="tags">
    <li>
      <qds-tag text="Content"></qds-tag>
    </li>
    <li>
      <qds-tag text="Content"></qds-tag>
    </li>
  </ul>
</qds-web-block-promo>
```

### Importing

<CherryPickComponent component="QdsWebBlockPromo" prism="websites" />

## Platforms

The Block Promo component is designed for two platforms `mobile / desktop`, and
four screen sizes `tablet` being included in `mobile` and `large desktop` in
`desktop`:

- Large desktop: 1280px+
- Desktop: 1024-1279px
- Tablet: 768-1023px
- Mobile: 375-767px

## Anatomy

![Block Promo Standard Anatomy](block-promo-standard-anatomy.svg)
![Block Promo Subdued Anatomy](block-promo-subdued-anatomy.svg)

## Component reference

### Properties

<StencilApiTable
  componentTag="qds-web-block-promo"
  category="props"
  data={stencilDocs}
/>

[Autoplay policy in Chrome browser]: https://developer.chrome.com/blog/autoplay
[content-position]: #contentposition
[controls]: /learn/design-essentials/controls/
[Importance]: /learn/design-essentials/importance/
[`qds-title` docs]: /build/components/title/#implementation-tips/
[sizes]: #size
[size-principle]: /learn/design-essentials/controls#size/
[slot]: /build/usage/components#slots
[srcSet]: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#srcset
[tags]: /build/components/tag/
[videoSrc]: #videosrc
