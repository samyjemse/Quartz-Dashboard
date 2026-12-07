---
name: qds-core-api
description:
  'Use when selecting or implementing Quartz Core components, or checking props,
  methods, events and slots from @quartzds/core. Available directly to any agent
  or user; no router prerequisite. Read this skill in full before acting.'
---

# QDS Core API Lookup

Look up components and their API from `@quartzds/core`. Provide answer for
native web components if no framework is provided in the request.

## Rules

- Use this skill directly for a bounded API lookup. The calling agent may
  combine its results with documentation, layout, and UX skills.
- **NEVER guess APIs.** Only use data from reference files.
- **Read files ONLY IN `.github/skills/qds-core-api/references`**. Never search
  or read workspace files except the root `package.json`.
- **Version resolution:** read `@quartzds/core` version from the workspace
  `package.json`. If absent, use the highest semver version directory in
  `.github/skills/qds-core-api/references`. Never invent props or fall back.
- **NEVER read files from the workspace**, except `package.json` to determine
  the version to use.
- **ALWAYS return API specs in Markdown table format**.

## Scenarios

### A - Decide which components to use

Use when you need to identify which QDS components match a set of UI
requirements, without knowing the exact component tags in advance.

**Workflow**:

- Find the library version in use in the workspace `package.json`. If not
  available, use the latest version in the `references` folder.
- Load the `.github/skills/qds-core-api/references/<VERSION>/index.md` files to
  see all the components provided by the library.
- Assess the list of relevant components based on provided context.
- For each selected component, read the
  `.github/skills/qds-core-api/references/<VERSION>/<COMPONENT>.md` file to get
  full API details. Do not read file if the index says there's no entry for the
  API you're looking (e.g., don't read component file with no methods in the
  index if you don't need methods).

**Outputs**:

- A list of relevant components, with the rationale for choosing them.
- For each component, API specs + one example code snippet in context.

**Additional rules**:

- Provide only **one code example per component**, in context.
- **DO NOT provide complex code examples** combining multiple components.

### B - Get the API of specific component(s)

Use when you have specific component tag(s) and want their API reference only,
without any code snippets or usage guidance.

**Workflow**:

- Find the library version in use in the workspace `package.json`. If not
  available, use the latest version in the `references` folder.
- For each component in the request, read the
  `.github/skills/qds-core-api/references/<VERSION>/<COMPONENT>.md` file to get
  full API details.

**Output**: For each component, only the API specs, nothing more.

**Additional rules**:

- **DO NOT provide any code example.** Stick to the API only.

### C - Get a code snippet for a single component

Use when you have a specific component tag and want a practical code snippet in
the requested framework — nothing more, no API spec.

**Workflow**:

- Find the library version in use in the workspace `package.json`. If not
  available, use the latest version in the `references` folder.
- Read the `.github/skills/qds-core-api/references/<VERSION>/<COMPONENT>.md`
  file to get full API details.
- Generate the code snippet in native web components by default, or adapt to the
  framework provided in the request.

**Output**: A single code snippet for the component in context.

**Additional rules**:

- **Accept ONLY ONE component.** Reject requests involving more than one
  component.
- **DO NOT provide the full API.** Stick to the code examples only.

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
