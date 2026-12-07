---
# SPDX-FileCopyrightText: © 2024 Schneider Electric
#
# SPDX-License-Identifier: Apache-2.0

name: 🔄 Repository handover and update ownership
about:
  Transfer repository ownership and hand over security and dependency update
  responsibilities
title: Repository handover and update ownership
labels: ['topic: dev', 'topic: security', 'topic: infra']
assignees: Takouaghouaiel, seyannisabel, quartz-fm, yanan-se, AlesiaSchneider
type: Task
---

- [ ] Update repository access rights
  - Go to "Settings > Collaborators and teams", and enter Sudo mode with the
    GitHub App
  - Remove the "Maintain" role from the current owner
  - Give the "Maintain" role to the new owner

- [ ] (Not Yet Implemented) Update the Rulesets as necessary

- [ ] If not done already, [create rules to organize your Outlook inbox][]

- [ ] Subscribe to PR notifications in this repository for security updates:
  - Go to the "Code" tab of this repository
  - Click the "Watch" button, then "Custom"
  - Check "Security alerts".

- [ ] Subscribe to PR notifications in this repository for dependency updates:
  - Go to the "Code" tab of this repository
  - Click the "Watch" button, then "Custom"
  - Check "Pull Requests".

- [ ] You may review your [global notification settings][] (for example, get
      daily digests instead of individual notifications).

[create rules to organize your Outlook inbox]:
  https://github.com/quartzds/general/issues/133
[global notification settings]: https://github.com/settings/notifications
