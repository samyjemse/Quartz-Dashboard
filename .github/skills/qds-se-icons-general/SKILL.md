---
name: qds-se-icons-general
description:
   'Use when selecting Schneider Electric icons for Quartz controls, navigation
   or UI concepts. Uses @quartzds/se-icons-general reference names and guidelines.
   Available directly to agents and users; no legacy router prerequisite.
   Read this skill in full.'
---

# Pick the right SE General Icon

Select icons from `@quartzds/se-icons-general`.

## Rules

- **NEVER guess icon names.** Only use data from reference files.
- **Read files ONLY IN `.github/skills/qds-se-icons-general/references`**. Never
  search or read workspace files except the root `package.json`.
- If the required version's reference files are unavailable, STOP.
- **Always respect `guidelines`** — binding design constraints.
- Prefer specific icons over generic ones.
- If no icon is a strong match, say so explicitly.

## Workflow

1. **Resolve version** — read `@quartzds/se-icons-general` from `package.json`.
   If absent, use latest in `.github/skills/qds-se-icons-general/references/`.
2. **Load index** —
   `.github/skills/qds-se-icons-general/references/<version>/index.md`. If
   missing, stop.
3. **Identify intent** — what action/concept/object does the icon represent?
   Where will it appear?
4. **Find relevant groups** — from the index table, identify the
   category/group(s) most likely to contain matching icons based on group
   descriptions and icon names.
5. **Load group details** — read the corresponding
   `.github/skills/qds-se-icons-general/references/<version>/<Category>/<Group>.md`
   file(s) to access tags and guidelines.
6. **Match candidates** — match `tags` to intent (direct first, then semantic
   proximity).
7. **Check guidelines** — discard conflicting icons; follow redirects ("use Y
   instead").
8. **Pick best match** — tie-breakers: most direct tag match > fewer
   restrictions > more self-descriptive name.
9. **Output** — return icon `name` with reasoning based on tags/guidelines.

## Usage in code

```html
<qds-button icon-name="rocket" text="Launch"></qds-button>
```

Components accepting `icon-name`: `<qds-button>`, `<qds-link>`,
`<qds-menu-item>`, `<qds-nav-list-item>`.

## Brand icons

Brand icons use suffixes for color/style variants: `-black`, `-white`, `-color`,
`-monochrome`. Pick variant matching the UI background. Surface linked brand
guidelines.
