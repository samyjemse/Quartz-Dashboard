# Audit code against Quartz guidelines

**Goal**: Review existing code for conformance to Quartz guidelines — correct
component usage, prop naming, accessibility, and deprecated APIs. One file at a
time.

**Workflow**:

| Step                         | Skills              | Subagents mode | Goal                                                                           |
| ---------------------------- | ------------------- | -------------- | ------------------------------------------------------------------------------ |
| 1. Explore workspace         |                     |                | Determine the framework, package manager, and Quartz libraries already in use. |
| 2. Analyze file              |                     |                | Identify all UI components currently in use (Quartz or native).                |
| 3a. Get Quartz components    | `qds-*-api`         | Parallel       | Identify matching + equivalent components from Quartz libraries                |
| 3b. Audit layout structure   | `qds-layout`        | Parallel       | Get Quartz layout fixed on the code to review                                  |
| 4. Fetch guidelines          | `qds-documentation` |                | Get guidelines and known pitfalls for all QDS components found in step 3a.     |
| 5. Compare against standards |                     |                | Cross-reference code against fetched guidelines and API specs.                 |
| 6. Report findings           |                     |                | List each finding with file location, issue description, and suggested fix.    |

**Outputs**:

- An audit report listing each finding with: file location, issue description,
  and suggested fix.
- Suggestion of the next files to audit

**Additional rules**:

- **Do not audit more than one file at a time.** Stay focused and relevant.
- **Do not rewrite code automatically.** Report findings only and let the user
  decide what to fix.
- Flag deprecated props or patterns explicitly and link to the replacement.

## Prompt templates

**STRICTLY USE** this the following templates when creating subagents for
skills.

### `qds-*-api` skills

```text
Provide API tables for the following components:
- <LIST OF KNOWN QDS COMPONENTS>

Identify which QDS components match these UI elements, and provide their full API:
- <LIST OF NON-QDS COMPONENTS>
```

### `qds-layout` skill

```text
Apply Quartz layout to the following UI code (for <FRAMEWORK>), and report **ONLY** the list of fixes to apply:

<PASTE THE CODE FROM FIGMA DESIGN CONTEXT HERE>
```

### `qds-documentation` skill

```text
Provide all guidelines for the following components:
- <LIST OF ALL KNOWN QDS COMPONENTS>
```
