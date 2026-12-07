# Add Quartz to an existing project

**Goal**: Integrate Quartz Design System libraries into a project that already
has a codebase.

**Workflow**:

| Step                          | Skills              | Subagents mode | Goal                                                                                                     |
| ----------------------------- | ------------------- | -------------- | -------------------------------------------------------------------------------------------------------- |
| 1. Explore workspace          |                     |                | Determine the framework and package manager already in use. If not supported by Quartz, stop and notify. |
| 2. Gather user input          |                     |                | Collect brand, product type, business segment, and package manager preferences.                          |
| 3. Retrieve guidelines        | `qds-documentation` | Blocking       | Get setup and installation guidelines including the full setup example from the docs.                    |
| 4. Determine libraries        |                     |                | Decide which Quartz libraries should be used on the project based on provided input.                     |
| 5. Guide package installation |                     |                | Provide installation commands adapted to the detected package manager.                                   |

**Outputs**:

- Installation and setup commands.
- Propose to help migrating existing UI code
