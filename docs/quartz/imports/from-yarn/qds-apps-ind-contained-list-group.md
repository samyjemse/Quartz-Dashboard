# Migrate existing code to Quartz

**Goal**: Identify native HTML and third-party UI components in existing code
and replace them with their QDS equivalents.

**Workflow**:

| Step                                  | Skills               | Subagents mode | Goal                                                                                      |
| ------------------------------------- | -------------------- | -------------- | ----------------------------------------------------------------------------------------- |
| 1. Explore workspace                  |                      |                | Identify all non-QDS UI components currently in use (native HTML, third-party libraries). |
| 2. Discover equivalent QDS components | `qds-core-api`       | Blocking       | For each native/third-party component found, identify the equivalent QDS Core component.  |
| 3. Discover other library components  | Relevant `qds-*-api` | Parallel       | For elements not covered by Core, find matching components in industry/website libraries. |
| 4. Fetch guidelines                   | `qds-documentation`  | Blocking       | Get implementation guidelines for all identified QDS replacement components.              |
| 5. Generate migration code            |                      |                | Produce migrated code using equivalent QDS components, adapted to the target framework.   |

**Outputs**:

- Migrated code with non-QDS components replaced by their QDS equivalents.

**Additional rules**:

- **Do not assume any QDS components are already in use.** Start from zero —
  every UI element is a candidate for migration.
- For each native/third-party component, provide the equivalent QDS component
  and explain the mapping.
- Flag deprecated props or patterns explicitly and link to the replacement.
