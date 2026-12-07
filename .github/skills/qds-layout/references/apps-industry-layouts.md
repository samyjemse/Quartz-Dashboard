---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

title: Apps Industry layouts (HMI, dashboards)
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

summary:
  Layout patterns for Quartz Apps Industry prism — HMI dashboards, machine
  status panels, operational metrics, and industry-specific app structures.

answersTo:
  - How to structure HMI dashboard layouts?
  - What layout rules apply to machine status panels?
  - How to arrange operational metrics in the content hierarchy?
  - When to use panel vs main layer for dashboard widgets?
  - How to organize KPI cards and gauges?

topics:
  - HMI dashboards
  - Machine status panels
  - Operational metrics
  - KPI cards
  - Dashboard widget arrangement
  - Panel layer usage in apps
---

> **Scenario: Apps Industry layouts** — applies when organizing QDS Apps
> Industry prism components for industrial applications, HMI interfaces, and
> operational dashboards. Always apply foundation principles first.

# Apps Industry layouts

## HMI Dashboards

## Dashboard structure

HMI dashboards typically use the **main layer section** with subsections for
different machine or system groups:

```html
<div class="qds-main-section">
  <qds-title>Production Line Dashboard</qds-title>
  <div class="flex flex-col md:flex-row qds-related">
    <!-- Related machine status panels -->
    <div class="qds-main-subsection flex-auto">
      <qds-title layer="main" level="subsection">Machine A</qds-title>
      <!-- Machine-specific content -->
    </div>
    <div class="qds-main-subsection flex-auto">
      <qds-title layer="main" level="subsection">Machine B</qds-title>
      <!-- Machine-specific content -->
    </div>
  </div>
</div>
```

## Dashboard rules

- Group machines/systems by **functional relationship** using `qds-related`.
- Each machine or system group is a subsection.
- Use importance levels (`qds-emphasized`) for critical alerts or priority
  machines.

## Machine Status Panels

## Panel layer usage in apps

Machine status panels often use the **panel layer** to float over the main
dashboard content:

```html
<div class="qds-main-section">
  <qds-title>Production Overview</qds-title>
  <!-- Main dashboard cards -->
</div>

<div class="qds-panel-section">
  <qds-title layer="panel" level="section">Machine Status</qds-title>
  <div class="flex flex-col qds-related">
    <div class="qds-panel-subsection">
      <!-- Machine status content -->
    </div>
  </div>
</div>
```

## Panel layer rules in apps

- Use `layer="panel"` on all titles within panel sections.
- Panel sections float above main content — use for secondary but always-visible
  info.
- Panel subsections cannot have nested subsections (no deeper than one level).

## Operational Metrics

## KPI card arrangement

Operational metrics and KPIs are typically arranged in a **card grid** within a
main section:

```html
<div class="qds-main-section">
  <qds-title>Key Performance Indicators</qds-title>
  <div class="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
    <!-- KPI cards -->
  </div>
</div>
```

## Metrics rules

- Use responsive grid: `md:grid-cols-2 xl:grid-cols-4` for KPI layouts.
- Emphasize critical metrics with `qds-emphasized` on their subsection wrapper.
- Group related metrics using `qds-related` when they share a functional
  relationship.

## Dashboard Widget Arrangement

## Widget grouping patterns

| Pattern               | When to use                       | Layout class                            |
| --------------------- | --------------------------------- | --------------------------------------- |
| **Equal groups**      | All widgets have equal importance | Default gap (no qds-related)            |
| **Functional groups** | Widgets related by function       | `flex flex-col md:flex-row qds-related` |
| **Priority emphasis** | Critical widgets need attention   | Add `qds-emphasized`                    |

## Example: Mixed widget layout

```html
<div class="qds-main-section">
  <qds-title>System Overview</qds-title>

  <!-- Unrelated primary metrics -->
  <div class="grid xl:grid-cols-3 gap-6 mb-6">
    <div class="qds-main-subsection qds-emphasized">
      <!-- Critical KPI -->
    </div>
    <div class="qds-main-subsection">
      <!-- Standard KPI -->
    </div>
    <div class="qds-main-subsection">
      <!-- Standard KPI -->
    </div>
  </div>

  <!-- Related operational controls -->
  <div class="flex flex-col md:flex-row qds-related">
    <div class="qds-main-subsection flex-auto">
      <qds-title layer="main" level="subsection">Control A</qds-title>
    </div>
    <div class="qds-main-subsection flex-auto">
      <qds-title layer="main" level="subsection">Control B</qds-title>
    </div>
  </div>
</div>
```

## HMI-Specific Layout Considerations

## Touch-friendly sizing

- Ensure interactive subsections have adequate tap targets on mobile/tablet.
- Use `qds-interactive` for tappable content areas.
- Full subsection tappable area (not just the title).

## Alert and status display

- Use importance hierarchy to convey urgency:
  - `qds-emphasized` for critical alerts
  - Standard for normal operational data
  - `qds-subdued` for informational/warning states
- Never use emphasis for decorative purposes.

## Responsive breakpoints

- HMI layouts should support multiple screen sizes (tablet, desktop, wall
  displays).
- Use responsive classes: `flex-col md:flex-row`,
  `grid-cols-1 md:grid-cols-2 xl:grid-cols-4`.
- Panel layer content may need to collapse or reposition on smaller screens.
