# Foundation layout principles

This file contains the **mandatory foundation principles** that apply to every
layout task. Read this first before any scenario-specific rules.

Quartz is designed for the **content-first approach**: organize content before
defining and applying the visual layout.

## Content hierarchy guidelines

Quartz organizes content into four distinct layers (plus an accessory
pseudo-layer):

| Layer                  | Purpose                                 | Visual role                             |
| ---------------------- | --------------------------------------- | --------------------------------------- |
| **Main**               | Central area, primary content focus     | Background, largest visual weight       |
| **Panel**              | Secondary content, always visible       | Floating boxes anchored to sides/bottom |
| **Navigation**         | Primary navigation bar + global toolbar | Floating above panel layer              |
| **Popup**              | Dialogs, notifications, onboarding      | Topmost, modal backgrounds blurred      |
| **Accessory** (pseudo) | Tooltips, dropdowns, menus              | Floats over any other layer             |

Each layer supports nested content organization into **root**, **section**, and
**subsection** levels:

| Level          | Purpose                                                          |
| -------------- | ---------------------------------------------------------------- |
| **Root**       | Introductory content, optional top-level title (layer-dependent) |
| **Section**    | Primary content organization, may have section titles            |
| **Subsection** | Finer granularity within sections, supports importance levels    |

The following set of layer/level combinations are enabled by the following
utility classes:

|                | Main                  | Panel                  | Navigation                  | Popup                  | Accessory               |
| -------------- | --------------------- | ---------------------- | --------------------------- | ---------------------- | ----------------------- |
| **Root**       | `qds-main`            | `qds-panel`            | `qds-navigation`            | `qds-popup`            | `qds-accessory`         |
| **Section**    | `qds-main-section`    | `qds-panel-section`    | `qds-navigation-section`    | `qds-popup-section`    | `qds-accessory-section` |
| **Subsection** | `qds-main-subsection` | `qds-panel-subsection` | `qds-navigation-subsection` | `qds-popup-subsection` | ❌ Not allowed          |

> The **main** and **panel** layers are the most commonly used for organizing
> content.

### Additional subsection classes

Subsections support three emphasis levels to establish visual priority. Append
the following utility classes to incluence the importance of subsections:

| Level          | When to use                             | Utility class    |
| -------------- | --------------------------------------- | ---------------- |
| **Standard**   | Default for most subsections            | _(none)_         |
| **Subdued**    | Reduce emphasis of selected subsections | `qds-subdued`    |
| **Emphasized** | Draw attention to a few subsections     | `qds-emphasized` |

A subsection can be made fully interactive by appending the `qds-interactive`
class.

### Title component alignment

When using `<qds-title>`, the `layer` and `level` properties must match the
parent container's utility class:

```html
<!-- Correct -->
<div class="qds-main-subsection">
  <qds-title layer="main" level="subsection">Title matches parent</qds-title>
</div>

<!-- Incorrect — mismatched layer/level -->
<div class="qds-main-subsection">
  <qds-title layer="panel" level="subsection">Wrong layer</qds-title>
</div>
```

## Spacing concepts

**Padding** is hard-coded in utility classes. Remove any padding style or
Tailwind class, except the ones **removing** padding on specific edges.

**Gap** is controlled by the `qds-related` / `qds-unrelated` utility classes:

- `qds-unrelated`: all items relate equally to each other. The parent
  container's utility class applies this by default.
- `qds-related`: items relate more closely to each other than to their siblings.
  Wrap related siblings in a `<div>` with `qds-related` and a flex layout.

## Core layout rules (always apply)

- **Content-first**: organize content before choosing layouts.
- **Respect layer/level combinations**: never mix levels from different layers,
  e.g. `qds-panel-subsection` must not be used under `qds-main-section`.
- **Subsections must live in sections from the same level**, e.g.
  `qds-main-subsection` can only exist under `qds-main-section`.
- **Sections are mandatory**: except for introductory material, all content must
  be wrapped in a section (title can be omitted).
- **Don't nest subsections**: three levels max — root, section, subsection.
- **Align title layer/level with parent container**: never mismatch.
- Only apply importance at the **subsection level**.
- Don't emphasize all subsections from the same group — use contrast.
- Interactive subsections must contain **only static content** (no buttons, form
  fields).
- **Use utility classes** for spacing and structure — they implement all visual
  styles (padding, gap, color, elevation).

## Utility class quick reference

| Purpose                     | Utility class                   | Example usage                                       |
| --------------------------- | ------------------------------- | --------------------------------------------------- |
| Layer container             | `qds-{layer}`                   | `<div class="qds-main">`                            |
| Section wrapper             | `qds-{layer}-section`           | `<div class="qds-main-section">`                    |
| Subsection wrapper          | `qds-{layer}-subsection`        | `<div class="qds-main-subsection">`                 |
| Unrelated spacing (default) | `qds-unrelated`                 | `<div class="flex qds-unrelated">`                  |
| Related spacing             | `qds-related`                   | `<div class="flex qds-related">`                    |
| Importance level            | `qds-subdued`, `qds-emphasized` | `<div class="qds-main-subsection qds-subdued">`     |
| Interactive                 | `qds-interactive`               | `<div class="qds-main-subsection qds-interactive">` |

## Workflow

1. Collect and **organize textual and visual content**.
2. Establish a **content hierarchy** to structure content meaningfully.
3. Review the current HTML structure and map layers/levels on the relevant tags.
4. Apply utility classes and remove any other class or style that conflicts with
   it, except classes/styles that reset padding on edges.
