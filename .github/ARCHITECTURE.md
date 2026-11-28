# Obsidian Prism Architecture Constitution

> **Supreme Engineering Constitution**
> This document defines the permanent architectural boundaries, ten inviolable engineering laws, and automated fitness gates for **Obsidian Prism**.
> Any feature addition, refactoring, compatibility patch, or community Pull Request must adhere to this constitution, enforced automatically by `test/gates/*.test.mjs` (`npm run test:gates`, 6 suites / 28 checks) and CI Fail-Fast workflows.
> The practical contract for AI coding agents is documented in [`AGENTS.md`](../AGENTS.md); permanent architectural decision records are cataloged in [`docs/adr/README.md`](../docs/adr/README.md).

---

## Ten Non-Negotiable Architecture Laws

### Law 1 · Zero Runtime External Dependencies & Strict L0 -> L4 Acyclic DAG

1. **0 Runtime `node_modules` Dependencies**: `package.json#dependencies` is strictly empty. On Node.js, only built-in runtime capabilities (Node.js >= 22: `node:*`, `fetch`, `WebSocket`, `node:sqlite`, `node:test`) are permitted; in the browser, only native Web APIs are permitted.
2. **Strict Layering (`L0 -> L4`) and `src/` Internal Four-Tier DAG**:
   - **`L0` Pure Leaf & Contracts Layer**: Pure functions without side effects, static constants, dictionaries, configuration schemas, and foundational security utilities (`i18n-core.js`, `i18n-locales.js`, `vendor/pulse-dashboard/sidecars/panel/usage-keys.mjs`, `src/config/*.cjs`, `src/utils/*.cjs`).
   - **`L1` Browser Core Components & Orchestration Primitives**: Optical rendering, motion engines, state, and DOM enhancement components (`motion-engine.js`, `ripple-core.js`, `vial-core.js`, `settings-panel.js`, `style.css`, `src/runtime/*.js`), and Node-side `src/cdp/*.cjs`, `src/compat/*.cjs`, `src/compiler/*.cjs`, `src/channels/*.cjs` (including `src/channels/registry.cjs`), `src/security/*.mjs`.
   - **`L2` Browser On-Demand Channel Clients & Platform Adapters**: Main runtime entry (`ui-runtime.js`), lazy-injected channel clients (`vendor/**/*-client.js`, `vendor/**/*-settings-ui.js`, `vendor/periodic-picker/*.js`, `vendor/host-i18n/*.js`), and cross-platform installation/sync/shortcut/relaunch primitives in `src/platform/*.cjs` (`src/platform/install-manifest.cjs`, `src/platform/repo-sync.cjs`, `src/platform/process-probe.cjs`, `src/platform/run-in-bg-recovery.cjs`).
   - **`L3` Local Daemons, Services & Compiler Glue**: `cdp.js` (thin facade), `sidecars/daemon/*`, `src/daemon/*.mjs`, `vendor/**/*-service.mjs`, `vendor/**/*-server.mjs`, `vendor/pulse-dashboard/sidecars/*`.
   - **`L4` Entry Tools, Builders, Native Installers & Test Suites**: `inject.js`, `remove.js`, `tools/install-plugin.cjs`, `scripts/*`, `installer/*`, `workbench/*`, `test/*`.
3. **Cross-Layer Prohibitions & `src/` Extension Parity**:
   - `L0` / `L1` / `L2` browser modules must **never** import `node:*` or `sidecars/`.
   - `L3` daemon and service layers must **never** import from `scripts/`, `workbench/`, or `installer/`.
   - **Strict One-Way Internal DAG in `src/`**: `L0 (src/config, src/utils)` -> `L1 (src/cdp, src/compat, src/compiler, src/channels, src/security)` -> `L2 (src/platform)` -> `L3 (src/daemon)`. Lower layers must never import higher layers.
   - **`src/` Extension Conventions (Node 22.0–24.x Compatibility)**: `src/{utils,config,cdp,compat,compiler,channels,platform}/` strictly use standard CommonJS `.cjs`; `src/daemon/` and `src/security/` strictly use `.mjs`; `src/runtime/` uses `.js` for browser scripts/workers. Mixing extensions within directories and synchronous `require()` of `.mjs` files are strictly prohibited.
   - The entire static dependency graph (`import` / `export` / `require` / `new Worker`) must maintain **strictly 0 circular dependencies**.

---

### Law 2 · Module Size & Monolith Ratchet

1. **Hard Upper Bound for New Modules**: Any newly authored source or stylesheet file must be `<= 800 lines` and `<= 40 KB (40,960 B)`.
2. **Legacy Monoliths Ratchet Downward Only**: Historical large files (`settings-panel.js`, `ui-runtime.js`, `vendor/periodic-picker/keyboard-3d-gl.js`, etc.) are tracked by ratchet baselines in `test/gates/architecture-fitness.test.mjs` and may **only shrink or stay flat, never expand**.
3. **Repository Root Freeze**: No new runtime `.js` / `.css`, scripts, or stray documents may be added to the repository root. The existing root files are locked by allowlist.

---

### Law 3 · Single Source of Truth (SSOT)

1. **Sole Version Source**: `package.json#version` is the single source of truth for repository versioning. All static version anchors (`plugin.json`, `CITATION.cff`, `installer/setup/app.manifest`, `installer/watcher/app.manifest`, C#/Swift constants, and browser fallbacks across 18+ anchor sites) are synchronized via `node scripts/bump-version.mjs <newVersion>` and validated with `npm run version:check`.
2. **Sole Source for Config, Channels & Manifests**: Configuration contracts (`src/config/schema.cjs`), channel registrations (`src/channels/registry.cjs`), and the installation manifest (`src/platform/install-manifest.cjs` / `install-manifest.json`) are single sources of truth. Manual duplicate declarations are prohibited.

---

### Law 4 · Declarative Microkernel & On-Demand Channel Budgets

1. **On-Demand Lazy Channels First**: Heavy features and non-critical UI components must be implemented as on-demand lazy channels registered in `CHANNEL_REGISTRY` (16 on-demand channels, including `telemetry`, `effortSlider`, `workbenchEnhancer`, `contextMenu`, etc.) or standalone sidecar services, rather than being bundled into Channel 1.
2. **Zero-Resource Inactive Guarantee**: When a feature toggle is `off`, it must incur **0 compile overhead, 0 DOM injection, and 0 resident memory**.
3. **Core Entry & 16 Channel Byte Budgets**:
   - **Channel 1 Across All Locales (`auto` + 9 locales)**: Hard ceiling `< 390,000 B`.
   - **`pulse-vial-bridge.js`**: Hard ceiling `< 31,000 B`.
   - **Incremental `configRefresh` Expression**: Hard ceiling `< 4,096 B`.
   - **16 On-Demand Channels**: Each channel must strictly respect its individual budget in `CHANNEL_REGISTRY`. Any changes to Channel 1 must remain byte-neutral or lighter.

---

### Law 5 · Explicit Finite State Machine (FSM) & Content-Hash Convergence

1. **No Ad-Hoc Boolean Deadlocks**: Self-healing, channel lifecycles, daemon reconnections, and UI mounts must use an explicit finite state machine ([`session-fsm.mjs`](../src/daemon/session-fsm.mjs)) with reentrancy guards, avoiding oscillating boolean flags.
2. **Content Fingerprints Over Wall-Clock Timers**: Cache invalidation, hot reloads, and style synchronization rely on content `SHA-256` hashes (`codeHash`, `cssHash`, `hostI18nCodeHash`) rather than fragile wall-clock debounce timers.
3. **Circuit Breakers & Backoff**: Subprocess probing, CDP reconnection, and updates enforce exponential backoff, maximum retry limits, and fail-closed degradation.

---

### Law 6 · CSS Hygiene, Trusted-Types Safety & 300Hz Experience

1. **`style.css` Core Rules**:
   - **0 `:has(`**: Prevent expensive structural pseudo-class re-evaluations during rapid host DOM mutations;
   - **100% Pure ASCII**: Prevent character encoding anomalies across platforms;
   - **Strictly Balanced Brackets** (`{}`, `()`, `[]`);
   - **Avoid Chromium CSSOM Traps**: Never override shorthands containing `var(...)` with longhand properties in the same family.
2. **CSS Variable Namespace Ratchet**: New `--_*` variables or short names `<= 4` characters are prohibited. Custom plugin UI components should use Shadow DOM and `--ag-prism-*` semantic prefixes.
3. **Runtime 0 `innerHTML`**: Runtime JavaScript is permanently locked to **0** `innerHTML` / `outerHTML` / `insertAdjacentHTML` writes (immune to Trusted Types enforcement and XSS), using pure DOM APIs exclusively (`createElement`, `createElementNS`, `textContent`, `replaceChildren`).
4. **300Hz Experience & Visual Quality**: Class C negative optimizations (low-FPS `steps()` in default tiers, stripping frosted glass in default tiers, freezing host spinners on window blur, layout-breaking `content-visibility: auto`) are strictly prohibited; see [`AGENTS.md`](../AGENTS.md).

---

### Law 7 · Antivirus Hygiene, Host Safety, Loopback Networking & Privacy

1. **Antivirus Hygiene (0 Debt Across Repo)**:
   - Permanently prohibit hidden PowerShell (`-WindowStyle Hidden`, `-EncodedCommand`), WMI process queries (`Win32_Process`, `Get-CimInstance`, `Get-WmiObject`), dynamic C# compilation via `Add-Type`, `WScript.Shell` COM reflection, `Get-NetTCPConnection`, and un-whitelisted inline `node -e` scripts.
2. **Host Risk Prevention**:
   - **CDP Domain Allowlist**: Only `Page.*`, `Runtime.*`, `Target.*`, and `Browser.close` are permitted (`scripts/probe-host-compat.mjs` permits read-only `Performance.enable` / `Performance.getMetrics`). `Network.*`, `Fetch.*`, `Debugger.*`, `Input.*`, and `Emulation.*` are strictly forbidden.
   - **Physical Isolation from Host Binaries and Databases**: Never modify `app.asar` or host executables. Never open host `state.vscdb` or live `conversations/*.db` files with SQLite handles. Never execute `EmptyWorkingSet`, invasive `OpenProcess`, `taskkill`, `Stop-Process`, or `SIGKILL` against host processes.
3. **Local Loopback & Outbound Network Security**:
   - All local HTTP servers (`http.createServer`) must strictly bind to `127.0.0.1` (or `localhost`) and validate `Host` and `Origin` / `Sec-Fetch-Site`.
   - External network calls must pass through `src/security/net-guard.mjs` for SSRF protection; never transmit credentials or API keys over unencrypted `http://` to remote hosts.
4. **Zero Privacy Leakage**:
   - Logs, caches, and state files use `0o600` minimal permissions on POSIX. Sensitive paths and secrets are masked. User prompts, private file paths, and authentication tokens are never recorded or uploaded; see [`.github/SECURITY.md`](./SECURITY.md) and [`docs/CODE_SIGNING_POLICY.md`](../docs/CODE_SIGNING_POLICY.md).

---

### Law 8 · Atomic Upgrades & Strict User-Data Isolation

1. **Four-Stage Atomic Transactions**: Installers, hot sync (`src/platform/repo-sync.cjs`), and CLI tooling (`tools/install-plugin.cjs`) perform staging (`.staging-*`), SHA-256 verification, rollbacks (`.rollback-*`), and atomic replacements via `src/platform/install-manifest.cjs`. Direct destructive overwrites are prohibited.
2. **User Data Protection & Dead File Cleanup**: Preserves `config.json`, `custom.css`, `wallpapers/`, `backups/`, `repo-meta.json`, and conversation archives. Retired historical files registered in `DEFAULT_OBSOLETE_PATHS` are safely removed during upgrades without affecting user files.

---

### Law 9 · 9 First-Class Locales & Clean Terminology

1. **Unified 9 First-Class Locales**: All UI copy, dictionaries, and server messages support **`zh-CN`**, **`zh-TW`**, **`en`**, **`ja`**, **`ko`**, **`es`**, **`fr`**, **`de`**, and **`tr`**. Non-CJK locales (`en`, `ko`, `es`, `fr`, `de`, `tr`) must have strictly **0 CJK character leakage**.
2. **0 Standalone `yue` Locales**: Standalone `yue` dictionaries are prohibited. Legacy `'yue'` / `'zh-yue'` codes are automatically normalized to `'zh-CN'`.
3. **0 Forbidden Terms & Design Provenance**: All user-facing documentation, metadata, UI copy, and code must contain 0 forbidden external terms. The Channel 8 3D periodic-table module retains design provenance attribution and is released under GPL-3.0.

---

### Law 10 · Contract Testing & Incremental Refactoring

1. **Domain-Scoped Test Organization**: Version-stamped fragment tests (`v10x-*.test.mjs`, `w*-*.test.mjs`, `issueXX-*.test.mjs`) are prohibited. New tests must be added to domain-scoped files.
2. **Consistent Text Encoding**: All tracked core text files must use **UTF-8 without BOM and LF line endings**.
3. **Pre-Submission Test Verification**: Every commit must pass fast gates, version synchronization, and test suites:
   ```bash
   npm run test:gates
   npm run version:check
   node scripts/run-tests.mjs --all
   ```

---

## Core Directory Layout

```text
obsidian-prism/
├── AGENTS.md                        # AI agent contract (Four-State Delivery, 300Hz Redlines, 6-Item Checklist)
├── .github/                         # ARCHITECTURE.md / CONTRIBUTING.md / SECURITY.md / CI Workflows
├── docs/                            # adr/ (ADR-001~006) / CODE_SIGNING_POLICY.md / CONTRIBUTORS.md / host-compat/
├── package.json / plugin.json       # Version SSOT, zero runtime dependencies, and plugin manifest
├── cdp.js / inject.js / remove.js   # Thin facade and CLI injection/removal entries
├── style.css / ui-runtime.js / ...  # Root frontend runtime modules (allowlist frozen)
├── src/
│   ├── config/ & utils/             # L0 (.cjs): schema.cjs / store.cjs / fs-safe.cjs
│   ├── cdp/ & compat/               # L1 (.cjs): CDP transport & host selector map host-selectors.cjs
│   ├── compiler/ & channels/        # L1 (.cjs): LZSS/CSS/GLSL compilers, cache & CHANNEL_REGISTRY
│   ├── security/                    # L1 (.mjs): net-guard.mjs (SSRF/loopback protection) / win-picker.mjs
│   ├── runtime/                     # L1 (.js): Browser runtime helpers & OffscreenCanvas ripple-worker
│   ├── platform/                    # L2 (.cjs): install-manifest.cjs (4-stage atomic upgrade) / repo-sync.cjs / win-lnk.cjs
│   └── daemon/                      # L3 (.mjs): Modular daemon subsystems & session-fsm.mjs state machine
├── sidecars/daemon/                 # L3: Native sidecar daemon entries, archivers, updaters, memory guards
├── vendor/                          # On-demand channels: host-i18n, omni-viewer, sidebar-studio, thought-translator, periodic-picker, wallpaper, pulse-dashboard, effort-slider, clawd-mascot, inline-diff, prompt-suggester
├── tools/install-plugin.cjs         # L4: CLI install/uninstall tooling with atomic upgrade engine
├── scripts/                         # L4: run-tests.mjs / bump-version.mjs / probe-host-compat.mjs / profile-live-perf.mjs / build-*.mjs / i18n/ / win/
├── installer/                       # L4: Windows C# & macOS Swift native installers / Watchers
├── workbench/                       # L4: Local interactive debugging and preview workbench
└── test/                            # L4: test/gates/ (6 suites / 28 checks) + domain regression tests
```

---

## Automated Fitness Gates (`test/gates/` — 6 Suites / 28 Checks)

| Gate File | Law Enforced | Core Verification Scope |
| --- | --- | --- |
| [`repo-hygiene.test.mjs`](../test/gates/repo-hygiene.test.mjs) | Law 2, 10 | Directory structure, root allowlist ratchet, valid relative Markdown links across docs, test naming conventions |
| [`architecture-fitness.test.mjs`](../test/gates/architecture-fitness.test.mjs) | Law 1, 2, 6 | 0 external dependencies, 0 circular dependencies, L0->L4 and src/ 4-tier DAG, src/ extension consistency, file size ratchets, CSS variable ratchets, runtime 0 innerHTML, 0 prototype mixins, sole channel SSOT, config.example.json parity |
| [`bundle-budget.test.mjs`](../test/gates/bundle-budget.test.mjs) | Law 4, 10 | Channel 1 (< 390,000 B), 16 on-demand channel budgets, pulse-vial-bridge.js < 31,000 B, configRefresh < 4,096 B, 0 UTF-8 BOM, 0 CRLF |
| [`security-redteam.test.mjs`](../test/gates/security-redteam.test.mjs) | Law 7 | Strict CDP domain allowlist, host database physical isolation, 0 antivirus redline patterns, 127.0.0.1 HTTP loopback binding, PE metadata and SignPath hooks |
| [`i18n-and-version-sync.test.mjs`](../test/gates/i18n-and-version-sync.test.mjs) | Law 3, 9 | 9-locale completeness + 0 CJK in non-CJK locales, 0 standalone yue dictionary, 0 forbidden game terms, bump-version.mjs 18+ anchor sync, CHANGELOG hygiene |
| [`performance-fitness.test.mjs`](../test/gates/performance-fitness.test.mjs) | Law 6 | In-place WebGL2 resize & 0fps sleep, ripple-worker 1x1 probe cache, vial-core zero drawImage, crystal-prism-core DPR caps, V8 IC and dark CSS budget |

---

## Version Bump & Governance Index

```bash
# 1. Validate all static version anchors match package.json#version and CHANGELOG is clean
npm run version:check

# 2. Synchronize all static version anchors automatically
node scripts/bump-version.mjs <newVersion>
```

- AI Agent Practical Contract: [`AGENTS.md`](../AGENTS.md)
- Architecture Decision Records (ADRs): [`docs/adr/README.md`](../docs/adr/README.md)
- Host Compatibility Matrix: [`docs/host-compat/matrix.md`](../docs/host-compat/matrix.md)
- Contributing Guidelines: [`.github/CONTRIBUTING.md`](./CONTRIBUTING.md)
- Security Policy: [`.github/SECURITY.md`](./SECURITY.md)
- Code Signing Policy: [`docs/CODE_SIGNING_POLICY.md`](../docs/CODE_SIGNING_POLICY.md)
