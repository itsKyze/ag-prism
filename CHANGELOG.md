# Changelog

All notable changes to **AG Prism** will be documented in this file.

## [1.0.9] - 2026-12-23

### Fixed
- Fixed native toggle switches (`Archived Only`, `Auto Pin`, `Show Automations`, `Show Plugins`, and `[role=switch]`) inside Antigravity overlay menus being distorted by `.rounded-full` pill-badge styles in `styles/style.css` (excluded `[role=switch]`, `[role=switch] *`, `.w-7`, and `.h-3`).
- Standardized all On/Off controls in the AG Prism Settings panel (`runtime/settings-panel.js`) as clear segmented **On | Off** buttons with distinct accent active and muted gray inactive styling.

## [1.0.8] - 2026-12-20

### Changed
- Rebranded project identity to **AG Prism** (`ag-prism`) across repository documentation, metadata, scripts, installers, runtime, and tests.
- Promoted release to stable **`v1.0.8`** (`2026-12-20`) with English-only release notes.
- Updated `.gitignore` to exclude Next.js `.next/` build artifacts under `landing/`.

### Fixed
- Resolved architecture and security gate failures (`Law 1`, `Law 2`, `Law 6b`) caused by untracked `landing/.next/` build outputs.
- Fixed stale `../cdp`, `../cli`, and `../runtime` import paths in CLI and test files.
