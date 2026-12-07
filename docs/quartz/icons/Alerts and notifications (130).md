---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Title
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
  Access the Title component documentation through tabbed sections for overview,
  properties, implementation, and accessibility.
answersTo:
  - What is the Title component?
  - How do I use the Title component?
  - Which properties does the Title component support?
  - How is the Title component implemented?
  - Where can I find accessibility guidance for the Title component?
  - How is the Title documentation organized?
  - Which tab contains the guidance I need for Title?
topics:
  - Title component
  - Component overview
  - Component properties
  - Component implementation
  - Accessibility guidance
  - Tabbed documentation
  - Content hierarchy
---

import { QdsTab, QdsTabbar, QdsTitle } from '@quartzds/core-react'

import Accessibility from './accessibility/_accessibility.mdx'
import Implementation from './implementation/_implementation.mdx'
import Overview from './overview/_overview.mdx'
import Properties from './properties/_properties.mdx'

<div className="page-nav">
  <QdsTitle>Title</QdsTitle>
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
