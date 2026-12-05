# AGENTS.md — Obsidian Prism Practical Development Contract & Anti-Corruption Redlines

> **Role & Scope**
> This document is the **active practical contract** that all AI coding agents (Antigravity Core / Swarm Workers / Claude Code / Codex / Cursor) must strictly follow when developing, fixing, optimizing, or reviewing within the **Obsidian Prism** repository.
>
> - Supreme Architecture Constitution & Engineering Laws: [`.github/ARCHITECTURE.md`](./.github/ARCHITECTURE.md)
> - Non-Negotiable Architecture Decision Records (ADRs): [`docs/adr/README.md`](./docs/adr/README.md)

---

## 1. Four-State Verifiable Delivery Law (Never Report False Completion)

**Every modification must strictly differentiate across the following 4 stages. Never report "Completed" to maintainers without passing all applicable stages**:

1. **Merged to Repo**: Code is cleanly merged into the primary integration repository, passing `npm run test:gates` (28/28) and all unit tests (`0 fail`).
2. **Hot-Synced to Host Machine**: Complete **0-DIFF sync** to the **active plugin root** (on Windows, check the running `obsidian-prism-watcher.exe --plugin-dir` target, e.g. `~/.gemini/config/plugins/obsidian-prism`, not just `%LOCALAPPDATA%\obsidian-prism`) via `copyUpdatedRuntimeFromRepo` / [`src/platform/install-manifest.cjs`](./src/platform/install-manifest.cjs) (handwritten omission-prone allowlists strictly forbidden; dead files eliminated; 100% verification that protected user configurations and wallpapers retain identical SHA-256 digests), `.bundle-cache` purged, and the `PrismDaemon` process restarted (parsing the `pid` field from JSON `.daemon.pid`).
3. **Native Binaries Recompiled**: Any modifications to C# / Swift source files under `installer/` (Watcher / Installer) require recompilation and binary replacement on the target machine before taking effect; otherwise, state explicitly: "**Inactive on host (stale binary)**".
4. **Verified Live on Host**: Verify visual polish and behavior inside a live Antigravity window via CDP DOM/CSSOM inspection and visual/2x screenshots (`profile-live-perf.mjs` must report `HEALTHY` and `probe-host-compat.mjs --live` must report `brokenCritical=0`).

> **Branching & Boundaries**: After every major merge, inspect `itsKyze/obsidian-prism` sync status and report discrepancies (only push `HEAD:refs/heads/main` to the integration repo; never touch uncommitted local drafts). All public cloud write actions (push / tag / Release / comments / closing issues) require explicit maintainer authorization.

---

## 2. 300Hz Experience & Visual Polish Redlines (No Class C Negative Optimizations)

**Performance optimization must deliver genuine resource reduction (Class A: compile-time flattening, on-demand channels, OffscreenCanvas Workers, WebGL Shader overhead elimination, DOM read/write separation, hot-path pruning). Never sacrifice visual fidelity or degrade UX just to inflate benchmark numbers**:

1. **Prohibit low-FPS `steps()` breaking GPU composite animations**: Loading spinners, thought sparks, reasoning slider sweeps, sidebar breathing dots, and skeleton shimmers must maintain silky-smooth `linear` / `ease-in-out` transitions in default tiers (`balanced` / `quality`). Never degrade them to 6–15fps stepped jumps.
2. **Prohibit stripping core overlay frosted glass or inducing scroll flicker in default tiers**: Overview, Drawer, Toast, SideQuestion, Fastpick, SlashMenu, and PeekSurface must preserve rich frosted-glass blur in default tiers (disabled only in `performance` power-saving tier or when `motion="off"`). Never repeatedly toggle `backdrop-filter` via `data-ag-perf-busy` / `stream-active` during scrolling or streaming, which induces jarring screen flicker.
3. **Prohibit window blur (`win-blur`) from freezing host status spinners on default tier**: When multitasking or monitoring agent execution across dual screens or background windows, host loading rings, ambient glows, and running status indicators must stay alive (only `performance` power-saving mode and custom Canvas elements requiring idle sleep should suspend upon focus loss).
4. **Prohibit indiscriminate use of layout-breaking `content-visibility: auto`**: Never apply `content-visibility: auto` with implicit `contain: paint` and inaccurate estimated heights directly to chat messages or code blocks, preventing sticky header breakages or jarring scroll jumps in long conversation threads.

---

## 3. Golden Paths

### 1) New Features, On-Demand Channels & Configuration Contracts
- **Sole Channel Registry**: Register new channels exclusively in [`src/channels/registry.cjs`](./src/channels/registry.cjs) (providing `configKeys`, `files`, `budgetBytes`, `shouldEnable()`, `build()`, and teardown routines in [`src/channels/channel-teardowns.cjs`](./src/channels/channel-teardowns.cjs)). When switched `off`, a channel must incur **0 compile overhead, 0 runtime injection, and 0 resident memory**. Never force heavy, non-critical modules into Channel 1 ([`runtime/ui-runtime.js`](./runtime/ui-runtime.js)).
- **Single-Source Configuration**: Declare keys, defaults, and validators in [`src/config/schema.cjs`](./src/config/schema.cjs), synchronize [`config.example.json`](./config.example.json), and verify parity across native implementations in [`installer/common/CdpClient.cs`](./installer/common/CdpClient.cs) and [`installer/macos/Common/CdpClient.swift`](./installer/macos/Common/CdpClient.swift) to avoid drift.
- **9 First-Class Locales**: Complete coverage for `zh-CN`, `zh-TW`, `en`, `ja`, `ko`, `es`, `fr`, `de`, and `tr` (strictly **0 Chinese characters** in non-CJK locales; no standalone `yue` dictionary or language options; strictly 0 forbidden external game terms).

### 2) Host Compatibility Fixes
- Before modifying selectors, run `node scripts/probe-host-compat.mjs --live` (or `--snapshot`) to locate real DOM anchors; **never write selectors based on guesswork**.
- Consolidate cross-module host UI selectors inside [`src/compat/host-selectors.cjs`](./src/compat/host-selectors.cjs) and tag call sites with `@host-compat` to prevent fragmented, brittle hardcoding.
- Preserve host-compat UI invariants on Antigravity v2.38.0+: skip injecting `.ag-cs-model-glyph` when a native `[data-testid="model-selector-icon"]` / `img[data-icon]` already exists, and keep `.surface-composer [role="listbox"]` `position: absolute; bottom: 100%; top: auto` (never `position: relative`, which stretches `.surface-composer` and flips the `/` menu below the Home composer).

### 3) Atomic Disk Writes & Hot Sync
- Installation, upgrades, and hot sync must strictly follow the atomic transaction specifications in [`src/platform/install-manifest.cjs`](./src/platform/install-manifest.cjs). Direct overwrites or accidental deletion of protected user assets (`config.json`, `obsidian-prism-*.json`, `custom.css`, `vendor/wallpaper/*` media, `backups/`) are strictly forbidden.

### 4) Module Discipline & 4 Security Redlines
- **File Extension Conventions**: Standardize `.cjs` for `src/{utils,config,cdp,compat,compiler,channels,platform}/`; standardize `.mjs` for `src/daemon/` and `src/security/`. Synchronous `require('*.mjs')` from `.cjs` is strictly forbidden (preserving Node 22.0–22.11 compatibility). Ensure 0 circular dependencies, 0 prototype mixins, explicit module composition, and an explicit state machine via [`session-fsm.mjs`](./src/daemon/session-fsm.mjs).
- **Four Security Redlines**: 0 runtime npm dependencies, 0 `innerHTML`, 0 `:has(`, 100% ASCII CSS, 0 hidden PowerShell / WMI / `Add-Type` / `WScript.Shell` / inline `node -e` scripts, strict CDP domain allowlisting (`Page.*` / `Runtime.*` / `Target.*` / `Browser.close`), never touch `app.asar` or host `.db` files, and bind all local HTTP servers strictly to `127.0.0.1`.

### 5) Single Version Source of Truth
- The single source of truth for versioning is `package.json#version`. Version increments must be performed via `node scripts/bump-version.mjs <ver>` and validated with `npm run version:check`.

---

## 4. Immutable Gates Lock

> **HARD LOCK**: In any development, bug fix, or refactor, you are strictly forbidden from relaxing byte or line thresholds in `test/gates/*`, removing architectural or security assertions, increasing ratchet upper bounds, or adding entries to `LEGACY_*` or `ALLOWED_*` allowlists. If an unavoidable platform edge case arises, **stop immediately, present the rationale and alternatives, obtain explicit human maintainer approval, and append an ADR record in [`docs/adr/`](./docs/adr/README.md) before making changes**.

---

## 5. 6-Item Verification Checklist

Authors and reviewers must verify each item before submission (any failure results in rejection):

- [ ] **1. Layering & Boundaries**: 0 external runtime dependencies, `src/` strictly acyclic, no mixed `.cjs`/`.mjs` within directories, new modules `<= 800` lines / `<= 40 KB`.
- [ ] **2. Channels & Budgets**: Channel 1 across all 9 locales (+ `auto`) `< 390,000 B`, `configRefresh < 4,096 B`, all channels within individual budgets, disabled channels consume `0 B`.
- [ ] **3. Experience Redlines**: No low-FPS `steps()` on default tiers, no removing core frosted glass or causing scroll flicker on default tiers, no freezing host spinners on window blur, no sticky-breaking `content-visibility: auto`.
- [ ] **4. Contract & 9 Locales**: `schema.cjs` and `config.example.json` 100% aligned, all 9 locales complete with 0 CJK characters in non-CJK locales, 0 standalone `yue` dictionaries.
- [ ] **5. Security & Atomic Persistence**: 0 `innerHTML`, 0 `:has(`, 0 new antivirus heuristic risks, 100% preservation of user configuration and wallpaper assets.
- [ ] **6. Tests & Cleanliness**: Domain-scoped test naming (no `v10x-*`, `w5-*`, `w6-*`, or `issueXX-*`), UTF-8 without BOM + LF, all Markdown relative links valid.

---

## 6. Pre-Release Full Audit & Visual Verification

1. **Independent Read-Only Full Audit**:
   - **Anti-Spaghetti / Architecture Health**: Verify acyclic DAG, ratchet compliance, zero dead code, zero cross-platform configuration drift, and no half-migrated legacy wrappers.
   - **Anti-Host Risk / Antivirus Compliance**: Verify CDP allowlist, zero touching of `app.asar` or host `.db`, zero suspicious script chains, and valid PE metadata.
   - **Privacy & Security**: Verify 0 `innerHTML`, 127.0.0.1 loopback binding with Host/Origin protection, SSRF guards, `0o600` log file permissions, and username path redaction.
   - **Performance Preservation**: Verify live host performance via `profile-live-perf.mjs`, zero Class C performance degradation, 0 memory leaks, and proper idle sleep.
2. **Independent Checklist Verification**: Review the full work log item by item against code, host zero-diff state, native binary timestamps, and host DOM evidence.
3. **Immediate Remediation**: Address any detected P0/P1 issues or checklist gaps immediately and close the review loop.
4. **Visual Acceptance Report**: Capture real-machine acceptance screenshots, embed them in an artifact, and provide a comprehensive verification report.

---

## 7. Verification Commands & Index

```bash
npm run test:gates
npm run version:check
node scripts/run-tests.mjs --all
```

- Supreme Architecture Constitution: [`.github/ARCHITECTURE.md`](./.github/ARCHITECTURE.md)
- Architecture Decision Records (ADRs): [`docs/adr/README.md`](./docs/adr/README.md)
- Code Signing & Release Policy: [`docs/CODE_SIGNING_POLICY.md`](./docs/CODE_SIGNING_POLICY.md)
- Contributing Guidelines: [`.github/CONTRIBUTING.md`](./.github/CONTRIBUTING.md)
