# Contributing to Obsidian Prism

> **Architecture Constitution**: Before making code changes or submitting a Pull Request, please read the supreme engineering specification **[`.github/ARCHITECTURE.md`](./ARCHITECTURE.md)** (covering zero-dependency `L0->L4` DAG, module size ratchets, single version SSOT, antivirus hygiene and host security redlines, 9-locale rules, and automated fitness gates).

Thank you for contributing code, bug reproductions, and improvements to **Obsidian Prism**!

## Environment Prerequisites

- **Node.js >= 22.0.0** (using built-in `fetch`, `WebSocket`, `node:sqlite`, and `node:test` to maintain **0 runtime npm dependencies**).

## Repository Directory Conventions

- **Repository Root**: Reserved strictly for core metadata (`README.md`, `README.en.md`, `CHANGELOG.md`, `LICENSE`, `NOTICE`, `THIRD_PARTY_NOTICES.md`, `CITATION.cff`, `package.json`, `plugin.json`, `config.example.json`) and existing frozen runtime modules. **Do not add new documents, scripts, or temporary files to the repository root**.
- **`.github/`**: GitHub Actions workflows, Issue/PR templates, and community governance (`CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `ARCHITECTURE.md`).
- **`docs/`**: Contributors roster (`docs/CONTRIBUTORS.md`), architecture decision records (`docs/adr/`), and design specifications.
- **`scripts/`**: Packaging and build scripts, test runners (`scripts/run-tests.mjs`), and Windows helper scripts (`scripts/win/*.bat`).
- **`sidecars/` & `vendor/`**: Background daemon services and on-demand lazy channels.
- **`test/`**:
  - `test/helpers/`: Shared test fixtures (e.g., `test/helpers/mini-dom.mjs`; reuse existing helpers rather than copying DOM mocks).
  - `test/gates/`: Repository structure, link validity, naming, and hygiene gates (`npm run test:gates`).
  - **Test Naming Convention**: Append new regression tests to the corresponding domain-scoped test file, or name new test files by their domain (e.g., `settings-panel.test.mjs`). **Creating version-stamped test files like `v10x-*.test.mjs` or `issueXX-*.test.mjs` is strictly prohibited** (enforced by CI gates).

## Local Development & Verification Commands

```bash
# 1. Run instant repository structure, link, and hygiene gates
npm run test:gates

# 2. Fast development test cycle (skips heavy packaging and slow sandboxes)
npm run test:fast

# 3. Run full zero-dependency test suite (required before PR submission)
npm test

# 4. Start local 4-theme optical workbench (127.0.0.1:4321)
npm run workbench

# 5. Install and hot-deploy to local Antigravity plugin directory
npm run install:plugin
```

## Pull Request Checklist

1. Maintain **0 external runtime dependencies** (pure Node >= 22 built-in APIs + browser native Web APIs).
2. All changed files must use **UTF-8 without BOM and LF line endings**; `style.css` must remain **pure ASCII, 0 `:has()`, balanced brackets**, and Channel 1 across all 9 locales (+ `auto`) must remain `< 390,000 B`.
3. Never commit plaintext API keys, private internal URLs, local machine file paths, or compiled `.exe` / `.dmg` binaries.
4. Preserve the `GPL-3.0` license and attribution chains in `NOTICE` and `THIRD_PARTY_NOTICES.md`, and verify that `npm test` passes with `0 fail`.
