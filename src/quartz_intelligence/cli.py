import argparse
import json
import sys
from pathlib import Path

from .analysis import survey_metrics
from .reporting import execute, render_dashboard
from .sources import SOURCE_IDS, inspect_sources, load_config


def main(argv=None):
    parser = argparse.ArgumentParser(prog="quartz-intelligence", description="Analyze local Quartz exports without contacting external services.")
    commands = parser.add_subparsers(dest="command", required=True)
    doctor = commands.add_parser("doctor", help="Show source states without accessing any API")
    doctor.add_argument("--config", help="Optional JSON configuration")
    for name in ("validate", "ingest", "analyze"):
        command = commands.add_parser(name, help=f"{name.title()} local input configuration")
        command.add_argument("--config", required=True, help="Path to JSON configuration")
        if name == "analyze":
            command.add_argument("--output", required=True, help="Directory for uniquely named runs")
    dashboard = commands.add_parser("dashboard", help="Create an offline HTML report for an existing run")
    dashboard.add_argument("--run", required=True, help="Run directory")
    demo = commands.add_parser("demo", help="Run the synthetic offline demonstration")
    demo.add_argument("--output", required=True, help="Directory for uniquely named runs")
    args = parser.parse_args(argv)
    try:
        if args.command == "doctor" and not args.config:
            print(json.dumps([{"source": source, "status": "not_configured"} for source in SOURCE_IDS], indent=2))
        elif args.command in ("doctor", "validate", "ingest"):
            config, base = load_config(args.config)
            statuses, datasets = inspect_sources(config, base)
            if args.command == "validate" and "scorecard" in datasets:
                survey_metrics(datasets["scorecard"], config.get("survey_mapping"), config.get("minimum_segment_size", 5))
            print(json.dumps(statuses, ensure_ascii=False, indent=2))
            if args.command == "validate" and any(item["status"] in ("inaccessible", "partial") for item in statuses):
                return 1
        elif args.command == "analyze":
            print(execute(args.config, args.output))
        elif args.command == "dashboard":
            print(render_dashboard(args.run))
        else:
            config = Path(__file__).resolve().parents[2] / "examples" / "quartz-intelligence" / "demo.json"
            run = execute(config, args.output, demo=True)
            render_dashboard(run)
            print(run)
        return 0
    except (OSError, ValueError, KeyError, TypeError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
