# Set up a Quartz project from scratch

**Goal**: Bootstrap a new project that uses Quartz Design System, from package
installation to a first working code scaffold.

**Workflow**:

| Step                          | Skills              | Subagents mode | Goal                                                                                                       |
| ----------------------------- | ------------------- | -------------- | ---------------------------------------------------------------------------------------------------------- |
| 1. Gather user input          |                     |                | Collect framework, brand, product type, business segment, and package manager preferences.                 |
| 2. Retrieve guidelines        | `qds-documentation` | Blocking       | Get setup and installation guidelines including the full setup example from the docs.                      |
| 3. Determine libraries        |                     |                | Decide which Quartz libraries should be used on the project based on provided input.                       |
| 4. Guide package installation |                     |                | Provide installation commands adapted to the detected package manager.                                     |
| 5. Generate scaffold code     |                     |                | Create minimal working code scaffold using components from documentation, adapted to the target framework. |

**Outputs**:

- Package installation commands.
- A minimal working code scaffold using the components.

**Additional rules**:

- Reject requests for frameworks other than Angular, React, Vue, or web
  components.
- Always suggest adding `qds-setup-skills` to the `prepare` script in
  `package.json` so skills stay up-to-date on every install.
