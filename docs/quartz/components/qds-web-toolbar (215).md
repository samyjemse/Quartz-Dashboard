---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Footer CTA

# Writing settings
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

# Content overview
summary:
  Learn how to use the Footer CTA component to prompt users toward a specific
  flow with a title, short description, call to action label, and link.
answersTo:
  - What is the Footer CTA component?
  - How do I configure the Footer CTA title and description?
  - How do I set the CTA label on Footer CTA?
  - How do I link a Footer CTA to a target URL?
  - How much description text should Footer CTA contain?
  - When should I use Footer CTA in a website footer?
  - Which properties does Footer CTA support?
topics:
  - Footer CTA
  - Footer actions
  - Calls to action
  - Footer properties
  - Descriptions
  - Links
  - Website footer
---

import stencilDocs from '@quartzds/websites/docs.json'
import StencilApiTable from '@site/src/StencilApiTable'
import StorybookComponentPreview from '@site/src/StorybookComponentPreview'

import ApplyWebsitesStyles from '@site/src/ApplyWebsitesStyles'

<ApplyWebsitesStyles />

> The **Footer CTA** prompts and guides a user to a particular flow.

## Overview

<StorybookComponentPreview
  component="footer-footer-cta"
  story="footer-cta"
  prism="websites"
></StorybookComponentPreview>

## Properties

```jsx live
<qds-web-footer-cta
  text="Title"
  description="Description up to two lines"
  cta-label="CTA Label"
  href="#"
></qds-web-footer-cta>
```

### ctaLabel

The `ctaLabel` property sets the text to display in the CTA.

### description

The `description` property sets the text to display in the description. It must
be up to two lines.

### href

The `href` property sets the button's href.

### text

The `text` property sets the title text.

## Component reference

### Properties

<StencilApiTable
  componentTag="qds-web-footer-cta"
  category="props"
  data={stencilDocs}
/>
