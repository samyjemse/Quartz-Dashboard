---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Switch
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
  The Switch component is a binary toggle used to enable or disable features,
  settings, or options. It provides visual feedback and supports various states,
  sizes, and customization options.
answersTo:
  - What is the purpose of the Switch component in Quartz?
  - When should I use a Switch instead of a Checkbox or Radio button?
  - What are the available sizes and states for the Switch component?
  - How do I customize the appearance and behavior of a Switch?
  - What are the best practices for using Switches in a user interface?
  - How do I implement and use the Switch component in my project?
  - What accessibility considerations apply to the Switch component?
topics:
  - Switch component purpose and usage
  - Binary toggle functionality
  - Sizes and states
  - Customization and styling
  - Best practices for user interaction
  - Implementation guidelines
  - Accessibility considerations
---

import { QdsTab, QdsTabbar, QdsTitle } from '@quartzds/core-react'

import Accessibility from './accessibility/_accessibility.mdx'
import Implementation from './implementation/_implementation.mdx'
import Overview from './overview/_overview.mdx'
import Properties from './properties/_properties.mdx'

<div className="page-nav">
  <QdsTitle>Switch</QdsTitle>
  <QdsTabbar>
    <QdsTab text="Overview" panel="#tab-overview" />
    <QdsTab text="Properties" panel="#tab-properties" />
    <QdsTab text="Implementation" panel="#tab-implementation" />
    <QdsTab text="🚧 Accessibility" panel="#tab-accessibility" />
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
