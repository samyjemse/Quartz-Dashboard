---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Tag
hide_title: true
hide_table_of_contents: true

# Writing settings
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

# Content overview
summary:
  The Tag component is used to label, categorize, or organize items using
  keywords. It supports various sizes, states, and customization options for
  visual consistency and usability.
answersTo:
  - What is the purpose of the Tag component in Quartz?
  - How do I choose the right size for a Tag?
  - What are the available states for the Tag component?
  - How can I customize the appearance of a Tag?
  - What are the best practices for using Tags in a user interface?
  - How do I implement and use the Tag component in my project?
  - What accessibility considerations apply to the Tag component?
topics:
  - Tag component purpose and usage
  - Sizes and states
  - Customization and styling
  - Best practices for labeling and categorization
  - Implementation guidelines
  - Accessibility considerations
  - Visual consistency and usability
---

import { QdsTab, QdsTabbar, QdsTitle } from '@quartzds/core-react'

import Accessibility from './accessibility/_accessibility.mdx'
import Implementation from './implementation/_implementation.mdx'
import Overview from './overview/_overview.mdx'
import Properties from './properties/_properties.mdx'

<div className="page-nav">
  <QdsTitle>Tag</QdsTitle>
  <QdsTabbar>
    <QdsTab text="Overview" panel="#tab-overview" />
    <QdsTab text="Properties" panel="#tab-properties" />
    <QdsTab text="Implementation" panel="#tab-implementation" />
    {/* <QdsTab text="🚧 Accessibility" panel="#tab-accessibility" /> */}
  </QdsTabbar>
</div>

<div id="tab-overview">
  <Overview />
</div>

<div id="tab-properties">
  <Properties />
</div>

<div id="tab-implementation">
  <Implementation />
</div>

<div id="tab-accessibility">
  <Accessibility />
</div>
