---
# SPDX-FileCopyrightText: © 2026 Schneider Electric
#
# SPDX-License-Identifier: LicenseRef-Proprietary

title: Core layouts (forms, dialogs, data tables, lists)
intent: Use
voice: Useful
tone: Neutral
density: Detailed
audience: Mixed audience

summary:
  Layout patterns for Quartz Core components used in applications and HMI:
  form layouts, dialog structures, data table arrangements, list patterns,
  and control grouping.

answersTo:
  - How to structure forms with QDS Core components?
  - What layout rules apply to dialogs and overlays?
  - How to arrange data tables within the content hierarchy?
  - How to group controls with proper spacing?
  - When to use qds-related for control groups?

topics:
  - Form layouts
  - Dialog structures
  - Data table arrangements
  - List patterns
  - Control grouping
  - qds-related spacing
---

> **Scenario: Core layouts** — applies when organizing QDS Core components in
> application/HMI contexts. Always apply foundation principles first.

# Core layouts

## Forms

## Form layout structure

Forms follow the content-first hierarchy within a **main layer section**:

```html
<div class="qds-main-section">
  <qds-title>Form title</qds-title>
  <div class="flex flex-col qds-related">
    <!-- Related form fields — closer spacing -->
    <qds-input label="First name" />
    <qds-input label="Last name" />
  </div>
  <div class="flex flex-col qds-related">
    <!-- Another related group -->
    <qds-select label="Country" />
    <qds-input label="City" />
  </div>
  <div class="flex flex-row qds-related mt-4">
    <!-- Action buttons — always related -->
    <qds-button text="Cancel" />
    <qds-button text="Save" emphasis="primary" />
  </div>
</div>
```

## Form rules

- Group **related fields** using `flex` + `qds-related`.
- Action buttons are always a related group at the bottom.
- Use `flex-col` for vertical form layouts, `flex-row` for inline controls.
- Add top margin (`mt-4`) between unrelated groups for visual separation.

## Dialogs and Overlays

## Dialog structure

Dialogs live in the **popup layer**. Structure them with:

```html
<div class="qds-popup">
  <div class="qds-popup-section">
    <qds-title layer="popup" level="section">Dialog title</qds-title>
    <p>Dialog body content here.</p>
    <div class="flex flex-row qds-related mt-4">
      <qds-button text="Cancel" />
      <qds-button text="Confirm" emphasis="primary" />
    </div>
  </div>
</div>
```

## Dialog rules

- Use `layer="popup"` on all titles within dialogs.
- Section level for the dialog content wrapper (`qds-popup-section`).
- Action buttons in a related group at the bottom with top margin.
- Modal dialogs blur the background — ensure focus management.

## Data Tables

## Table layout within hierarchy

Data tables sit within a **main section** with toolbar/filters above:

```html
<div class="qds-main-section">
  <qds-title>Data table title</qds-title>
  <div class="flex flex-row items-center qds-related mb-4">
    <!-- Toolbar controls related to the table -->
    <qds-button text="Add" emphasis="primary" />
    <qds-input placeholder="Search..." />
  </div>
  <div class="overflow-x-auto">
    <table class="w-full">
      <!-- Table content -->
    </table>
  </div>
</div>
```

## Table rules

- Toolbar/filter controls are a **related group** above the table.
- Wrap tables in `overflow-x-auto` for responsive scrolling.
- Use `qds-main-subsection` for grouped table-related content if needed.

## Lists

## List structure

Lists follow the section/subsection pattern:

```html
<div class="qds-main-section">
  <qds-title>List title</qds-title>
  <div class="flex flex-col qds-related">
    <!-- Related list items -->
    <div class="qds-main-subsection">Item 1</div>
    <div class="qds-main-subsection">Item 2</div>
    <div class="qds-main-subsection">Item 3</div>
  </div>
</div>
```

## List rules

- Use `qds-related` for list items that belong to the same group.
- Each item is a subsection-level wrapper.
- For clickable list items, use `qds-interactive` on the subsection.

## Control Grouping

## When to use qds-related

Use `qds-related` whenever controls or content elements are **semantically
related**:

| Scenario               | Example                     |
| ---------------------- | --------------------------- |
| Form fields in a group | Name fields, address fields |
| Action buttons         | Submit/cancel pairs         |
| Toolbar controls       | Search + filter + sort      |
| Related list items     | Items in the same category  |

## Control grouping pattern

```html
<div class="flex flex-col md:flex-row qds-related">
  <qds-input label="Field A" />
  <qds-input label="Field B" />
  <qds-button text="Action" />
</div>
```

- Use `flex-col` for vertical stacking, add responsive breakpoints
  (`md:flex-row`) when appropriate.
- Always include `qds-related` for the tighter gap between related items.
- Add margins between unrelated groups.
