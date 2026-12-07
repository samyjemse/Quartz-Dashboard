---
name: qds-documentation
description:
  'Use when checking Quartz component usage, accessibility, design patterns or
  implementation guidance. Searches local QDS documentation. Available directly
  to agents and users; no legacy router prerequisite. Read this skill in full.'
---

# Search QDS Documentation

Search the local QDS documentation base.

## Rules

- **NEVER guess or hallucinate** paths, URLs, titles, versions, or dates. Only
  use facts from files you have read.
- **Read files ONLY IN `.github/skills/qds-documentation/references`**. Never
  search or read workspace files except the root `package.json`.
- **ALWAYS omit attribute from generated code when value equals default**
- Do NOT mix consumer ("Build") and contributor ("Contribute") pages.
- Do NOT edit any file — read only.

## Choose your path

| Query type                                                       | Path              |
| ---------------------------------------------------------------- | ----------------- |
| Specific component by name (e.g. "button", "card", "data-table") | **Fast track**    |
| General question or topic search                                 | **Full workflow** |

---

## Fast track — component guidelines

### 1. Locate the component folder

| Library      | Base path                                                                         |
| ------------ | --------------------------------------------------------------------------------- |
| **Core**     | `.github/skills/qds-documentation/references/1_core/3_build/components/<NAME>/`   |
| **Websites** | `.github/skills/qds-documentation/references/3_websites/build/components/<NAME>/` |

If the folder does not exist at the expected path → use **Full workflow**.

> No component documentation exists for "apps-industry".

**Which library:**

- `qds-` prefix → Core first.
- `qds-web-` prefix → Websites first.
- Unsure → try Core, then Websites. Whichever folder exists wins.

### 2. Read the component partials

Every component folder contains these files (not listed in `sitemap.json`):

| File                                 | Content                    | Read when        |
| ------------------------------------ | -------------------------- | ---------------- |
| `<NAME>.mdx`                         | Master page                | Always           |
| `overview/_overview.mdx`             | General usage & guidelines | Always           |
| `properties/_properties.mdx`         | Designer guidelines        | Design questions |
| `implementation/_implementation.mdx` | Developer guidelines       | Code questions   |
| `accessibility/_accessibility.mdx`   | Accessibility guidelines   | A11y questions   |

**Always** read the master page and `_overview.mdx`. Then read matching
partials.

---

## Full workflow — general questions

For topic searches, conceptual questions, or when fast track fails.

1. **Read sitemap:** `.github/skills/qds-documentation/references/sitemap.json`
   (flat array of `{ file, title, summary }`).
2. **Pick 5–10 candidates** by matching `summary`/`title` to the query. Read
   first 50 lines of each; check `answersTo` and `topics` in front matter.
3. **Narrow down** to top matches; read fully. If a match is a component page,
   also read its partials (table above).
4. If nothing matches, broaden criteria and repeat step 2.

**Relevance priority:** `answersTo` > `topics` > `summary`/`title` keyword.

---

## Computing page URLs

Transform file paths to public URLs:

1. Strip `.github/skills/qds-documentation/references/` prefix and `.mdx`
   suffix.
2. Remove `1_core/` segment (if present).
3. Strip numeric prefixes from segments (`3_build/` → `build/`).
4. Deduplicate last two segments if identical (`button/button` → `button`).
5. Prepend `https://quartz.se.com/`, append `/`.

### Examples

| File path                                                                                       | URL                                                                  |
| ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `.github/skills/qds-documentation/references/1_core/3_build/components/button/button.mdx`       | `https://quartz.se.com/build/components/button/`                     |
| `.github/skills/qds-documentation/references/3_websites/build/components/hero/hero.mdx`         | `https://quartz.se.com/websites/build/components/hero/`              |
| `.github/skills/qds-documentation/references/3_websites/build/design-patterns/cards-layout.mdx` | `https://quartz.se.com/websites/build/design-patterns/cards-layout/` |
| `.github/skills/qds-documentation/references/1_core/3_build/1_foundations/color/color.mdx`      | `https://quartz.se.com/build/foundations/color/`                     |

---

## Response format

**Direct question:**

- **Answer** — direct response
- **Guidelines** — relevant best practices
- **Links** — computed public URLs
- **Related** — up to 3 related topics

**Exploration query:** structured summary of findings.
