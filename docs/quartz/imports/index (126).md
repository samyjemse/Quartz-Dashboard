---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Text area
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
  Access the Text area component documentation through tabbed sections for
  overview, properties, implementation, and accessibility.
answersTo:
  - What is the Text area component?
  - How do I use the Text area component?
  - Which properties does the Text area component support?
  - How is the Text area component implemented?
  - Where can I find accessibility guidance for the Text area component?
  - How is the Text area documentation organized?
  - Which tab contains the guidance I need for Text area?
topics:
  - Text area component
  - Component overview
  - Component properties
  - Component implementation
  - Accessibility guidance
  - Tabbed documentation
  - Multi-line inputs
---

import { QdsTab, QdsTabbar, QdsTitle } from '@quartzds/core-react'

import Accessibility from './accessibility/_accessibility.mdx'
import Implementation from './implementation/_implementation.mdx'
import Overview from './overview/_overview.mdx'
import Properties from './properties/_properties.mdx'

<div className="page-nav">
  <QdsTitle>Text area</QdsTitle>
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
