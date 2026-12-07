---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Tooltip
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
  Access the Tooltip component documentation through tabbed sections for
  overview, properties, implementation, and accessibility.
answersTo:
  - What is the Tooltip component?
  - How do I use the Tooltip component?
  - Which properties does the Tooltip component support?
  - How is the Tooltip component implemented?
  - Where can I find accessibility guidance for the Tooltip component?
  - How is the Tooltip documentation organized?
  - Which tab contains the guidance I need for Tooltip?
topics:
  - Tooltip component
  - Component overview
  - Component properties
  - Component implementation
  - Accessibility guidance
  - Tabbed documentation
  - Contextual help
---

import { QdsTab, QdsTabbar, QdsTitle } from '@quartzds/core-react'

import Accessibility from './accessibility/_accessibility.mdx'
import Implementation from './implementation/_implementation.mdx'
import Overview from './overview/_overview.mdx'
import Properties from './properties/_properties.mdx'

<div className="page-nav">
  <QdsTitle>Tooltip</QdsTitle>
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
