<!--
SPDX-FileCopyrightText: © 2024 Schneider Electric

SPDX-License-Identifier: Apache-2.0
-->

# Quartz Dashboard

**Open the dashboard: https://samyjemse.github.io/Quartz-Dashboard/**

The site stays online and needs no local install. Each pull request publishes a
preview at `https://samyjemse.github.io/Quartz-Dashboard/pr-preview/pr-<number>/`.
See [Publish on GitHub Pages](#publish-on-github-pages) for how the data gets refreshed.

## Quartz Intelligence

The repository also contains an experimental, offline Python analysis engine and
the `quartz-intelligence` Copilot skill. It currently computes aggregate NPS and
satisfaction from explicitly mapped local CSV or JSON survey data. Local source
inspection does not test remote API connections; cross-source analyses are not
implemented. See [usage and limitations](.github/skills/quartz-intelligence/references/usage.md)
and [implementation status](IMPLEMENTATION_STATUS.md) before use.

Standalone dashboard for releases, delivery, adoption, support and user feedback.
It uses published Quartz Web Components, Schneider Electric tokens and icons.
No Core Foundations checkout or Storybook build is required.

## Run locally

Use Node 20.19+, 22.12+ or 24+, with Yarn 4.9.4.
Run all commands from this directory.

```sh
yarn install --immutable
yarn dev
```

On Windows networks that route external traffic through an automatic (PAC)
proxy, use `yarn.cmd dev:windows` instead. The launcher resolves the current
Windows proxy for GitHub, Figma and Google, enables Node's environment proxy
support and Windows certificate store, and keeps locally bypassed Jira/JFrog hosts direct. The configured
proxy service must be running. This launcher requires Node 24.5+ or 22.21+;
`yarn dev` remains available for other environments.

GitHub Packages requires `YARN_NPM_AUTH_TOKEN` with `read:packages` and SSO
authorization for `quartzds`. Set the variable locally before installing;
never store its value in the repository. Yarn does not read the npm user token automatically.
On Windows, use `yarn.cmd` if PowerShell blocks `yarn.ps1`.

For development, the UI runs on http://127.0.0.1:5173 and the API on port 4179.
Share https://samyjemse.github.io/Quartz-Dashboard/ with other people, not the
local address.
If the UI port is occupied, Vite reports the available port it selected.
Configure integrations in `.env` using `.env.example` as the reference.
Keep credentials outside version control. Any relative credential-file path
must resolve from this project root.

## Validate

```sh
yarn test
yarn build
```

The build is generated in `dist/`. The published site at
https://samyjemse.github.io/Quartz-Dashboard/ needs no server: it reads the JSON
snapshots described below. To host the live version elsewhere, deploy the
frontend together with the API or forward `/api` requests to the server.

## Publish on GitHub Pages

The `Pages` workflow builds a static copy of the dashboard and publishes it to
the `gh-pages` branch:

- `main` goes to the site root, https://samyjemse.github.io/Quartz-Dashboard/.
  The workflow also refreshes it every day at 05:00 UTC.
- Each pull request gets a preview under `pr-preview/pr-<number>/`. The workflow
  removes it when the pull request closes.

The site has no live API. During the build, `scripts/snapshot-api.js` starts the
server, captures every endpoint the UI reads and writes the JSON next to the
assets. `VITE_STATIC_API=true` makes the UI read those files. The workflow first
restores the files already on `gh-pages`, so an endpoint that fails keeps its
last published data. `api/snapshot.json` records when each endpoint was captured.

GitHub Actions cannot reach JFrog, Jira or GA4 (company network and local Google
credentials). Publish them from a machine on the network:

```sh
corepack yarn publish:data
```

The command captures every endpoint and pushes `api/` to `gh-pages`. A Windows
scheduled task, `Quartz Dashboard - publish data`, runs it every day at 08:00
while the PC is on and writes its output to
`%LOCALAPPDATA%\Quartz-Dashboard\publish-data.log`.

To publish a survey export, pass the CSV or XLSX file:

```sh
corepack yarn publish:data --survey "path/to/survey.csv"
```

Only the aggregated scores leave the machine, never the raw responses. The site
shows the published survey until someone publishes a newer one. A survey that a
visitor imports in their browser replaces it for that visitor only, as long as
it is newer.

The workflow reads tokens from repository secrets (`QUARTZ_PACKAGES_TOKEN`,
`DASHBOARD_GITHUB_TOKEN`, `DASHBOARD_PROJECT_TOKEN`, `JFROG_ACCESS_TOKEN`,
`JSM_API_TOKEN`, `FIGMA_ACCESS_TOKEN`, `GOOGLE_CREDENTIALS_JSON`) and the rest
of the configuration from repository variables. Everyone can read the published
snapshot.

## Structure

```text
src/                 Dashboard UI, components and metric calculations
server/              Read-only integration API, connectors and their tests
docs/quartz/         Imported Quartz reference documents, grouped by topic
index.html           Vite entry point
vite.config.js       Icon asset resolution and local API proxy
.env.example         Integration configuration template
scripts/             Local development launchers
yarn.lock            Locked application dependencies
LICENSES/            Retained license texts
```

Tests remain beside the code they cover. Imported references are not part of
the build; see [docs/quartz/README.md](docs/quartz/README.md).

## Agents and skills

VS Code discovers Quartz Orchestrator, Designer, Developer and Reviewer from
`.github/agents/`. Their specialized skills and reference resources are in
`.github/skills/`; the legacy `qds` router is optional. Imported flat copies
remain in `docs/quartz/` for provenance, not agent discovery.

Reference versions must be checked against the installed packages. A cached
API or icon reference is not proof of support in a different release.

Quartz Core `1.1.0-beta.1` is pinned under the `@quartzds/core-next` alias for native
table sorting. Brand assets use SE tokens `1.1.2`, Core icons `1.1.0` and General
icons `1.1.1`.

## Migration backup

The pre-migration archive is in the parent directory:
`core-foundations-dashboard-before-standalone-20261106-175020.zip`.
It contains source files, references and local configuration, including `.env`.
Treat it as sensitive. Dependencies, generated builds and `.git` are excluded;
Git history remains in this project. No remote repository was changed.
