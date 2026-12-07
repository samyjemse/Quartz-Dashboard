---
name: qds
description:
  'Optional legacy Quartz workflow entry point. Use only when explicitly asked
  for the qds workflow. Specialized qds-* skills are independent and do not
  require this router. For coordinated design, implementation and review, use
  the Quartz Orchestrator agent.'
---

# QDS Router

This is an optional legacy workflow reference, not a prerequisite for Quartz
tasks. Agents may load specialized skills directly. The Quartz Orchestrator
agent owns routing for the workspace's multi-agent workflow.

## Routing rules

- **ALWAYS read skills in full**
- **ALWAYS read scenarios in full**
- Load specialized skills directly; delegation is optional and role-based.
- For multi-agent work, use Quartz Designer, Quartz Developer, and Quartz
  Reviewer through Quartz Orchestrator.
- **Do not present subagent results directly** to the user — use the results to
  provide **your** final results to the user.
- Verify component availability in the installed API and source. Do not infer
  availability from names or outdated lists.

## Framework adaptation

Quartz supports **web components, Angular, React, and Vue.** **REJECT request
for any unsupported framework.** In doubt, fall back to web components.

Adapt generated code to the requested framework using the table below:

| Concept      | Web component             | Angular                     | React                   | Vue                     |
| ------------ | ------------------------- | --------------------------- | ----------------------- | ----------------------- |
| Tag          | `<qds-button>`            | `<qds-button>`              | `<QdsButton>`           | `<qds-button>`          |
| Dynamic prop | `text="..."`              | `[text]="myVar"`            | `text={myVar}`          | `:text="myVar"`         |
| Boolean prop | `disabled`                | `[disabled]="true"`         | `disabled={true}`       | `:disabled="true"`      |
| Event        | `onQdsChange="handler()"` | `(qdsChange)="handler()"`   | `onQdsChange={handler}` | `@qds-change="handler"` |
| Method       | `el.method()`             | `ViewChild` + `el.method()` | `ref.current.method()`  | `ref.value.method()`    |

## Component naming convention

Quartz components have prefixes matching the library to which they belong:

- `qds-<prism>-<facet>-*`: Facet libraries (ex: `qds-apps-industry-*` -> Apps
  Industry facet library)
- `qds-<prism>-*`: Applications (`apps`) or Websites (`web`) prism libraries
- `qds-*`: Core components

When reading existing Quartz code, use these prefixes to group components by
libraries before fetching APIs.

## Routing workflow

Identify the scenario that best matches the user's intent from the table below,
then read the corresponding `.github/skills/qds/references/<SCENARIO>.md` file
**in full** as a legacy workflow reference. Its router-only delegation rules
do not apply to the independent skills or the Quartz role agents.

If no scenario matches, propose an alternative to the user and wait for their
approval.

| Scenario                             | Trigger                                                                             |
| ------------------------------------ | ----------------------------------------------------------------------------------- |
| `set-up-project-from-scratch.md`     | User wants to bootstrap a new project using Quartz                                  |
| `add-to-existing-project.md`         | User wants to integrate Quartz libraries into an existing codebase                  |
| `audit-code-against-guidelines.md`   | User wants to review existing QDS code for conformance with Quartz guidelines       |
| `migrate-to-quartz.md`               | User wants to replace native HTML or third-party UI components with QDS equivalents |
| `generate-figma-mockup-from-code.md` | User wants to generate a Figma design from existing code                            |
| `implement-figma-mockup.md`          | User provides a Figma URL and wants production-ready QDS code                       |
| `generate-ui-code-no-figma.md`       | User describes a UI to implement without a design file                              |

## Code generation rules (only for yourself)

- **NEVER guess APIs, icon names, or documentation content.**
- **ALWAYS omit attribute from generated code when value equals default**.
- **Always use these foundational Core components** over their native
  counterparts: `qds-title`, `qds-standalone-link`, `qds-inline-link`.
