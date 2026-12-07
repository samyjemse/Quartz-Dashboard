# Generate UI code (no Figma)

**Goal**: Generate QDS component code from a wireframe, description, or written
specification, without a Figma file.

**Workflow**:

| Step                                | Skills                                       | Subagents mode | Goal                                                                                                             |
| ----------------------------------- | -------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------- |
| 1. Decompose the UI                 |                                              |                | Break the request into discrete UI elements and higher-level use cases (sections, forms, dialogs, blocks, etc.). |
| 2. Discover core components         | `qds-core-api`                               | Blocking       | Identify which QDS components match the UI elements and use cases from step 1.                                   |
| 3. Discover higher-level components | `qds-apps-industry-api` , `qds-websites-api` | Parallel       | For elements **not covered** by Core, identify matching components in industry/website libraries.                |
| 4a. Icons                           | `qds-se-icons-general`                       | Parallel       | Find icons for UI elements needing one.                                                                          |
| 4b. Guidelines                      | `qds-documentation`                          | Parallel       | Get guidelines for all identified components (focus on `_overview.mdx`, `_implementation.mdx`).                  |
| 5. Produce the final code           |                                              |                | Use the gathered APIs and guidelines, adapted to the target framework.                                           |

**Outputs**:

- Ready-to-use QDS component code adapted to the requested framework.

**Additional rules**:

- Complete the Core lookup before consulting higher-level library skills.
  Consult those skills only for elements not covered by Core.
- Skip icon dispatch if no UI element requires one.
- Print each step in the chat as you execute it.
