---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Footer Method

# Writing settings
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

# Content overview
summary:
  Learn how to use the Footer Method component to display supported methods or
  partner logos in a structured list within the footer.
answersTo:
  - What is the Footer Method component?
  - How do I display logos inside Footer Method?
  - What structure should the Footer Method slot content use?
  - Which attributes are required on qds-web-logo items in Footer Method?
  - How do I set the title text for Footer Method?
  - When should I use Footer Method in a footer?
  - Which properties does Footer Method support?
topics:
  - Footer Method
  - Logos
  - Footer slots
  - qds-web-logo
  - Payment methods
  - List structure
  - Footer content
---

import stencilDocs from '@quartzds/websites/docs.json'
import StencilApiTable from '@site/src/StencilApiTable'
import StorybookComponentPreview from '@site/src/StorybookComponentPreview'

import ApplyWebsitesStyles from '@site/src/ApplyWebsitesStyles'

<ApplyWebsitesStyles />

> The **Footer Method** is used to display logos of the corresponding items.

## Overview

<StorybookComponentPreview
  component="footer-footer-method"
  story="footer-method"
  prism="websites"
></StorybookComponentPreview>

## Properties

```jsx live
<qds-web-footer-method text="Payment methods">
  <ul>
    <li>
      <qds-web-footer-method-item
        icon-library="default"
        icon-name="amex-color"
        icon-alt="Amex"
        icon-lang="en"
      ></qds-web-footer-method-item>
    </li>
    <li>
      <qds-web-footer-method-item
        icon-library="default"
        icon-name="maestro-on-light-bg"
        icon-alt="Maestro"
        icon-lang="en"
      ></qds-web-footer-method-item>
    </li>
    <li>
      <qds-web-footer-method-item
        icon-library="default"
        icon-name="mastercard-on-light-bg"
        icon-alt="Mastercard"
        icon-lang="en"
      ></qds-web-footer-method-item>
    </li>
  </ul>
</qds-web-footer-method>
```

### text

The `text` property sets the text displayed in the title.

## Implementation tips

### Slot

The Footer Method component contains different content as [slot][].

#### Default slot

The Footer Method must contain a list of of logos.

Take into account the following:

- Each logo must be represented by a `qds-web-footer-method-item` with the
  following attributes:
  - `icon-library`: The name of a registered icon library.
  - `icon-name`: The name of the logo to render.
  - `icon-alt`: The alt text for the logo.
  - `icon-lang`: The language of the logo name.

- Each `qds-web-footer-method-item` must be wrapped in a `li` tag.

- The list of `li` must be wrapped in a `ul`.

## Component reference

### Properties

<StencilApiTable
  componentTag="qds-web-footer-cta"
  category="props"
  data={stencilDocs}
/>

[slot]: /build/usage/components#slots
