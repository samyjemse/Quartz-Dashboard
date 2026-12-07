---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Select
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
  The select component allows users to choose one option from a dropdown list.
  This documentation includes an overview, properties, implementation
  guidelines, and accessibility considerations.
answersTo:
  - What is the purpose of the select component?
  - How do I implement a select component in my project?
  - What properties can be customized for a select component?
  - What are the accessibility guidelines for select components?
  - How do I ensure the select component is usable on both desktop and mobile?
  - How do I handle dynamic data loading in a select component?
  - What are the best practices for writing clear and concise select options?
topics:
  - Select component overview and usage
  - Customizable properties and states
  - Implementation and integration
  - Accessibility and usability
  - Platform and theme responsiveness
  - Dynamic data handling
  - Writing guidelines for select options
---

import { QdsTab, QdsTabbar, QdsTitle } from '@quartzds/core-react'

import Accessibility from './accessibility/_accessibility.mdx'
import Implementation from './implementation/_implementation.mdx'
import Overview from './overview/_overview.mdx'
import Properties from './properties/_properties.mdx'

<div className="page-nav">
  <QdsTitle>Select</QdsTitle>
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
