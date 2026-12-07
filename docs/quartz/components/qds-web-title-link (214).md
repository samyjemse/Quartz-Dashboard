---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Footer

# Writing settings
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

# Content overview
summary:
  Learn how to use the Footer component as the lowermost website section,
  including its purpose, required slots, properties, and key implementation
  considerations.
answersTo:
  - What is the Websites Footer component?
  - When should I use a footer on a website?
  - When should I simplify the footer?
  - Which properties can I configure on the Footer component?
  - Which footer slots are mandatory?
  - How should I handle email subscription errors in the footer?
  - What supporting information belongs in a footer?
topics:
  - Footer
  - Website footer
  - Footer slots
  - Supporting navigation
  - Copyright
  - Subscription errors
  - Implementation guidance
---

import stencilDocs from '@quartzds/websites/docs.json'
import CherryPickComponent from '@site/src/CherryPickComponent'
import StencilApiTable from '@site/src/StencilApiTable'
import StorybookComponentPreview from '@site/src/StorybookComponentPreview'
import ApplyWebsitesStyles from '@site/src/ApplyWebsitesStyles'

<ApplyWebsitesStyles />

> The **Footer** element represents a footer for its nearest ancestor sectioning
> content or sectioning root element. A footer typically contains information
> about the author of the section, copyright data or links to related documents.
>
> — <cite>Definition from the [MDN web docs][]</cite>

## Overview

<StorybookComponentPreview
  component="footer-footer"
  story="footer"
  prism="websites"
></StorybookComponentPreview>

## Common usage

### When to use Footer?

The `qds-web-footer` is the lowermost section of the website. Its purpose is to
provide supporting information, navigation, and additional utility content.

### When not to use Footer?

If it may distract from a critical flow, such as checkout, use the most minimal
version of the footer that still meets the page needs.

### Edge cases & Errors

- **Email Subscription error:**
  - When a user enters a non-existent or incompatible email address, display an
    error message with the input field.
- **Service error:**
  - When a user submits an email for the newsletter, a service error may occur
    on the SE.com side. Display a message explaining that there was an issue and
    that the user should try again later.

## Properties

### copyrightYear

The `copyrightYear` property sets the year of the copyright.

### hrefCopyright

The `hrefCopyright` property is used to specify the URL for the copyright owner.
If provided, the copyright text will be rendered as a link.

### hrefLogo

The `hrefLogo` property is used to specify the URL for the web company logo.

### srcLogo

The `srcLogo` property specifies the source for the web company logo.

## Implementation tips

### Slot

The Footer component contains different content as [slot][]. Some slots are
mandatory and others are optional.

#### Mandatory slots

`menu`, `social media`, and `links` content must always be in the footer
component. These are rendered as a slot due their large number of options.

```jsx live
<qds-web-footer
  copyright-year="2025"
  href-logo="https://www.example.com"
  src-logo="https://d2osz8slymlqdp.cloudfront.net/@quartzds/se-assets/@1.0.0-beta.5/logos/logo-se-light.svg"
>
  <ul>
    <li>
      <qds-web-title-link
        tag="h2"
        icon-name="next"
        icon-library="core"
        href="#"
        text="Support"
      ></qds-web-title-link>
    </li>
    <li>
      <qds-standalone-link importance="subdued" size="small" href="/example">
        Contact Support
      </qds-standalone-link>
    </li>
    <li>
      <qds-standalone-link importance="subdued" size="small" href="/example">
        Find US Offices
      </qds-standalone-link>
    </li>
    <li>
      <qds-standalone-link importance="subdued" size="small" href="/example">
        Where to Buy
      </qds-standalone-link>
    </li>
  </ul>
  <ul>
    <li>
      <qds-web-title-link
        tag="h2"
        icon-name="next"
        icon-library="core"
        href="#"
        text="Products"
      ></qds-web-title-link>
    </li>
    <li>
      <qds-standalone-link importance="subdued" size="small" href="/example">
        Product Documentation
      </qds-standalone-link>
    </li>
    <li>
      <qds-standalone-link importance="subdued" size="small" href="/example">
        Software Downloads
      </qds-standalone-link>
    </li>
  </ul>
  <ul slot="media">
    <qds-web-footer-media-item
      href="#"
      description="X"
      icon-library="default"
      icon-name="x-white"
      icon-lang="en"
    ></qds-web-footer-media-item>
    <qds-web-footer-media-item
      href="#"
      description="Facebook"
      icon-library="default"
      icon-name="facebook-secondary"
      icon-lang="en"
    ></qds-web-footer-media-item>
    <qds-web-footer-media-item
      href="#"
      description="LinkedIn"
      icon-library="default"
      icon-name="linkedin-white"
      icon-lang="en"
    ></qds-web-footer-media-item>
    <qds-web-footer-media-item
      href="#"
      description="YouTube"
      icon-library="default"
      icon-name="youtube-white"
      icon-lang="en"
    ></qds-web-footer-media-item>
    <qds-web-footer-media-item
      href="#"
      description="Instagram"
      icon-library="default"
      icon-name="instagram-white"
      icon-lang="en"
    ></qds-web-footer-media-item>
  </ul>
  <ul slot="links">
    <li>
      <qds-standalone-link importance="subdued" href="/example">
        Privacy and Cookies Policy
      </qds-standalone-link>
    </li>
    <li>
      <qds-standalone-link importance="subdued" href="/example">
        Terms of use
      </qds-standalone-link>
    </li>
  </ul>
</qds-web-footer>
```

##### Menu slot

The footer `menu` consists of up to 5 `columns`, we recommend to use at least 3
of them for visual appeal.

Take into account the following:

- Every `column` must be wrapped in a `ul` tag and can contain multiple
  `menu items`.

- Each `menu-item` must be wrapped in a `li` tag.

- The first item of each column must be always represented by a
  [`qds-web-title-link`][], and must have heading level 2: `tag="h2"`.

- The following ones must be represented by a [`qds-standalone-link`][] with
  `size="small"`. The `standalone-link` has various properties, but in the
  Footer you can change only one of them - add the icon of “external” link
  indicator.

##### Social Media slot

The footer `social-media` consists of a group of social media icons.

Take into account the following:

- These must be grouped in a list using `<ul>` structure, since each
  `qds-web-footer-media-item` already has the listitem role.
  - The `ul` must have a `slot` attribute with a "media" value.

- Each social media icon must be represented by a `qds-web-footer-media-item`
  with the following attributes:
  - `href`: The href for the anchor.
  - `description`: The text for the title and the aria-label.
  - `icon-library`: The name of a registered icon library.
  - `icon-name`: The name of the icon to render.
  - `icon-lang`: The language of the icon name.

##### Links slot

The footer `links` consist of a list of links.

Take into account the following:

- These must be grouped in a list using `<ul><li>` structure.
  - The `ul` must have a `slot` attribute with a "links" value.

#### Slots

```jsx live
<qds-web-footer
  copyright-year="2025"
  href-logo="https://www.example.com"
  src-logo="https://d2osz8slymlqdp.cloudfront.net/@quartzds/se-assets/@1.0.0-beta.5/logos/logo-se-light.svg"
>
  <qds-web-footer-subscription
    slot="subscription"
    text="Subscription"
    cta-label="Subscribe"
    select-options="Consumer;Developer;Sustainability;Company;Investors;Careers"
  >
    <p>
      I'd like to receive news and commercial info from Schneider Electric and
      its affiliates via electronic communication means such as email, and I
      agree to the collection of information on the opening and clicks on these
      emails (using invisible pixels in the images), to measure performance of
      our communications and improve them. For more details, please read our
      <a
        style={{ color: 'var(--qds-theme-link-standard-default)' }}
        href="https://www.se.com/ww/en/about-us/legal/ib-to-diag-privacy-notice.jsp"
        target="_blank"
      >
        Privacy Policy
      </a>
      .
    </p>
  </qds-web-footer-subscription>
  <div slot="cta">
    <qds-web-footer-cta
      text="Title"
      description="Description up to two lines"
      cta-label="CTA Label"
      href="#"
    ></qds-web-footer-cta>
    <qds-web-footer-cta
      text="Title"
      description="Description up to two lines"
      cta-label="CTA Label"
      href="#"
    ></qds-web-footer-cta>
    <qds-web-footer-cta
      text="Title"
      description="Description up to two lines"
      cta-label="CTA Label"
      href="#"
    ></qds-web-footer-cta>
  </div>
  <ul>
    <li>
      <qds-web-title-link
        tag="h2"
        icon-name="next"
        icon-library="core"
        href="#"
        text="Support"
      ></qds-web-title-link>
    </li>
    <li>
      <qds-standalone-link importance="subdued" size="small" href="/example">
        Contact Support
      </qds-standalone-link>
    </li>
    <li>
      <qds-standalone-link importance="subdued" size="small" href="/example">
        Find US Offices
      </qds-standalone-link>
    </li>
    <li>
      <qds-standalone-link importance="subdued" size="small" href="/example">
        Where to Buy
      </qds-standalone-link>
    </li>
  </ul>
  <ul>
    <li>
      <qds-web-title-link
        tag="h2"
        icon-name="next"
        icon-library="core"
        href="#"
        text="Products"
      ></qds-web-title-link>
    </li>
    <li>
      <qds-standalone-link importance="subdued" size="small" href="/example">
        Product Documentation
      </qds-standalone-link>
    </li>
    <li>
      <qds-standalone-link importance="subdued" size="small" href="/example">
        Software Downloads
      </qds-standalone-link>
    </li>
  </ul>
  <qds-web-footer-method slot="methods" text="Payment methods">
    <ul>
      <li>
        <qds-web-footer-method-item
          icon-library="default"
          icon-name="amex-color"
          icon-alt="American Express"
          icon-lang="en"
        ></qds-web-footer-method-item>
      </li>
      <li>
        <qds-web-footer-method-item
          icon-library="default"
          icon-name="discover-color"
          icon-alt="Discover"
          icon-lang="en"
        ></qds-web-footer-method-item>
      </li>
      <li>
        <qds-web-footer-method-item
          icon-library="default"
          icon-name="diners-club-white"
          icon-alt="Diners Club Inernational"
          icon-lang="en"
        ></qds-web-footer-method-item>
      </li>
      <li>
        <qds-web-footer-method-item
          icon-library="default"
          icon-name="jcb"
          icon-alt="JCB"
          icon-lang="en"
        ></qds-web-footer-method-item>
      </li>
      <li>
        <qds-web-footer-method-item
          icon-library="default"
          icon-name="visa-white"
          icon-alt="VISA"
          icon-lang="en"
        ></qds-web-footer-method-item>
      </li>
      <li>
        <qds-web-footer-method-item
          icon-library="default"
          icon-name="mastercard-on-dark-bg"
          icon-alt="Mastercard"
          icon-lang="en"
        ></qds-web-footer-method-item>
      </li>
      <li>
        <qds-web-footer-method-item
          icon-library="default"
          icon-name="maestro-on-dark-bg"
          icon-alt="Maestro"
          icon-lang="en"
        ></qds-web-footer-method-item>
      </li>
      <li>
        <qds-web-footer-method-item
          icon-library="default"
          icon-name="apple-pay"
          icon-alt="Apple Pay"
          icon-lang="en"
        ></qds-web-footer-method-item>
      </li>
    </ul>
  </qds-web-footer-method>
  <ul slot="media">
    <qds-web-footer-media-item
      href="#"
      description="X"
      icon-library="default"
      icon-name="x-white"
      icon-lang="en"
    ></qds-web-footer-media-item>
    <qds-web-footer-media-item
      href="#"
      description="Facebook"
      icon-library="default"
      icon-name="facebook-secondary"
      icon-lang="en"
    ></qds-web-footer-media-item>
    <qds-web-footer-media-item
      href="#"
      description="LinkedIn"
      icon-library="default"
      icon-name="linkedin-white"
      icon-lang="en"
    ></qds-web-footer-media-item>
    <qds-web-footer-media-item
      href="#"
      description="YouTube"
      icon-library="default"
      icon-name="youtube-white"
      icon-lang="en"
    ></qds-web-footer-media-item>
    <qds-web-footer-media-item
      href="#"
      description="Instagram"
      icon-library="default"
      icon-name="instagram-white"
      icon-lang="en"
    ></qds-web-footer-media-item>
  </ul>
  <ul slot="links">
    <li>
      <qds-standalone-link importance="subdued" href="/example">
        Privacy and Cookies Policy
      </qds-standalone-link>
    </li>
    <li>
      <qds-standalone-link importance="subdued" href="/example">
        Terms of use
      </qds-standalone-link>
    </li>
    <li>
      <qds-standalone-link importance="subdued" href="/example">
        Change Your Cookie Settings
      </qds-standalone-link>
    </li>
  </ul>
</qds-web-footer>
```

##### Subscription slot

The footer `subscription` consists of a subscribe module and it must be
represented by a [`qds-web-footer-subscription`][].

##### CTAs slot

To prompt and guide a user to a particular flow, you can use `CTAs` block.

Take into account the following:

- It must be represented by a `div` tag with a `slot` attribute with "cta"
  value.
- Each CTA must be represented by a [`qds-web-footer-cta`][].

##### Methods slot

The `methods` can be used to display logos of the correspondent items.

Take into account the following:

- It can contain three sections:
  - Payment methods
  - Security methods
  - Other methods

- Each method must be represented by a [`qds-web-footer-method`][] with a `slot`
  attribute with "methods" value.
- Each logo must be wrapped in a `li` tag with a `qds-web-footer-method-item` in
  it.

## Importing

<CherryPickComponent component="QdsWebFooter" prism="websites" />

## Platforms

The Footer component is designed for two platforms `mobile / desktop`, and four
screen sizes `tablet` being included in `mobile` and `large desktop` in
`desktop`:

- Large desktop: 1280px+
- Desktop: 1024-1279px
- Tablet: 768-1023px
- Mobile: 375-767px

## Anatomy

![Footer Anatomy](footer-anatomy.svg)

## Component reference

### Properties

<StencilApiTable
  componentTag="qds-web-footer"
  category="props"
  data={stencilDocs}
/>

[MDN web docs]: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/footer
[`qds-web-footer-cta`]: ../footer/footer-cta
[`qds-web-footer-method`]: ../footer/footer-method
[`qds-web-footer-subscription`]: ../footer/footer-subscription
[`qds-standalone-link`]: /build/components/link/
[`qds-web-title-link`]: /websites/build/components/title-link/
[slot]: /build/usage/components#slots
