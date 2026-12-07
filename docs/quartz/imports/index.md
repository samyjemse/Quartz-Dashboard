# Turn code to a Figma mockup

**Goal**: Generate a Figma design mockup from existing code or a running web
app, assembled from design system components.

**Workflow**:

| Step                        | Skills / Tools                | Goal                                                                                                         |
| --------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 1. Load Figma skill         | `figma-generate-design`       | Load the Figma design generation guidance.                                                                   |
| 2. Discover components      | `search_design_system`        | Find design system components matching the UI elements in the code.                                          |
| 3. Create target file       | `create_new_file` (if needed) | Create a new Figma file if the user has not provided one.                                                    |
| 4. Capture layout           | `generate_figma_design`       | For web apps with a running dev server: capture a pixel-perfect screenshot of the page.                      |
| 5. Assemble from components | `use_figma`                   | For web apps with a running dev server: build the screen from imported design system components in parallel. |
|                             |                               | For non-web targets or static code: build the screen from design system components identified in step 2.     |
| 6. Refine layout            | `use_figma`                   | For web apps: refine the assembled output to match the screenshot layout, then delete the screenshot frame.  |

**Outputs**:

- A Figma file or frame containing the mockup assembled from Quartz design
  system components.

**Additional rules**:

- **Never recreate components from scratch in Figma** if a match exists from
  `search_design_system`. Always import matched components via
  `importComponentByKeyAsync` or `importComponentSetByKeyAsync`.
- `generate_figma_design` output is a pixel-perfect layout reference only — the
  `use_figma` frame is the deliverable.
