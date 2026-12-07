---
name: qds-layout
description:
  'Use when designing or implementing Quartz content hierarchy, layout helpers,
  related and unrelated spacing, sections and subsections. Available directly
  to agents and users; no legacy router prerequisite. Read this skill in full.'
---

# QDS Layout

Apply Quartz layout principles to provided code.

## Rules

- Return a bounded layout result. The calling agent coordinates other skills.
- **Read files ONLY IN `.github/skills/qds-layout/references`**. Never search or
  read workspace files except the root `package.json`.
- **NEVER guess layout rules or utility class names.** Only use facts from
  reference files.
- **NEVER guess APIs, icon names, or documentation content.**
- **ALWAYS omit attribute from generated code when value equals default.**

## Guidelines

Identify the guidelines you need, then read the corresponding
`.github/skills/qds-layout/references/<SCENARIO>.md` files **in full**.

| Gudelines                        | Topics                      | Reference file   |
| -------------------------------- | --------------------------- | ---------------- |
| **Foundation layout principles** | Mandatory layout principles | `foundations.md` |

## Workflow

1. Read the **Foundation layout principles** guidelines **in full**.
2. **Identify additional guidelines** matching the request and read the
   corresponding files **in full**.
3. Apply collected guidelines to the provided code
4. Return **ONLY** the resulting code.
