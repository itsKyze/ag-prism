# Changelog

All notable changes to **AG Prism** will be documented in this file.

## [1.0.8] - 2026-12-20

### Changed
- Rebranded project identity to **AG Prism** (`ag-prism`) across repository documentation, metadata, scripts, installers, runtime, and tests.
- Promoted release to stable **`v1.0.8`** (`2026-12-20`) with English-only release notes.
- Updated `.gitignore` to exclude Next.js `.next/` build artifacts under `landing/`.

### Fixed
- Resolved architecture and security gate failures (`Law 1`, `Law 2`, `Law 6b`) caused by untracked `landing/.next/` build outputs.
- Fixed stale `../cdp`, `../cli`, and `../runtime` import paths in CLI and test files.
