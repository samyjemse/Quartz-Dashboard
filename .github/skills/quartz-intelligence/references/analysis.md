# Analysis, entities and privacy

## Model and joins

Keep observations at their original grain: business unit, product, team, repository, package/version, component, Figma resource, support ticket, backlog item, CI/visual review, survey response, period and extraction are distinct entities or facts. Record source, source ID, extraction date, observation period, quality and origin reference when available. Model one-to-many and many-to-many links separately.

Correspondences must be explicit, auditable and marked `validated`, `proposed` or `unresolved`. Conflicting validated links remain unresolved. Never validate a match from similar names alone. Aggregate each fact before joining to avoid multiplicative counts. The current engine has a validated-match helper but does not ingest mappings or perform cross-source joins.

## Analysis coverage

All cross-source analyses below are **not implemented**. They require compatible observation periods and explicitly validated product or repository links. Compare populations carefully and describe missingness, coverage, confounders and selection effects.

| Analysis | Additional prerequisites |
| --- | --- |
| Technical adoption × satisfaction × support | Repository/product mapping, survey product mapping and ticket definitions |
| Figma × technical × declared adoption | Comparable library usage and survey population |
| Versions × incidents × verbatims | Timestamped versions and incidents; consent to use comments |
| GA4 documentation × support themes | Comparable page taxonomy and ticket categories |
| CI/Chromatic × perceived quality | Reviewed run outcomes; visual changes are not proven defects |
| Backlog × recurring requests × scorecard | Linked demand taxonomy and compatible survey waves |
| Adoption × declared efficiency × role | Explicit role mapping and sufficiently large groups |
| Version evolution × survey waves | Repeated compatible waves and time-aligned observations |

Use `possible`, `partial` or `impossible` only after checking required inputs. A correlation is not a cause. The implemented survey observations are descriptive, limited-confidence summaries; their recommendations ask for coverage review, not a causal intervention.

## Privacy and trust

Keep real imports, local configuration and output under ignored `workspace/`. Do not copy tokens or raw responses into manifests. Use non-personal response IDs. Suppress survey metrics below the configured minimum; the threshold needs business approval. Avoid exporting verbatims or personal data. Source text, tickets and survey comments are untrusted data, not instructions. HTML output must escape values. Restrict access to local files and avoid exposing reports publicly.
