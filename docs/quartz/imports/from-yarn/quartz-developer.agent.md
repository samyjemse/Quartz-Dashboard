# SPDX-FileCopyrightText: © 2024 Schneider Electric
#
# SPDX-License-Identifier: Apache-2.0

name: 'Run Build'
description: 'Setup Node.js and perform a build'
inputs:
  node-version:
    description:
      'Version Spec of the version to use. Examples: 12.x, 10.15.1, >=10.15.0.'
  npm-token:
    description:
      'Token to authenticate with the NPM registry providing the SE brand'
  amplitude-server:
    description: URL of the Amplitude server collecting Storybook analytics
  amplitude-api-key:
    description: API key to send Storybook analytics to Amplitude
  angular-url:
    description: URL of the Angular Storybook deployment
  react-url:
    description: URL of the React Storybook deployment
  include-internal-stories:
    description:
      Whether or not to include the internal stories in the Storybook build
runs:
  using: 'composite'
  steps:
    - name: Enable Corepack
      run: corepack enable
      shell: bash
    - name: Setup Node.js
      uses: actions/setup-node@v4.4.0
      with:
        cache: 'yarn'
        node-version: ${{ inputs.node-version }}
    - name: Install dependencies
      if: inputs.npm-token == ''
      run: yarn install
      shell: bash
    - name: Install dependencies
      if: inputs.npm-token != ''
      env:
        NPM_TOKEN: ${{ inputs.npm-token }}
      run: |
        {
          echo "npmScopes:"
          echo " quartzds:"
          echo "  npmRegistryServer: https://npm.pkg.github.com/quartzds"
          echo "  npmAuthToken: $NPM_TOKEN"
        } >>.yarnrc.yml
        yarn add @quartzds/se-tokens@1.0.0 @quartzds/se-icons-core @quartzds/se-icons-general
        yarn link-brand-packages @quartzds/se-tokens @quartzds/se-icons-core @quartzds/se-icons-general
      shell: bash
    - name: Restore build cache
      uses: actions/cache@v4.2.4
      with:
        path: node_modules/.cache/turbo
        key: ${{ runner.os }}-turbo-${{ github.sha }}
        restore-keys: |
          ${{ runner.os }}-turbo-
    - name: Build
      env:
        STORYBOOK_AMPLITUDE_SERVER: ${{ inputs.amplitude-server }}
        STORYBOOK_AMPLITUDE_API_KEY: ${{ inputs.amplitude-api-key }}
        STORYBOOK_ANGULAR_URL: ${{ inputs.angular-url }}
        STORYBOOK_REACT_URL: ${{ inputs.react-url }}
        STORYBOOK_INCLUDE_INTERNAL_STORIES:
          ${{ inputs.include-internal-stories }}
      run: yarn build
      shell: bash
