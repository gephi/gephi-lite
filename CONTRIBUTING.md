# Contributing to Gephi Lite

Thank you for your interest in contributing to Gephi Lite!

Gephi Lite is an open-source web application for visualizing and exploring networks and graphs. Contributions of all kinds are welcome, whether you are fixing a bug, improving the documentation, translating the application, or proposing a new feature.

This guide explains how to get started and how to contribute your changes to the project.

## Ways to contribute

There are many ways to contribute to Gephi Lite:

- **Report bugs:** Help us identify and understand issues.
- **Suggest features:** Share ideas to improve Gephi Lite.
- **Contribute code:** Fix bugs or improve existing code.
- **Improve documentation:** Help make Gephi Lite easier to understand and use by contributing to this [documentation repository](https://github.com/gephi/gephi-documentation)
- **Translate the application:** Help us translate Gephi Lite into new languages or improve existing translations through [Weblate](https://hosted.weblate.org/projects/gephi/gephi-lite/).

Every contribution is appreciated!

## Before you start

Before working on a change, we encourage you to:

1. Check the [GitHub issues](https://github.com/gephi/gephi-lite/issues) to see whether the bug or feature has already been reported.
2. If no suitable issue exists, open a new one describing your proposed change.
3. For new features or significant changes, don't hesitate to discuss your proposal with the core team. They help shape Gephi Lite's product vision and design, and can provide valuable feedback before implementation begins.

Please make sure that every pull request is linked to an issue that has been reviewed by the core team.

For small bug fixes or documentation improvements, the discussion can be lightweight, and you can generally get started once the issue has been created.

## Development setup

### Prerequisites

To develop Gephi Lite locally, you need:

- Git
- Node.js
- npm

### Clone the repository

Fork the repository on GitHub, then clone your fork:

```bash
git clone https://github.com/<your-username>/gephi-lite.git
cd gephi-lite
```

### Install dependencies

From the repository root, run:

```bash
npm install
```

### Start the development server

Run:

```bash
npm start
```

The application will be available at: `http://localhost:5173/gephi-lite`

The development server supports hot reloading, so changes are reflected in the browser as you work.

### Run tests

To run the unit tests:

```bash
npm test
```

To run the end-to-end tests, first install the Playwright browsers:

```bash
npx playwright install
```

Then run:

```bash
npm run test:e2e
```

If you modify the application's UI, you may need to update the corresponding Playwright screenshot snapshots.

### Build the application

To verify that the application builds correctly:

```bash
npm run build
```

## Project structure

Gephi Lite is organized as a monorepo.

The main packages are:

| Package | Description |
| --- | --- |
| `packages/gephi-lite` | The main Gephi Lite web application |
| `packages/sdk` | Core types and utilities, published as `@gephi/gephi-lite-sdk` |
| `packages/broadcast` | Helpers to control a Gephi Lite instance from another tab or frame, published as `@gephi/gephi-lite-broadcast` |

The application is built with TypeScript and React, using Vite. Graph rendering is handled by Sigma.js, while Graphology provides the graph model and algorithms.

When contributing, please make sure your changes are implemented in the appropriate package.

## Coding guidelines

We aim to keep the codebase readable, maintainable, and consistent.

When contributing code, please:

- Follow the existing coding conventions and patterns.
- Prefer clear and descriptive names.
- Keep changes focused on the problem being solved.
- Avoid introducing unnecessary dependencies.
- Consider edge cases.
- Add or update tests when appropriate.
- Update the documentation when your changes affect user-facing behavior or public APIs.

For UI changes, please also consider usability, accessibility, and responsive behavior.

### Internationalization (i18n)

Gephi Lite is available in multiple languages, and we want to keep translations consistent and up to date.

When adding or modifying application text as part of a code contribution:

- Make sure the source (`dev`), English (`en`), and French (`fr`) translation files are all updated.
- Do not leave missing translations in these language files.
- Keep translations consistent with the intended meaning and context of the application.

Translations into other languages are managed through [Weblate](https://hosted.weblate.org/projects/gephi/gephi-lite/). If you want to contribute new translations or improve existing ones, please use Weblate.

## AI-assisted contributions

We recognize that AI tools can be useful during development. However, we expect all contributions to be reviewed, understood, and validated by the contributor.

Please follow these rules:

- **AI must not be used to implement issues labeled `First good issue`.** These issues are intended to help contributors learn the codebase and gain experience contributing to Gephi Lite.
- **If AI tools are used in a pull request, their use must be explicitly mentioned in the PR description.** Please briefly explain how AI was used (for example, code generation, debugging, or documentation assistance).
- Contributors remain responsible for the quality, correctness, and maintainability of their contributions, regardless of whether AI tools were used.


## Pull request workflow

We use GitHub pull requests to review and integrate contributions.

### 1. Create a branch

Create a branch from the main development branch.

Branch names must follow this format:

```text
<contributor-prefix>/<human-readable-description>
```

The contributor prefix identifies the person working on the change. It is usually their username. If the username is too long, a shorter identifier can be used, typically consisting of the first letter of the first name followed by the first two letters of the last name.

**Examples:**

```bash
git checkout -b bsi/fixing-map-overlaps
git checkout -b jdoe/improving-graph-import
git checkout -b asm/adding-new-layout
```

Branch descriptions should be short, human-readable, and descriptive enough to identify the purpose of the work.

### 2. Make your changes

Implement your contribution and test it locally.

Please keep your changes focused. If your contribution involves multiple unrelated changes, consider splitting them into separate pull requests.

For new features, make sure the feature and its design have been discussed with the core team before implementation.

### 3. Commit your changes

Commit messages must start with a prefix identifying the package or area concerned, enclosed in square brackets.

The following prefixes are allowed:

| Prefix | Scope |
| --- | --- |
| `[gephi-lite]` | Changes to the main Gephi Lite application |
| `[sdk]` | Changes to the SDK |
| `[broadcast]` | Changes to the broadcast package |
| `[ci]` | Changes to GitHub CI configuration |
| `[doc]` | Documentation and README changes |

The commit message must start with one of these prefixes, followed by a concise description of the change.

Providing additional details or an explanation of the changes in the commit message is encouraged, but not mandatory.

**Examples:**

```text
[gephi-lite] fix graph import error handling
[sdk] improve typing
[broadcast] add support for new event
[ci] update Node.js version
[doc] improve contribution guide
```

Commit messages should be clear and descriptive enough to help understand the purpose of the change.

### 4. Push your branch

Push your branch to your fork:

```bash
git push origin <your-branch-name>
```

### 5. Open a pull request

Open a pull request against the main development branch of the Gephi Lite repository.

Your pull request should:

- Clearly explain what the change does.
- Explain why the change is needed.
- Reference the related issue, if applicable.
- Mention any important testing performed.
- Explicitly mention any AI tools used during the contribution.

### 6. Participate in the review

Maintainers may request changes or ask questions during the review process.

Please keep in mind that Gephi Lite is an open-source project maintained by volunteers.
As a result, reviewing and merging pull requests can sometimes take time, and we cannot guarantee a quick turnaround.

We appreciate your patience and understanding. Every contribution matters to us, and we will do our best to review your work as soon as we can.

Once your pull request is approved, a maintainer will merge it.

## Reporting bugs

If you find a bug, please open an issue on GitHub.

When possible, include:

- A clear and descriptive title.
- Steps to reproduce the issue.
- Expected behavior.
- Actual behavior.
- Your browser and operating system.
- Screenshots, recordings, or sample graph data when relevant.

## Feature requests

We welcome ideas for improving Gephi Lite.

Before proposing a new feature, please check whether a similar request already exists.

**Before implementing a new feature or opening a pull request for it, please contact the core team to discuss the feature and its design.**

This helps ensure that the feature aligns with the project's goals and avoids unnecessary implementation work.

## License

By contributing to Gephi Lite, you agree that your contributions will be distributed under the project's [GNU General Public License v3.0](LICENSE.md).

Thank you for helping make Gephi Lite better!
