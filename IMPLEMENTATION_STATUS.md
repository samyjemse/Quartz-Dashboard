# Quartz Intelligence: implementation status

## Audit

- The repository is a standalone Vite and Node dashboard. Existing JavaScript scorecard calculations use fixed survey columns and conventions; the Python engine must require its own explicit mappings.
- VS Code's current documentation lists `.github/skills/` as a supported project skill location. Automatic discovery has not been tested for this skill.
- Python 3.11 is available locally. No Python project configuration was found at the repository root.
- Existing README and gitignore have uncommitted changes. Preserve them and make only additive changes.
- No live integration has been tested or modified for this work.

## Plan

- [x] Implement and test NPS and satisfaction calculations with explicit scale validation.
- [x] Add survey configuration validation and explicit mappings.
- [x] Add local CSV/JSON ingestion, source statuses, fingerprints and duplicate detection.
- [ ] Complete run manifests, evidence-based analyses and reports; survey-only reporting is implemented.
- [ ] Complete the synthetic offline demonstration and accessible local dashboard; the current report covers survey and source availability only.
- [x] Add the Copilot skill, source contracts, metric definitions and usage documentation.
- [x] Run focused and end-to-end tests, then record results and remaining limitations.

## Decisions

- Use Python standard-library runtime modules, JSON configuration and local CSV/JSON files. The existing dashboard and integrations remain independent.
- Do not infer real survey questions, entity matches, active API connectivity or adoption denominators.
- The offline demonstration was run through the installed editable CLI. It reads synthetic CSV data and produces a unique run containing aggregate survey metrics, source statuses, insights, a Markdown summary, an action plan and an HTML report. It does not need a token or network access at runtime.
- The demo threshold of three responses is illustrative, not Quartz policy. API mode is unsupported; no remote connection was tested.
- The Python package is installed in the ignored `.venv/`. Installation of build tools may need network access; a fresh environment lacked `wheel` when tested without build isolation.

## Verification

- Python: 14 tests passed with `.venv/Scripts/python.exe -m unittest discover -s tests/quartz_intelligence -p 'test_*.py' -v`.
- Existing JavaScript: 77 tests passed with `node --test`.
- `quartz-intelligence demo --output workspace/runs` succeeded via the installed command. The generated HTML was opened in the browser. The report is a partial prototype, not the seven-view dashboard.
- Skill frontmatter and its five relative links were checked. Actual discovery and invocation in a fresh Copilot chat remain unverified; follow the manual procedure in the usage reference.
- GitHub Actions workflow was added without secrets or deployment; it has not been run on GitHub.

## Remaining work

1. Implement documented source-specific contracts, metadata validation and real API adapters only after their official interfaces and permissions are verified. No live integration is currently available in the Python engine.
2. Add validated mapping file ingestion, entity model and safe fact-level aggregation; test ambiguous links and double-count prevention with real join implementations.
3. Implement the eight requested cross-source analyses and their evidence, coverage, period compatibility, confidence and recommendation rules. The current insights describe only aggregate survey results.
4. Implement observed and declared adoption, quality, consistency, efficiency, support and version metrics with business-approved definitions. Never derive product counts from downloads or claim visual changes are proven regressions.
5. Expand the offline demo with multiple synthetic BUs, repositories, versions, mappings, low-size segments and cross-source divergence. Support structured surveys and any additional formats required by actual exports.
6. Deliver the seven dashboard views, filters, metric definitions, distributions, mapping coverage and accessible empty states. Current HTML has only survey metrics, insights, source status and limitations.
7. Add explicit schema files, machine-readable behavioral evaluation cases and tests for unimplemented cross-source behaviors. Validate actual Copilot discovery in a fresh chat and CI execution after review.

## Business decisions required

- Confirm survey questions, scales, non-personal response IDs and approved minimum publication size.
- Define eligible product populations, source-to-product mappings, observation windows and freshness thresholds.
- Approve metric definitions, comparative baselines and rules for handling survey free text before using real data.
