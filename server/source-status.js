// SPDX-FileCopyrightText: © 2026 Schneider Electric
//
// SPDX-License-Identifier: Apache-2.0

const sharedSources = [
  {
    id: 'github',
    name: 'GitHub organization',
    required: ['GITHUB_TOKEN', 'GITHUB_ORG', 'GITHUB_REPOSITORIES'],
  },
  {
    id: 'githubProject',
    name: 'GitHub Project',
    required: ['GITHUB_TOKEN', 'GITHUB_PROJECT_OWNER', 'GITHUB_PROJECT_NUMBER'],
  },
  {
    id: 'githubAdoption',
    name: 'GitHub package adoption',
    required: ['GITHUB_TOKEN', 'GITHUB_ADOPTION_REPOSITORIES'],
  },
  {
    id: 'ga4',
    name: 'Google Analytics 4',
    required: ['GA4_PROPERTY_ID'],
    credentialAlternatives: [
      ['GOOGLE_APPLICATION_CREDENTIALS'],
      ['GOOGLE_AUTH_MODE'],
    ],
  },
  {
    id: 'jfrog',
    name: 'JFrog Global Artifactory',
    required: ['JFROG_BASE_URL', 'JFROG_ACCESS_TOKEN', 'JFROG_REPOSITORIES'],
  },
  {
    id: 'jiraServiceManagement',
    name: 'Jira Service Management',
    required: ['JSM_BASE_URL', 'JSM_API_TOKEN'],
  },
  {
    id: 'figma',
    name: 'Figma',
    required: ['FIGMA_ACCESS_TOKEN', 'FIGMA_TEAM_ID'],
  },
  {
    id: 'chromatic',
    name: 'CI and Chromatic',
    required: ['GITHUB_TOKEN', 'GITHUB_ORG', 'GITHUB_REPOSITORIES'],
  },
]

const getMissingVariables = (source, environment) => {
  const missing = source.required.filter((name) => !environment[name]?.trim())
  if (source.credentialAlternatives) {
    const hasAlternative = source.credentialAlternatives.some((variables) =>
      variables.every((name) => {
        const value = environment[name]?.trim()
        return name === 'GOOGLE_AUTH_MODE' ? value === 'adc' : Boolean(value)
      }),
    )
    if (!hasAlternative) {
      missing.push(...source.credentialAlternatives.flat().filter((name) => !missing.includes(name)))
    }
  }
  return missing
}

export const getSourceStatuses = (environment = process.env) => ({
  checkedAt: new Date().toISOString(),
  sources: [
    ...sharedSources.map((source) => {
      const missing = getMissingVariables(source, environment)
      return {
        id: source.id,
        name: source.name,
        state: missing.length === 0 ? 'configured' : 'needs-configuration',
        missing,
      }
    }),
    {
      id: 'scorecard',
      name: 'Scorecard survey',
      state: 'manual-import',
      missing: [],
    },
  ],
})
