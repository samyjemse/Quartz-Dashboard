# Usage and limitations

Requirements: Python 3.11+, a local virtual environment and the Python packaging tools needed to install the project. Runtime calculations use only the standard library. The demo uses no token or network.

Windows PowerShell, from the repository root:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -e .
.\.venv\Scripts\quartz-intelligence.exe demo --output workspace\runs
```

The command prints the newly created run directory. Open its `dashboard.html` locally. Demo figures are synthetic, its sample-size threshold is illustrative, and its Jira extraction is deliberately stale relative to the configured demo date.

For local inputs, copy `examples/quartz-intelligence/config.example.json` to `workspace/config/analysis.json` and adapt it. Place a local CSV or JSON file at the configured path, relative to the JSON configuration. Map actual non-personal response IDs, recommendation question and satisfaction columns; remove a metric mapping if its question is absent. Replace the illustrative threshold and scales with approved values. Do not invent scales or questions. Example commands:

```powershell
.\.venv\Scripts\quartz-intelligence.exe doctor --config workspace\config\analysis.json
.\.venv\Scripts\quartz-intelligence.exe validate --config workspace\config\analysis.json
.\.venv\Scripts\quartz-intelligence.exe ingest --config workspace\config\analysis.json
.\.venv\Scripts\quartz-intelligence.exe analyze --config workspace\config\analysis.json --output workspace\runs
.\.venv\Scripts\quartz-intelligence.exe dashboard --run workspace\runs\RUN_ID
```

`doctor` without a config shows unconfigured states; with a config it inspects local files. `validate` also checks available survey mappings and fails on inaccessible or partial local inputs. `ingest` inspects local files but does not persist a curated dataset. `analyze` reads configured files again and creates a uniquely named run. `dashboard` creates a new file and refuses to overwrite an existing one. Exit codes: 0 success, 1 input or runtime error, 2 invalid CLI arguments. Run any command with `--help` for details.

The run contains a manifest, source audit, metrics, structured insights, summary and action plan. The dashboard is added by `demo` or `dashboard`. Raw rows, verbatims, mappings and credentials are not exported. The manifest contains source fingerprints and explicit dates, but not the complete configuration. A failed operation may leave a partial unique run; inspect and remove it manually if appropriate.

Limitations: no API connections, persisted ingestion, cross-source analysis, role/product filtering, mappings import, full dashboard views or Excel ingestion. Local JSON configuration is used instead of YAML. Inputs must use UTF-8 CSV or a JSON array of objects. Source freshness is assessed only with `as_of`, `extracted_at` and `freshness_days`; these are user-provided claims. No survey distribution chart is generated. Do not use the demonstration threshold as a Quartz policy.

To extend: add a source adapter with explicit permissions and tests; add versioned metric definitions and denominator tests; implement grain-compatible analyses with validated mappings, evidence and tests. Update the source contracts, metric dictionary and coverage matrix together. Do not connect a service or assume its API until its official specification and permissions are verified.

For Copilot, open this repository, start a new local chat, type `/quartz-intelligence`, and select the skill. Alternatively open Chat: Open Customizations and inspect Workspace Skills. Test automatic selection separately with a matching prompt. Discovery has not been verified from this session; see [VS Code Agent Skills](https://code.visualstudio.com/docs/copilot/customization/agent-skills).

Example requests:
- Use quartz-intelligence to check available sources.
- Analyze this scorecard and explain coverage limitations.
- Compare adoption, satisfaction and support by product, and identify what is unavailable.
- Generate the dashboard from the latest local imports.
