---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

# Page settings
title: Themes and platforms

# Writing settings
intent: Use
voice: Useful
tone: Neutral
density: Concise
audience: Beginner

# Content overview
summary:
  This page explains how to use themes and platforms in Quartz, both in Figma
  and in code. It covers adjusting themes and platforms for appearance,
  selecting variable modes, and initializing themes and platforms in
  development.
answersTo:
  - How do I change themes and platforms in Figma for Quartz?
  - How do I adjust the appearance of components using themes and platforms?
  - What are the default themes and platforms provided by Quartz?
  - How do I apply a theme or platform to a frame in Figma?
  - How do I initialize themes and platforms in code for Quartz?
  - What is the difference between themes and platforms in Quartz?
  - How do I dynamically adjust themes and platforms in my project?
topics:
  - Themes and platforms in Figma
  - Adjusting appearance with themes and platforms
  - Default themes and platforms
  - Applying themes and platforms in Figma
  - Initializing themes and platforms in code
  - Dynamic theme and platform management
  - Quartz as a desktop-first design system
---

import IconHeader from '@site/src/IconHeader'
import {
  Angular,
  PagePlatformSelector,
  PlatformFilter,
  Reactt,
  Vue,
  WebComponents,
} from '@site/src/PlatformFilter'

import InitThemeAndPlatform from '../../installation/web-platform-setup/initialize/_init_theme-platform.mdx'

<IconHeader icon="moon-slash-sun">

# Themes and platforms

Quartz supports theming as well as platform management.

<PagePlatformSelector />

</IconHeader>

Quartz supports **Themes** that provide colors, as well as **Platforms** that
define spacing, sizing, and font behavior.

By default, _Dark_ and _Light_ themes are provided along with _Desktop_ and
_Mobile_ platforms.

:::tip Quartz is a _desktop-first_ design system

Components of the library are primarily created for desktop, then adapted for
mobile.

:::

## In Figma

First, check the [Figma setup guide][figma-setup] to enable the Quartz libraries
in your file.

Select any frame, then use the "Appearance" tab in the Figma design bar on the
right to adjust theme and platform ([variable modes][figma-variable-modes]):

<figure>

![](./figma-change-appearance-1.webp)

<figcaption>Toggle the Platform and Theme variable modes in the "Appearance" tab.</figcaption>
</figure>

:::tip Don't see _Platform_ or _Theme_ in the "Appearance" section?

That's normal: they're hidden by default by Figma.

:::

To change a theme or platform, click the "Apply variable mode" icon:

<figure>

![The "Apply variable mode" icon in the "Appearance" section](./figma-change-appearance-2.webp)

</figure>

Then choose the theme or platform you want to apply to the selected frame:

<figure>

![Choose a theme or platform from the dropdown menu](./figma-change-appearance-3.webp)

</figure>

## In code

First, see the [Development setup guide][dev-setup] to install the themes and
platforms for your project and adjust them dynamically to the user's context.

<InitThemeAndPlatform />

[figma-setup]: /build/installation/figma-setup/
[figma-variable-modes]:
  https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes#variable_modes
[dev-setup]: /build/installation/web-platform-setup#theme-and-platform
