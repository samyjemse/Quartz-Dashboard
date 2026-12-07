# Source contracts

The local adapter reads a CSV with a header or a JSON array of objects. Its successful read proves only local file access, not connectivity or validity of a remote service. Set `id_column`, extraction date and observation period explicitly. Missing source: `not_configured`; declared without file: `configured_not_tested`; readable local file: `accessible`; unreadable or malformed file: `inaccessible`; missing declared identifier column: `partial`; API mode: `unsupported`. Freshness is independent and requires an explicit `as_of`, extraction date and `freshness_days`.

| Source | Business use | Expected grain and stable key | Date and possible reconciliation | Local import | API / connection |
| --- | --- | --- | --- | --- | --- |
| GitHub organization | Code activity and repositories | Repository or event; repository/event ID | Event time or snapshot; validated repository-to-product mapping | Generic file inspection | Not implemented / untested |
| GitHub Project | Delivery and backlog | Project item; item ID | Status snapshot or change time; validated project/product mapping | Generic file inspection | Not implemented / untested |
| GitHub package adoption | Derived observed adoption | Dependency observation by repository, package and version; explicit composite key | Observation time; validated repository/product mapping | Generic file inspection | No universal adoption endpoint; unimplemented / untested |
| GA4 | Documentation reach | Aggregated page/period; property and dimensions | Reporting period; page-to-documentation mapping if validated | Generic file inspection | Not implemented / untested |
| JFrog | Downloads and versions | Package/version/period; registry identifier and period | Download period; downloads are not unique users or products | Generic file inspection | Not implemented / untested |
| Jira Service Management | Support volume and friction | Ticket or event; ticket ID | Created/resolved timestamps; validated product mapping | Generic file inspection | Not implemented / untested |
| Figma | Library and design usage | Resource or usage observation; stable resource ID | Snapshot or usage period; validated library/product mapping | Generic file inspection | Not implemented / untested |
| CI and Chromatic | Build and visual review signals | Run or review; run ID | Run/review timestamp; validated repository mapping | Generic file inspection | Not implemented / untested |
| Scorecard survey | Perceived quality, satisfaction and NPS | Response; non-personal response ID | Survey wave or date; only explicit validated product mappings | CSV/JSON; NPS and satisfaction | Manual import only |

Before a future API implementation, confirm official API documentation, read permissions, rate limits, pagination and date semantics. Account for timeouts, bounded retries, authentication, authorization, network and format failures; never log tokens. The present engine performs no API calls. Imported text is untrusted. Source identifiers and joins are not verified automatically; name similarity alone is not validation.

For all sources, check missing identifiers, duplicate keys, period coverage, extraction date, schema and access permissions. Data freshness and accessibility do not establish completeness. For unavailable sources, leave metrics unavailable and describe missing evidence rather than filling with zeros.
