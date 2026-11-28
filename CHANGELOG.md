# Changelog

All notable changes to **Obsidian Prism** are documented in this file.
This project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) and [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.0.8-beta.5] - 2026-11-27

> **Obsidian Prism `v1.0.8-beta.5` Pre-Release** builds upon `v1.0.8-beta.4` delivering **300Hz high-refresh full-pipeline rendering and zero-`:has()` GPU composite overhaul (verified `171.9 → 296.2 fps`, incorporating [PR #120](https://github.com/itsKyze/obsidian-prism/pull/120), [PR #126](https://github.com/itsKyze/obsidian-prism/pull/126), [PR #127](https://github.com/itsKyze/obsidian-prism/pull/127), [PR #138](https://github.com/itsKyze/obsidian-prism/pull/138), [#95](https://github.com/itsKyze/obsidian-prism/issues/95), [#123](https://github.com/itsKyze/obsidian-prism/issues/123))**, **Git online upgrade `src/**` manifest integrity fixes & pure-JS hot-reload style guards ([#134](https://github.com/itsKyze/obsidian-prism/issues/134), [PR #137](https://github.com/itsKyze/obsidian-prism/pull/137), [#142](https://github.com/itsKyze/obsidian-prism/issues/142))**, **11 habitat pixel props with 3-layer pure-GPU ambient lighting and visual polish across composer, home, and sidebar ([#106](https://github.com/itsKyze/obsidian-prism/issues/106), [#109](https://github.com/itsKyze/obsidian-prism/issues/109), [#143](https://github.com/itsKyze/obsidian-prism/issues/143), [PR #128](https://github.com/itsKyze/obsidian-prism/pull/128))**, **Google ⇄ Bing dual-live machine translation failover**, **Smooth Caret inline decorator and Quote-chip guards ([PR #135](https://github.com/itsKyze/obsidian-prism/pull/135), [PR #140](https://github.com/itsKyze/obsidian-prism/pull/140))**, **local 0ms tool step and `on/auto` sidebar chrome localization ([PR #133](https://github.com/itsKyze/obsidian-prism/pull/133))**, **`agy-powertools` zero-conflict auto-yielding ([#136](https://github.com/itsKyze/obsidian-prism/issues/136), [PR #140](https://github.com/itsKyze/obsidian-prism/pull/140))**, and **zero open CodeQL alerts across all 25 version anchors**.
>
> **3D Periodic Table Design Provenance & License Notice**: The Channel 8 3D periodic-table model picker integrated in this release originates from the author's separate design study repository [itsKyze/prism-periodic-console](https://github.com/itsKyze/prism-periodic-console) (`All Rights Reserved`) and is implemented and released here by the original author under `obsidian-prism`'s **GPL-3.0** license.

### 300Hz Performance, Low-End Adaptation & Architecture

- **300Hz Rendering & Scheduler Overhaul (PR #120 / PR #127 / PR #138)**: Isolates overlays inside `#ag-prism-overlay-portal` to eliminate 156ms `<body>` invalidation; eliminates 15 `:has()` selectors and residual whole-turn/code-block `content-visibility: auto` (scoping outside the bottom 16 turns with `75cqh - 77px` clearance in PR #127); migrates remaining paint animations to GPU `transform`/`opacity`; adds silent `discardMutations`, versioned Daemon RPC caching, `O(1)` Fiber BFS, and PR #138 compiler/daemon/hot-path hardening across all 25 version anchors.
- **Low-End Auto-Performance & 60Hz VSync Fix (#95 / #123 / PR #126)**: Auto-selects `performance` mode on low-end hardware across JS/C#/Swift with `WeakMap` 2D gradient caching (PR #126), and fixes 60Hz VSync frame drops, live `performanceMode` hot-switching, and CPU 2D fallback spikes (#95).

### Upgrade Sync, Hot-Reload & Host Compatibility

- **`src/**` Upgrade Sync & JS-Only Hot-Reload CSS Guard (#134 / PR #137 / #142)**: Establishes `src/utils/sync-manifest.cjs` so `SYNC_ROOT_FILES` dynamically tracks `src/**` with symlink/traversal guards (PR #137 / #134), and preserves reused `__agPrismCssMgr` across JS-only hot reloads (#142).
- **`agy-powertools` Zero-`:has()` Isolation & Auto-Yield (#136 / PR #140)**: Guards `.agy-overlay button` under `palette: "host"` while excluding `agy-powertools` and `agy-stats-popup` descendants without `:has()`, and wires `__agyLocalization` / `agy-*-trigger` auto-yielding in `auto` mode.

### Desktop Companions, Visuals & Thought Translation

- **11 Habitat Pixel Props with 3-Layer GPU Ambient Lighting & Smooth Mini-Crab Sprints (#109)**: Expands the single habitat slot to 11 crisp pixel props across 4 day/night phases with 3-layer zero-rAF GPU lighting, and switches mini-crab motion to `100ms linear` with sprint separation exemption (#109).
- **Rim Corner Sync, Bottom Prism Reflection, Home Studio Scroll Decoupling & Navigator Rail Fix (#106 / #143 / PR #128)**: Syncs `borderRadius` on rescan/mode-switch, unifies `ask_question` bottom ambient reflection, decouples `.ag-cs-home-panel-body` scrolling from the outer rim shell (#143), restores the left Q&A navigator dot rail (#106), aligns pinned sidebar rows (`30px` left padding), and adopts monospace wallpaper slider pill badges (PR #128).
- **Smooth Caret Decorator & Quote-Chip Guards (PR #135 / PR #140)**: Invalidates stale selection signatures on delayed Lexical decorator mounts with `O(1)` local topology checks (PR #135) and adds 4 Quote-chip/ZWSP/non-empty caret fail-safe guards (PR #140).
- **Google/Bing Dual-Live Machine Translation, 0ms Tool-Step & Sidebar Localization & Inline Diff (PR #133)**: Adds Google GTX / Bing `ttranslatev3` failover with instant mode-switch cooldown clear; localizes v2.35 tool steps and thinking headers in `0ms` with ReDoS fixes and `on/auto` sidebar chrome / Base UI zero-flash localization (PR #133); and fixes Inline Diff sticky header alignment and natural hunk ordering.

### Security & Release Hygiene

- **CodeQL Zero & Signing Policy Alignment**: Resolves all 5 CodeQL High alerts (`#39-#43`) and aligns SignPath policy documentation across `README.md`, `README.en.md`, and `docs/CODE_SIGNING_POLICY.md`.

### Acknowledgements

  - *Special thanks to PR contributors [@SuzumiyaHaruhi719](https://github.com/SuzumiyaHaruhi719) (PR #120), [@Wlaeg](https://github.com/Wlaeg) (PR #126/#123), [@OyatsuSuki](https://github.com/OyatsuSuki) (PR #127/#128), [@luck-caicai](https://github.com/luck-caicai) (PR #133), [@DDykarc](https://github.com/DDykarc) (PR #135), [@tone-leh](https://github.com/tone-leh) (PR #137/#134), [@World-false](https://github.com/World-false) (PR #138), and [@Antonioxv](https://github.com/Antonioxv) (PR #135/#136/PR #140), and to community diagnostics from [@Folozz](https://github.com/Folozz) (#95), [@higgse123456-lgtm](https://github.com/higgse123456-lgtm) (#106), [@yaoguaiLYG](https://github.com/yaoguaiLYG) (#109), and [@KitaHare](https://github.com/KitaHare) (#142, #143).*

## [1.0.8-beta.4] - 2026-11-27

> **Obsidian Prism `v1.0.8-beta.4` Pre-Release** delivers a declarative microkernel and `src/` layering refactor (streamlining Channel 1 to **379 KB**, under the **390 KB** budget), offline archive handoff to native Watcher, full-stack Turkish (`tr`) support as the 9th locale, three-tier performance modes (`balanced` / `performance` / `quality`) with compile-time CSS flattening and DOM Bus scheduler, a responsive 3D periodic table, and comprehensive community bug fixes.

### Microkernel Architecture, Atomic Upgrades & Security Hardening

- **Layered Microkernel, 16-Channel Registry & 54-Key Native Config Parity**: Decomposes `cdp.js` and `sidecars/daemon/main.mjs` into an acyclic `src/` hierarchy with explicit subsystem composition and `session-fsm.mjs`; offloads `usage-core`, `telemetry`, `effortSlider`, `workbenchEnhancer`, and `contextMenu` into on-demand channels registered in `src/channels/registry.cjs` (bringing Channel 1 down to `~385 KB` across all 9 locales); and synchronizes all 54 `src/config/schema.cjs` keys across C# (`CdpClient.cs`) and Swift (`CdpClient.swift`).
- **Manifest-Driven Atomic Upgrades, Watcher Archive Handoff & Security Gates**: Unifies `tools/install-plugin.cjs`, hot-sync, and installers on 4-stage atomic upgrades (`install-manifest.cjs`) with obsolete-path cleanup (removing legacy `tools/patch-asar.cjs`) and strict user-data isolation; hands off offline archive/restore on Windows to Watcher outside the host Job Object; adds Windows PE metadata and SignPath two-step signing hooks; hardens SSRF/DNS-rebinding, log redaction, zero runtime `innerHTML`, and 28 automated fitness gates in `test/gates/`.

### Turkish 9th Locale & Host Localization

- **Turkish (`tr`) as 9th First-Class Locale (PR #117)**: Adds full Turkish (`tr` / `tr-TR`) localization across all UI/runtime/vendor modules and native guards, ships locale-aware host (`vendor/host-i18n/tr.json`, 4,763 exact + 406 patterns) and Swarm (`swarm-tr.json`, 201 exact + 56 patterns) dictionaries without affecting existing zh-CN behavior, and includes `scripts/i18n/` tooling.
- **v2.35 Turn-Chrome Localization & Zero-API Static Tool Verbs (#99 / PR #100)**: Safely localizes v2.35 turn-chrome headers (`worked-for-collapsible`, `changed-files-card-header`) while protecting Markdown prose and thinking blocks, and adds zero-API static tool-step verb lookup.

### Performance & 300Hz Rendering Optimization

- **3-Tier `performanceMode`, Compile-Time CSS Flattening & Shared `dom-bus` (#107 / PR #102 / PR #103)**: Adds `balanced`/`performance`/`quality` performance tiers while preserving smooth GPU animations and frosted overlays by default; compiles nested CSS ahead of time into a single flat stylesheet; and consolidates DOM observation and Read/Write batching into `src/runtime/dom-bus.js`.
- **OffscreenCanvas Worker Glow, VSync/`fbm3`, Flicker-Free Resize & 3D Picker 300Hz Tuning (#97 / PR #102 / PR #103 / PR #108)**: Offloads WebGL2 glow to `src/runtime/ripple-worker.js` with transparent main-thread fallback; adopts native VSync pacing (PR #102), 3-octave `fbm3` early-out (PR #103), zero-copy layered vial canvases, and in-place flicker-free `home-ripple-host` resizing (#97 / PR #108); and adds a `< 2 KB` lazy stub with SPA re-badging, warm-standby UBO reuse, and 300Hz drawer/shadow/shader tuning for the 3D periodic picker.

### Features, Telemetry, Platform & UI Fixes

- **Custom Chat/Code Fonts & `ignoreReducedMotion` Toggle (#98 / #101)**: Adds preset and custom font-family selectors with live preview for chat prose and code blocks (#98), plus an in-page `ignoreReducedMotion` toggle (#101).
- **Compact 5h/Weekly Quota Slot, Zero-Latency Session Switch & Post-`/compact` Refresh (#94 / PR #115)**: Adds compact 5h/weekly quota chips with hover ETA cards, warning tints, and decoupled fold tiers (PR #115); eliminates multi-second session-switch lag via a 32-entry LRU cache and route-change refresh; accelerates post-`/compact` occupancy updates; and breaks the narrow-sidebar context-card MutationObserver microtask loop (#94).
- **macOS Event-Driven Launch Guard & ZCode/GLM/DeepSeek Brand Glyphs (#89 / PR #92 / PR #96)**: Integrates default-on (opt-out) `LaunchGuard.swift` (`autoRelaunchOnBareLaunch`) on macOS (PR #92 / #89) and adds ZCode/GLM/Z.ai and DeepSeek vector glyphs and model-row styling (PR #96).
- **GPT-5/o-Series Translator Params, Style-Preset Persistence & Inline Diff Fixes (PR #88 / #105 / #112 / PR #119)**: Uses `max_completion_tokens` for GPT-5 and o1/o3/o4 models and rejects empty probe replies (PR #88); persists Thought Translator style presets immediately with `dirtyStyle` race guards and serial coalescing (PR #119 / #105); and fixes Inline Diff localization leaks, non-Git/`.gemini` snapshots, v2.35.2 fiber/Agent Review Card compatibility, headerless expand-all, horizontal flex containment, and cumulative working-tree hunk priority (#112).
- **Host UI Compatibility, Mascot Interactions & Visual Polish (#97 / #107 / #109 / #110 / PR #111 / PR #114)**: Removes dark-mode composer border artifacts in v2.35.2 (#107), prevents narrow model-trigger truncation (#97), clarifies `#0 Orch` unlock guidance (#110), keeps whale/cat eyes steadily shut during `loaf`/`sleep` (PR #111 / #109), resolves home top-toolbar overlap with the mascot stage (PR #114), restricts split-pane mascot hops to composer focus with a flip-dive animation, and refines `ask_question` peek/rim, floating-panel rim alignment, sidebar selected glow, subagent dash core, and scroll-bottom button visibility.

### Acknowledgements

  - *Special thanks to PR contributors [@tone-leh](https://github.com/tone-leh) (PR #92/#89, PR #100/#99), [@DDykarc](https://github.com/DDykarc) (PR #114, PR #115), [@kspinfps](https://github.com/kspinfps) (PR #117), [@Johnbjoseph-cybersec](https://github.com/Johnbjoseph-cybersec) (PR #119/#105), [@Gruu6y](https://github.com/Gruu6y) (PR #111/#109), [@dengshu2](https://github.com/dengshu2) (PR #108/#97), [@PeterNiu7403](https://github.com/PeterNiu7403) (PR #102), [@sundaysebasidian-byte](https://github.com/sundaysebasidian-byte) (PR #103), [@bileizhen](https://github.com/bileizhen) (PR #96), and [@xiaozhaodong](https://github.com/xiaozhaodong) (PR #88), and to community diagnostics & feedback from [@WANGSHUISHUI2725](https://github.com/WANGSHUISHUI2725) (#97), [@neavo](https://github.com/neavo) (#98), [@miles2542](https://github.com/miles2542) (#101), [@L-yifan](https://github.com/L-yifan) (#105), [@LnGXi](https://github.com/LnGXi) (#107), [@yaoguaiLYG](https://github.com/yaoguaiLYG) (#109), [@test886660-cell](https://github.com/test886660-cell) (#110), and [@xiaojiang233](https://github.com/xiaojiang233) (#112), along with #94.*

## [1.0.8-beta.3] - 2026-11-26

> **Obsidian Prism `v1.0.8-beta.3` Pre-Release** delivers comprehensive Kaspersky AV false-positive elimination, accelerated native installers, dark horizon presets, Channel 9 hot-reload, and repository governance gates.

### Kaspersky False-Positive Elimination & Installer Hardening

- **Full JS + Windows C# AV Hygiene & 10.5× Install Speedup (#71 / PR #68)**: Eliminated every hidden PowerShell `-EncodedCommand`, WMI `Win32_Process` call, and `WScript.Shell` COM reflection across both Node/JS and C# (`installer/`) via pure MS-SHLLINK `.lnk` codecs, native `NtQueryInformationProcess(60)` PEB probing, pure-Node detached host relaunch with `app_storage.json` `runInBackground` 3-retry restoration, externalized `sensitive-path-rules.json` / `redact.mjs`, and same-volume atomic self-delete. Replacing `File.Replace` (`9,030 ms` stall under Kaspersky `klif.sys`) with `MoveFileExW` and single-pass `CreateNew` speeds up clean installs 10.5× (`55.95s -> 5.31s`) with zero AV detections.

### Dark Horizon Presets & Optical

- **Dark Horizon Aura Styles & Intensity Presets (PR #74)**: Adds `darkAuraStyle` (`prism` / `neon`) and `darkAura` (`subtle` / `balanced` / `vivid`) across all 8 locales with calibrated OKLCH diffraction, decoupled chroma/grain, and synchronized 5s theme-poll keys.
- **165Hz Beat-Frequency Alignment & Smooth Pre-Sleep Fade (PR #75)**: Tunes `nebulaFrameMs` to `28ms`, adds pause-safe wake clocks and `750–1200ms` smoothstep fade-out, and initializes canvas sizes with zero reflow.
- **Sidebar/HoverCard Isolation, Native CSS Nesting, Ch4 Hot-Heal & Zero-Reflow / GPU Slimming (PR #76 / PR #77)**: Isolates real `sidebar-split` & 2-level Base UI HoverCard portals (0 rim rAFs, 0 `runSync`, `120ms` i18n debounce, live Ch4 `hostI18nCodeHash` hot-heal), skips redundant CSS flattening when native `&` nesting is supported, eliminates Ch1 `ForcedReflow` hotspots, slims Sidebar Studio GPU blurs, and offloads 10 KB of Ch9-only settings CSS out of Ch1.

### Channel 9 Hot-Reload, Daemon Archive & Community UI Fixes

- **Channel 9 Hot-Reload, Wallpaper Self-Heal Convergence & Contrast Polish (PR #67)**: Enables live Ch9 settings hot-reload, 2-line credit cards, storage workbench button hierarchy, `markdown-alert`/`step-plan` contrast, and wallpaper slider pills, plus fixes the `wallpaperHashMismatch` heal-loop edge case in `main.mjs`.
- **Isolated `agy acp` Filtering & Archive Loop Hardening (PR #66)**: Integrates strict `agy(.exe) acp` isolation rules without PowerShell/WMI, plus `500ms` clock-skew-safe loop throttling, parent-chain caching, 25-item checkpoints, and `512 KB` trace rotation.

### Repo Governance & Hygiene Gates

- **RFC #69 Phase 1 & Cross-Platform ESM Test Path Fix (PR #70 / PR #86)**: Relocates governance docs to `.github/`, `CONTRIBUTORS.md` to `docs/`, and batch scripts to `scripts/win/` while keeping `README.md`/`README.en.md` at root; adds `scripts/run-tests.mjs` and `test/gates/repo-hygiene.test.mjs`; and adopts `fileURLToPath` across 8 ESM test files so paths with spaces or non-ASCII characters work reliably.

### Acknowledgements

  - *Special thanks to PR contributors [@OyatsuSuki](https://github.com/OyatsuSuki), [@yzd05](https://github.com/yzd05), [@ZaneColinSD](https://github.com/ZaneColinSD), [@DDykarc](https://github.com/DDykarc), and [@alanheverton](https://github.com/alanheverton), and to community diagnostics & feedback from [@IASUI](https://github.com/IASUI), [@Wenzi1911](https://github.com/Wenzi1911), [@zxyzx0430](https://github.com/zxyzx0430), [@peco331](https://github.com/peco331), [@uwu9039](https://github.com/uwu9039), and [@hukun01](https://github.com/hukun01).*

## [1.0.8-beta.2] - 2026-11-25

> **Obsidian Prism `v1.0.8-beta.2` Pre-Release** delivers multi-pane split view support, Channel 12 offloading, conversation matrix ripple with WebGL2 self-healing, custom wallpaper, and Linux updater fixes.

### Multi-Pane Split View & Channel 12 Offload

- **Multi-Pane Split View, Per-Pane Telemetry Isolation & Channel 12 Offload (#62)**: Converges static Split View sashes to subtle `1px` dark/light hairlines while keeping hover/drag glow; mounts independent per-pane telemetry bars (session-scoped, narrow collapse, zero focus-jump) and prism rims with pane-isolated Effort sliders, Periodic Picker triggers, and Thought badges; smoothly follows active focus for the shared mascot, aura, and context vial (with `peek` clearance when the vial card opens); and offloads Home Studio to on-demand Channel 12.

### Conversation Matrix Ripple & WebGL2 Self-Healing

- **4-Tier Conversation Matrix Ripple & v2.35 Split Backdrop (#63)**: Adds an opt-in 4-tier `convRipple` segmented control (`Off / Subtle / Medium / Full`, default `Off`, 8 locales, independent of `homeLayout`) rendered on one continuous main-shell WebGL2 canvas across split panes with live tier hot-swap, `0fps` idle/streaming sleep, wallpaper/browser-hole yielding, and v2.35 split backdrop fixes.
- **WebGL2 Resize Context Preservation & 3-Layer White-Screen Self-Healing (#64 / PR #60)**: Integrates PR #60 to keep WebGL2 contexts alive across terminal (`Ctrl+J`) and sidebar resizes while isolating sync errors; breaks Chromium's same-canvas `getContext('2d') -> null` fallback deadlock by swapping in a fresh canvas; hardens `glowCanvas` lifecycle symmetry; and adds debounced async `webglcontextlost` hide-and-recover with automatic 2D stabilization.

### Custom Wallpaper, Tray Quit & Linux Updater Fixes

- **Custom Wallpaper v2.34+ Reveal, Windows Tray Quit & Linux Updater Fix (#59 / PR #61)**: Clears opaque `.agy-inset-shell`/`.agy-sheet`/`flex-1`/`.bg-sidebar` blockers over custom wallpapers with tuned dual-theme `[data-ag-cs-conv-seat="1"]` opacity; integrates PR #61 with strict `/json/list` + `DevToolsActivePort` target verification via `this.browserPort` before `Browser.close` and immediate timeout fallback; and resolves the `obsidian-prism-linux-portable.tar.gz` asset on Linux.

### Acknowledgements

  - *Special thanks to [@OyatsuSuki](https://github.com/OyatsuSuki) (PR #60/#61), [@IASUI](https://github.com/IASUI) (#62), [@VehideX](https://github.com/VehideX) (#63), [@water707](https://github.com/water707) (#64), [@yuaniyuan](https://github.com/yuaniyuan) (#59), and [@Xinbeok](https://github.com/Xinbeok) (PR #60 macOS verification).*

## [1.0.8-beta.1] - 2026-11-25

> **Obsidian Prism `v1.0.8-beta.1` Pre-Release** introduces the 3D periodic-table model picker, memory governance, storage workbench, native Linux support, mascot stage, and Antigravity v2.35 compatibility.

### Periodic-Table 3D Model Picker & Architecture

- **3D Mechanical Keyboard Periodic-Table Model Picker (Channel 8)**: On-demand WebGL2 PBR keycap console with OLED HUD and 300Hz frame-pacing optimizations (parallel shader compilation, reduced GPU geometry/OLED uploads, zero-reflow layout, background module pausing when open). Locks invocation during active turns, auto-dismisses when switching into running sessions, and keeps page-wide prism rims pointer-reactive while open. Design study originates from [itsKyze/prism-periodic-console](https://github.com/itsKyze/prism-periodic-console) (`All Rights Reserved`) and is integrated here by the original author under **GPL-3.0**.
- **8-Locale Parity, Channel 1 Slimming (-136 KB), Reversible Native-EN Restore & Swarm CDP Localization (#18 / PR #55)**: Ships complete 8-locale support (zh-CN/zh-TW/en/ja/ko/es/fr/de) and upgrades the upstream `v3.3.63` zh-CN dictionary (PR #55); splits Settings/full locales to on-demand Channel 9 and Mascot runtime to Channel 10 (-136 KB on Channel 1, `< 549,500 B` across all 9 modes); adds reversible native-English restoration in `hostLocalization: 'off'` (including isolated external localizers); and adds zero-Ch1-overhead Swarm OOPIF pure-CDP localization (#18 Layer B) with full-chain `?token=` redaction.

### Memory Governance, Storage Workbench & Linux Native Support

- **4-Layer Zero-Risk `language_server` Memory Governance & Storage Details Workbench (#40/#47 / PR #41/#48/#56)**: Eliminates v2.34+ cache thrashing, adds an idle-only Storage Guard banner, opt-in exit auto-archiving for old subagents (>2h only, never main chats), and opt-in `GOMEMLIMIT` user env controls; adds an About-sheet Storage Details & Archive Workbench (Top-5 size ranking, lazy `<details>`, multi-batch lossless restore, `>14d` old-main archive preset with mutually exclusive confirmations); preserves real token totals for deleted/archived chats (#40/PR #41); and heals self-referential `rootConversationId` entries (#47/PR #48).
- **Full Native Linux Support (#44)**: Adds zero-dependency portable `.tar.gz` packaging (`install.sh`/`uninstall.sh`/`status.sh`) in release CI, rootless XDG `.desktop` shadow overrides and managed launcher with lossless rollback, `/proc` + `APPIMAGE` detection, `zenity`/`kdialog` relaunch prompts, and `SIGHUP` graceful daemon shutdown.

### Mascot Casting Stage, Omni Sandbox, Prompt Suggester & Extensibility

- **Four-Species Pixel Mascots & 3D Parallax Obsidian Star Tavern Pixel Stage (PR #45)**: Adds GPT white dragon and DeepSeek blue whale pixel sprites with clean 0/1 single-pet toggles and an on-demand WebGL2 3D Parallax Obsidian Star Tavern Pixel Stage inside Channel 9 (zero Channel 1 overhead, instant `0x0` + `WEBGL_lose_context` VRAM reclaim when hidden), plus live mascot remount on Channel 10 hot-reload.
- **Omni Default Sandboxed Previews, Channel 11 Prompt Suggester (Beta) & Local `AddonRegistry` (PR #42)**: Enables default sandboxed `.html`/`.htm`/`.svg` previews in the Omni side pane with Opaque Origin isolation and tightened CORS; integrates Prompt Suggester as on-demand Channel 11 (Beta, off by default, zero Ch1 bytes, 8-locale, Tab/Esc menu-safe); and introduces a zero-network `AddonRegistry` foundation with unified `--purge-data` cleanup.

### Smoked Obsidian Polish & Antigravity `v2.35.0`

- **Smoked Obsidian Facets & Antigravity `v2.35.0`/`v2.35.1` Parity (#52 / PR #43/#49/#50/#51/#53/#54)**: Adds 5-state Obsidian star-core task icons, monochrome specular rims, precision Home Studio SVG charts, 4s subagent breathing glow, pure-CSS step-plan styling & trigger truncation fix (PR #43), and zero-gap queued-card mascot docking (PR #51); fixes mid-conversation `sidecar-iframe-slot` theme sync (PR #53), High-default effort memory & locked selector guards (PR #54), Windows UI locale detection & daemon heal guard (PR #49/#50), and zero silent network calls when `autoUpdate: 'off'`.
- **Core Rendering & UX Fixes (#57 / #58)**: Fixes composer CSSOM mask drop and spurious send/switch fiber flash; restores native bleed exemptions for wide Markdown tables (#57); and fixes model-menu mascot crouch clearance, mascot Tab-chain exclusion (`tabindex="-1"`), Orchestrator crystal slider anti-aliasing/fringe edges, and full-height focus lines on scroll viewports (#58).

### Acknowledgements

  - *Special thanks to all PR authors and issue reporters who contributed to `v1.0.8-beta.1`: [@tone-leh](https://github.com/tone-leh), [@OyatsuSuki](https://github.com/OyatsuSuki), [@Gruu6y](https://github.com/Gruu6y), [@yzd05](https://github.com/yzd05), [@hukun01](https://github.com/hukun01), [@zmzwynzj](https://github.com/zmzwynzj), [@wanghaoyi216](https://github.com/wanghaoyi216), [@legegeCoder](https://github.com/legegeCoder), and [@IASUI](https://github.com/IASUI).*

## [1.0.7] - 2026-11-24

> **Obsidian Prism `v1.0.7` Stable Release** consolidates all Beta iterations and polish since `v1.0.6`, spanning **Smoked Obsidian visuals and dual-mascot optical interactions**, **modular on-demand architecture with 45x cold-start acceleration**, **thought process & session title auto-translation with 1-click diagnostics**, **bilingual Windows & macOS installers with post-update resilience**, **10 community PR integrations**, and **zero open CodeQL security alerts**.

### Visual Polish, Desktop Companions & UX

- **Unified Smoked Obsidian Facets & UI Polish**: Refines chat bubbles, file strips, Artifact cards, keycap "Allow" buttons, single-frame chips, and pinned context vials; strips hairline orbital arcs from Home Studio; restores `7px × 2px` luminous dash cores for subagent spinners only; and boosts `ask_question` selected contrast & zero-reflow Submit clearance.
- **Desktop Mascots Elevated `peek`, Prism Rim Ambient Bounce Light, Home Pass-Through (#39) & Pixel Micro-Theaters**: Elevates `peek` geometry above the prism rim (`z: 8`) behind overlays (`z: 12+`) with full pointer pass-through; adds `source-atop` silhouette-contained bottom ambient rim bounce lighting synced with the 6 prism palettes while preserving `0fps` sleep; fixes home toolbar occlusion (#39); and adds `0fps` habitat props, feeding easter eggs, and 9 slash micro-theaters.
- **Two-Column Settings Overhaul, Independent `effortMemory` Toggle (#9/#11) & Beta Tab**: Redesigns settings with 10 thumb switches and 5 accent dots; adds `sidebarNavFold`, `scrollBottomMotion`, and `effortMemory` (default `on`, remembers per-model & Orchestrator effort even when the effort slider is off); and organizes experimental items under a clearly labeled "Beta" tab.

### Modular Architecture, Translation & Performance

- **On-Demand Modules, Zero-`eval` LZSS & Unified Disk Cache (45x Cold Start)**: Splits Thought Translator (`0 B` when off), Inline Diff Preview, and local static/video Wallpapers (Beta, off by default) into on-demand modules with `.bundle-cache.json` (`~26 ms` cold start), Canvas VRAM `0x0` sleep reclamation, and the core bundle kept under `685,000 B`.
- **Thought & Async New-Conversation Title Translation, 1-Click Diagnose & Proxy Support (#14/#27)**: Resolves 5 intermittent translator root causes; adds async OS proxy detection, manual HTTP/HTTPS/SOCKS5 proxy config, opt-in tool-summary batch translation, 5-locale 1-Click Diagnose, and opt-in `translateTitles` with targeted MutationObserver support for asynchronously generated new conversation titles (excluding chat streams, lossless restore on disable).
- **60fps Effort Slider Refactor & Core Interaction Fixes (#11/#15/#16/#31)**: Eliminates per-frame reflows during slider drags; fixes React 19 multi-HostText switching (#11), bilingual label flicker/drop (#16/#31), side-pane maximize squeeze, native `<select>` contrast (#15), capture-phase `/btw` menus, and v2.34 `/compact` double-insert.

### Bilingual Installers, Localization & Post-Update Resilience

- **Bilingual Win/macOS Installers, Instant Host-i18n Rollback & External Patch Notice (#37 / #18 Layer A)**: Localizes all C#/Swift installer wizards, tray menus, and logs with `--lang` overrides; completes English UI strings; ensures instant lossless `host-i18n` teardown with an amber external-patch notice pill; and adds built-in Swarm host card strings (#18 Layer A).
- **Post-Update Persistence Hardening & macOS Relaunch / Lossless Launcher (#38)**: Fixes macOS relaunches dropping `--remote-debugging-port=0` via normalized `.app` paths, Helper/`SingletonLock` waits, `ELECTRON_RUN_AS_NODE` stripping, `open -na`, and an optional signature-safe `~/Applications/Antigravity Prism.app` launcher; hardens Win/macOS/CLI installers against stale ports, safe reparse tags (WOF/Cloud/Dedup), file locks, and PID reuse.

### Community PRs & Security Hardening

- **Zero CodeQL Alerts & All-OS Node 22 CI Green**: Resolves all CodeQL alerts (`#32`–`#37`), sandboxes inline-diff Git RPCs and wallpaper single-`fd` reads, fixes Node 22 timer/SIGTERM CI races, and expands automated tests to **`584 pass / 0 fail`**.

### Acknowledgements

  - *Special thanks to all PR authors and issue reporters who shaped `v1.0.7`: [@yzd05](https://github.com/yzd05), [@zzirui321-rgb](https://github.com/zzirui321-rgb), [@Kazaorus](https://github.com/Kazaorus), [@DDykarc](https://github.com/DDykarc), [@SuzumiyaHaruhi719](https://github.com/SuzumiyaHaruhi719), [@boy14204367](https://github.com/boy14204367), [@nanpi8633-spec](https://github.com/nanpi8633-spec), [@yanzhem02](https://github.com/yanzhem02), [@awasllll0317](https://github.com/awasllll0317), [@baihao2006](https://github.com/baihao2006), [@fenzsen](https://github.com/fenzsen), [@L-yifan](https://github.com/L-yifan), [@Gruu6y](https://github.com/Gruu6y), and [@Freezecatmeow](https://github.com/Freezecatmeow).*

## [1.0.6] - 2026-11-21

### Performance

- **Host Localization Engine Overhaul**: Adds 327-regex fast indexing and `2048`-entry bounded positive/negative caches (**3.2x** faster cold start, **25.9x** faster negative-cache lookups), eliminates `pointerenter` recursive DOM rescans (0 rescans), and adds `5ms` frame-budget time slicing.
- **Zero Top-Level `:has()` & Zero-Reflow Settings Panel**: Eliminates all top-level `:has()` selectors in `style.css` via targeted `O(1)` attributes (reducing Blink `RecalcStyle` by ~80%), and introduces collapsed lazy-building plus Read-then-Write updates in `settings-panel.js` (eliminating 238 click-time layout reflows and 600-button full scans).
- **Mascot RLE Canvas Batching & True `0fps` Blur Hibernation**: Batches pixel draws via horizontal RLE `fillRect` + `lastFill` skip + cached 2D context (**-90%** CPU), and honors `data-ag-cs-win-blur="1"` for true `0fps` / zero-RPC hibernation on macOS and high-refresh displays.
- **`v2.34.0` `renderer-proxy` Tiered Caching, Daemon Heap & Installer Slimming**: Caches LS wrapper via `WeakRef` with request coalescing and tiered TTLs; trims daemon resident heap by **35.5 MiB** and excludes promo screenshots from installer bundles (**~1.6 MB**, **-85%**).

### Fixed

- **Fix P0 `mainFrameId === null` CDP Binding Paralysis**: Resolves `Page.getFrameTree` timeouts that permanently disabled all privileged CDP bindings (including Thought Translator).
- **Fix Scrollbars & UI Regressions**: Fixes Windows dual scrollbars and exposed native arrows ([#8](https://github.com/itsKyze/obsidian-prism/issues/8)), telemetry subagent label truncation, queued-message 3-gear button mis-replacement, and stale purple `Extra` badge when switching from `XHigh` to `Carbon`.

### Compatibility & Release Channels

- **13-Provider Localization Coexistence & Hardening**: Adds fingerprinting to politely yield to the top 13 active community localization plugins on GitHub, zero `Map.prototype` hijacking immunity, 5 anti-mistranslation exemption attributes, and bilingual model/effort parsing.
- **Stable / Beta Update Channels & Discussion Template**: Expands validated settings to **30** keys with `updateChannel` (`stable` / `beta`), automatic CI `--prerelease` tagging, and a new community Discussion issue template.

### Acknowledgements

- Special thanks to [@TheSixPasserby](https://github.com/TheSixPasserby) (PR #6, credited via `Co-authored-by`) and community contributors [@Gruu6y](https://github.com/Gruu6y) (#2/#3/#8), [@Gyf0402](https://github.com/Gyf0402) (#4), [@TheSixPasserby](https://github.com/TheSixPasserby) (#5), and [@boy14204367](https://github.com/boy14204367) (#7) for their profiling, PRs, and actionable bug reports.

## [1.0.5] - 2026-11-21

### Added

- **Built-in Host Localization (On-Demand Runtime Module)**: Zero modification to official `app.asar`; injected on-demand via an isolated runtime module (`vendor/host-i18n/`) with zero static main-bundle overhead, shipping `3,361` exact entries and `327` regex rules. Exposes a tri-state setting (`auto` / `on` / `off`, defaulting to `auto`), a universal 4-layer auto-yield and `3000ms` ping-pong circuit breaker for external localization plugins, `WeakRef`/`WeakMap`-backed zero-leak snapshots, `0fps` blur hibernation, and 100% lossless original-text restoration.

### Fixed

- **Fix GitHub Issue #1 (Narrow-Screen & Side-Panel Bottom Bar Crowding / Jitter)**: Introduces 5-tier fluid collapse choreography (Tier 1 gracefully collapses the model name first while retaining icon, quota, and chevron, progressively compacting down to a `26×26` frosted-glass context ring), `0-Reflow` `ResizeObserver` sizing with GPU `transform: scale(1.27)`, and container-relative `min(332px, 46%)` right-pane anti-collapse protection (compatible with maximized panels).
- **Dual-Mascot (Cat + Clawd) Side-Panel Snap, Debounced Parabolic Rebound & Model-Selector Handoff Animation**: Eliminates teleportation when grabbing sliding mascots, stabilizes wide-screen landing positions, aligns mini-crab totem stacks, and ensures click-through never blocks model-menu dismissal.

### Security & Quality

- **CodeQL & Security Audit Hardening**: Resolves CodeQL Alerts #30/#31 and polynomial regex backtracking risks, closing all 27 security and stability findings identified during audits.

### Architecture & Localization

  - *Localization Architecture*: Streamlines multi-lingual host localization runtime via pure CDP on-demand channel architecture.

## [1.0.4] - 2026-11-21

### Added

- **Auto-Update Check, Optional Auto-Update Toggle (`autoUpdate: "off"` by Default) & Hot-Reload Upgrades**: Adds an isolated Node-side `sidecars/daemon/update-service.mjs` (zero outbound requests from renderer code; `45s` startup check + `6h` interval, `10s` manual cooldown) enforcing strict GitHub host allowlists with hop-by-hop redirect validation, a `64 MiB` download cap, and **mandatory fail-closed SHA-256 verification** against release `digest` / `SHA256SUMS.txt` (simultaneously generated and uploaded by `.github/workflows/release.yml`). Expands the settings schema to **28** validated keys across all 5 languages, adding status badges, one-click hot-reload updates, and reload/restart guidance in **Settings → About**; supports silent in-place upgrades with live multi-window hot-reinject on Windows, `git pull --ff-only` hot-sync with core-change notices for source repos, and official `.dmg` release links on macOS.
- **In-Settings One-Click Uninstall (Optional Data Purge) & Telemetry Disk LRU Governance**: Adds an inline-confirmed uninstall workflow in **Settings → About** (data purge unchecked by default; automatically backs up `config.json` to `~/.gemini/config/obsidian-prism-config.backup.json` and restores it on reinstall). Opting into purge (`--purge-data` across Windows, macOS, and CLI) cleanly removes plugin configs, caches, 12 Prism `localStorage` keys, and `telemetry/`, while strictly blocking symlinks/reparse points, unowned `AG_PRISM_TELEMETRY_DIR` overrides, and user-data redline directories (`conversations_archive`, `prism-knowledge-space`, `Antigravity-Spark`) and their descendants. Adds active-file-safe LRU disk pruning to `history.mjs` and `usage.mjs` (`UsageLedger` defaults to `256` files).

### Fixed

- **Eliminate Multi-Tier & Cross-Version Model-Selector Deadlocks**: Rewrites effort-slider click interception as strictly **Fail-Open**, covering **Jio / Free** (single-tier `Claude 4.6 (Thinking)`, `GPT-OSS 120B`, `Gemini 3.8 Flash (Minimal)`), **Pro** (disabled/non-Carbon rows), **Ultra 20x**, and `v2.33`/`v2.34`/future hosts (100% native click pass-through whenever React Fiber lookup misses). Gates native submenu hiding behind `html[data-ces-slider-ready='1']` and clears it immediately on menu close (fixing `justClosed` cleanup and closed-state `localStorage` cache misses), eliminates dual `MutationObserver` feedback loops, and defers Orchestrator WebGL2 mount by one `rAF` frame.
- **Fix Mid-Stream Mixed-Language Translation Halts & End-to-End 5-Locale Support**: Refactors client/server `isAlreadyTargetLang` heuristics so mixed Chinese/English reasoning is no longer skipped prematurely, stops `res.skipped === true` from poisoning local caches or locking render state, normalizes `zh-HK`/`zh-MO -> yue` and short-text boundaries, and wires locale-isolated caching, prompts, and machine-translation targets across `zh-CN`, `zh-TW`, `yue`, `en`, and `ja`.

### Security & Compliance

- **Rate-Limit & Anti-Detection Hardening, Zero Prototype Patching & Zero Renderer Outbound Calls**: Effort slider drags now commit once on `pointerup`; removes all `HTMLElement.prototype.focus` / `Element.prototype.focus` prototype overrides; caches `startCascade` protocol stage in `reserveSession` to eliminate repeated probing errors; removes direct renderer calls to `translate.googleapis.com` (guaranteeing zero Google Translate / GitHub API outbound requests in compiled bundles); increases quota hover cooldown to `20s` / manual cooldown to `5s` and slices historical step folding across `rAF` frames; expands automated tests to **297** cases while keeping the default static main bundle at **`692,096 B` (`675.88 KiB` < `680 KiB` hard cap)**.

### Platform Testing Note

>
> All Windows installer, daemon, hot-update, uninstall, and live Antigravity `v2.34.0` features in `v1.0.4` have been compiled and verified on Windows. Because this release was prepared in a Windows development environment, macOS-specific changes (`installer/macos/Setup/main.swift`, `installer/macos/Common/CdpClient.swift`, and macOS update prompts) have not yet been compiled or tested on physical macOS hardware and will be verified on GitHub Actions macOS CI; macOS users are welcome to report any issues via GitHub Issues.

## [1.0.3] - 2026-11-21

### Fixed

- **Effort Slider Unlock, Living-Crystal Orchestrator Prism Bar & Claude Icon Sync**: Adapts to Antigravity `v2.34.0`'s shift from display-name keys to kebab-case slugs in `selectorCtx.effortIndex` (`gemini-4-neon`, `claude-opus-5-5`, `gemini-3.8-flash`) via `normalizeEffortIndex` and unified slug lookup, restoring unlocked multi-tier dragging and accurate tier badges across all 7 model groups. For `v2.34.0`'s selectable-planner Orchestrator, keeps the native submenu while seamlessly blending a frameless WebGL2 prism slider into the menu: the **active left side** renders polished, glossy cut crystal (crisp facet depth, top glass specular ribbon, 105px spectral dispersion, and 4-anchor glints), while the **inactive right side** recesses into an etched crystal-bed channel with subtle slow-flowing precursor liquid caustics (automatically sleeping at `0fps` when full, reduced-motion, ambient-off, or menu-closed), paired with **`2×8px`** dual-contrast etched detent ticks and a **gunmetal titanium-grey knob** ringed by a compact 32px mouse-tracking composer prism rim (falling back to the laser-etched locked `Auto` bar on legacy hosts). Selecting a Claude planner under Orchestrator automatically shows the Claude brand icon and camp state on the composer trigger.
- **Telemetry Bar & 512K Context Vial Recovery (Read-Only Renderer `lsWrapper` Fallback, 0 B Main-Bundle Cost)**: Restores live telemetry on Antigravity `v2.34.0` where `language_server` no longer passes `--csrf_token` on the command line. Adds a Node-side read-only fallback (`renderer-rpc-adapter.mjs`) while keeping the direct HTTP path 100% intact for `v2.33.x` and earlier. Enforces a 5-method read-only allowlist and strict UUID validation, projects numeric/timestamp telemetry in-renderer while stripping all prompts, snippets, tool payloads, and token breakdown trees before crossing CDP, and normalizes Protobuf-ES `Timestamp`, `Duration`, oneof `remaining`, numeric `apiProvider`, and `step.case` fields back into live TPS, TTFT, cache hit rate, quota buckets, and 512K vial metrics.
- **Usage Rollup Full History, Step Counts, 24h Distribution & Subagent Recovery**: Compensates for the removal of `getAllCascadeTrajectories` in `v2.34.0` by supplementing `searchConversations` with read-only local `.db` ID discovery via `discoverLocalConversations`, reusing projected trajectories with full `steps[i].metadata.createdAt` and `invokeSubagent` links inside `fetchUsageRollupBatch`, and fixing `stepCount === 0` precedence in `usage-core.js` to restore accurate step counts, hourly distribution, and subagent attribution.
- **Streaming Prose Choreography & Fallback Selector Adaptation**: Extends `stream-choreography.js` and `vendor/pulse-dashboard/inline-fallback.js` to match both legacy `[data-testid="planner-response-text"]` and `v2.34.0` `[data-testid="agent-response"] [data-markdown-root]`, restoring streaming fade-ins and code-scan animations.

### Changed & Optimized

- **Eliminate 15s Process-Discovery Churn in `renderer-proxy` Mode**: Extends `AntigravityClient.discover()` cache TTL from `15s` to `120s` under `renderer-proxy` (still refreshing immediately on error) to stop periodic PowerShell/netstat scans, skips direct-CSRF background worker spawning in proxy mode, and aligns the projected trajectory budget to `8 MiB`.
- **Gemini 4 / Orchestrator Catalog Updates, CI Stability & Main-Bundle Discipline**: Adds `Gemini 4 Neon / Carbon / Argon / Hydrogen` and `Orchestrator (Neon|Carbon|Argon)` recognition across `usage.mjs`, `context.mjs`, and `model-glyph-crystal.js`, guards non-numeric `modelOrAlias.choice.value` against `NaN` and sorts summaries by recency before truncation in `renderer-rpc-adapter.mjs`, replaces a fixed-delay wait in `test/vendor-coexist.test.mjs` with bounded polling for macOS CI stability, upgrades the prism slider shader with zero new WebGL2 uniforms while keeping the default static bundle at **`684,659 B` (`668.61 KiB`)** (`+1,421 B` headroom under `670 KiB`), and adds `test/v234-compat.test.mjs` (bringing the suite to **276** tests).

## [1.0.2] - 2026-11-21

### Added

- **Chat Mode (Beta · Off by Default, `sidebarStudio`)**: Adds an experimental `Chat Mode (Beta)` toggle under **Settings → Appearance → Beta** (`"off"` by default, hot-toggleable without restart, expanding the validated settings schema to **27** keys across all 5 languages). In the off state, the client is never compiled, no CDP binding is registered, and no background service starts. When enabled via an isolated on-demand module, it adds a Code / Chat dual-mode workspace featuring: (1) **Pure** per-session `CustomAgentSpec` isolation with inline policy toggles (web search, images/files, user rules, `zeroTools`) and dynamic plugin/MCP allowlists while keeping global Code permissions untouched (`globalPermissionWrites === 0`); (2) **Spark** single-directory workspaces with native folder pickers, safe file drag-and-drop import, and cross-platform Win32/UNC/WSL/`dev:ino` shared-directory detection; (3) sidebar folder drag-and-drop grouping, multi-select batch actions (skipping running/Code sessions), chat topbar actions (pin, rename, Markdown export, new chat), Gemini reasoning-tier model menu, minimal Pulse cards, and starter chips.
- **Conversation Storage Health & Offline Archiver (`npm run archive:conversations`)**: Adds 5-language local conversation DB diagnostics in **Settings → About** and one-click offline archive/restore script generation to curb `language_server` memory bloat from accumulated hidden subagent `.db` files. Strictly move-only (never deletes), bundling `.db` + `.db-wal` + `.db-shm` sets into manifest-tracked batches while preserving main conversations and active subagents, with lossless restore and recovery support.
- **Interactive GUI Install Confirmation (Windows & macOS)**: Both desktop installers now run a read-only environment preflight on launch (zero writes) and wait for explicit user choice (**Install / Reinstall & Upgrade**, **Uninstall & Restore**, or **Cancel**) instead of auto-installing immediately; `--silent` CLI automation remains fully compatible.
- **Local Optical & `/studio` Preview Workbench (`npm run workbench`)**: Includes the local `workbench/` visual preview suite (Single / Split / Quad / Matrix optical inspector plus sandboxed `/studio` Chat preview with project-scoped permission audit drawer), backed by **270** automated tests across Ubuntu 24.04, Windows, and macOS CI plus CodeQL security gates.

### Changed & Optimized

- **Host Turbo Runtime Relief & GPU Texture Reclamation**: Deduplicates repeated inline host `alert.css` `<style>` tags into a `<head>` singleton (restored losslessly on teardown), applies `decoding="async"` / `loading="lazy"` to images, pauses ambient/shimmer animations `1.2s` after window blur with `0ms` instant wake on focus/input, skips style reads and `postMessage` for collapsed/hidden extension iframes (syncing via `ResizeObserver` on reveal), short-circuits sealed `<pre>` code-block scans, and reclaims idle `ag-v2-chroma-fx` particle canvases to `0×0` to free GPU memory.
- **Background Telemetry & Daemon Memory Slimming**: Switches `vendor/pulse-dashboard/` to persistent Keep-Alive HTTP pooling (`maxSockets: 2`) with `includeMessages: false`, adds a zero-allocation discard fast path in `TrajectoryJson`, tightens memory/polling budgets (`4 MiB` reader, `32`-session LRU protecting active background jobs, `2 MiB` delegated usage, `48 MB` / `32 MB` worker old-space caps with OOM diagnostics), trims translator in-memory cache to `400` entries, and releases idle telemetry clients in Daemon after `120s` (or when `telemetryModule === 'off'`).
- **Chat Throttling & Lossless Main Bundle Slimming (`662.15 KiB < 670 KiB`)**: Bounds `lastKnownById` (`<= 2000`) and deleted tombstones (`<= 1000` / 5m TTL), adds deterministic timestamp parsing and render-signature DOM diff skipping in `sidebar-client.js`, and adds interface-safe `minifyGlsl` local-identifier shortening, safe 6-to-3 hex CSS compaction, compact 5-language dictionaries, and integer SVG coordinates—bringing the default static bundle down to **`678,046 B` (`662.15 KiB`)** with `+8,034 B` headroom.

### Security

- **Full IPv6 SSRF Defense & API Key Leak Prevention**: Adds complete IPv4 / 8-hextet IPv6 parsing in `translator-service.mjs` to block link-local, unspecified, cloud-metadata, IPv4-mapped/translated/compatible, NAT64, and 6to4 bypasses, tightens keyless local ULA prefix matching against public-domain spoofing, and rejects blocked custom `baseUrl` values outright rather than silently falling back to `api.openai.com` with third-party credentials.
- **Chat Beta Backend Gating, Fail-Closed Isolation & Sandbox Hardening**: Enforces disabled-state zero binding registration and pre-parse gating on `SIDEBAR_BINDING`, main-frame/document-generation verification with teardown revocation, normalized-action `Buffer.byteLength` payload caps (`128 KiB` / `12 MiB`), and client `setPrefValue(s)` rejection; enforces fail-closed Chat message send/creation isolation and zero-listener disabled state in `sidebar-client.js`; hardens `sandboxRoot` verification, blocked import extensions, prototype-pollution filtering, and zero-shell native picker invocations.
- **Installer, Archiver & Daemon Filesystem Hardening**: Adds Zip Slip prefix checks, reparse-point chain blocking, protected system/user root uninstall guards, PID identity checks, and `powershell.exe -EncodedCommand` (replacing `cmd.exe`) in `Program.cs`; hardens `conversation-archive.mjs` with full-platform `language_server` / host process detection (fail-closed on query error), strict CLI numeric validation, symlink-chain rejection, and `0o700` helper scripts; aligns `main.mjs`, `install-plugin.cjs`, and `cdp.js` on `O_EXCL ('wx')` atomic writes, `0o600` permissions, and symlink defenses.
- **Workbench, Omni & Host Bridge Hardening (0 CodeQL Alerts)**: Adds `fs.realpathSync` containment and loopback Host/Origin/`Sec-Fetch-Site`/`X-Studio-Token` (`timingSafeEqual`) checks in `workbench/server.cjs`, allowlists DOM attributes in `workbench/app.js` and sanitizes `SIDEBAR_BINDING` eval IDs in `main.mjs` (bringing open CodeQL alerts to **0**), strips local full paths from `workbench-page.mjs` `postMessage`, and restricts extension iframe theme `postMessage` to `plugin://`, `vscode-webview://`, and loopback origins.

### Fixed

- **Virtual-Scroll Session Flicker & Dual-Mode Transition Fixes**: Tracks real session IDs (`data-cascade-id` / `href`) instead of shifting virtual-scroll DOM indices in `stream-choreography.js`, adding `suppressEntryMotion` and Chat-mode mascot clearance.
- **Style Self-Healing, Beta Tab Persistence & Concurrency Fixes**: Aligns `data-ag-cs-flat` length-fingerprinted self-healing, fixes **Beta** sub-tab persistence in `settings-panel.js`, cancels pending `220ms` pulse-bar timers on `teardownCore()`, serializes `verifyAndHealEntry` via `_runEntryExclusive`, fixes `NaN` storage-index refresh and `_telemetryInFlight` protection in `_handleStorageAction`, and removes dead helpers/CSS.
- **macOS Compatibility & Version/License Alignment**: Allows macOS system root links (`/var`, `/tmp`) in `conversation-archive.mjs` while keeping all other symlinks blocked, fixes case-insensitive APFS path assertions in tests, and aligns `1.0.2` / `GPL-3.0` metadata across all manifests, templates, installers, and workbench views.

## [1.0.1] - 2026-11-18

### Added

- **Omni Native Right-Pane Browser Tab Integration & `v2.33.0+` Stock-First Yielding (`omniModule` / `linkTarget`)**: Yields 100% of stock `<a href="http...">` clicks and context menus to the host's native `defaultLinkOpenTarget`, in-page search, and confirmation modals, while routing bare URLs, `localhost` ports, and translated links into native resizable, multi-tab closable host Browser Tabs (`wcvBrowser` isolated views with `browser-hole-ancestor` transparent viewport pass-through and `v2.33.0+` right-pane scope compatibility).
- **Right-Click Context Menu (Zero Hover Clutter)**: Keeps reading surfaces free of hover toolbars; surfaces actions strictly on `contextmenu` over bare links, file pills, Artifact cards, code headers, and Mermaid diagrams (open in side-pane/default app, reveal in folder, copy absolute/relative paths, insert as `@mention` into composer, and zoom Mermaid diagrams).
- **Loopback HTTP `206 Range` Streaming Gateway & Unsupported-File Auto-Upgrade**: Adds a loopback-only (`127.0.0.1`) token-authenticated streaming server that yields cleanly to native host viewers (`<= 200MB` media, CSV, PDF, HTML, images) and automatically upgrades `> 20MB` / `> 200MB` size-limit or unsupported views in-place into five workbenches: (1) frame-stepped (`1/30s`) large video inspection, `A-B` loop, and lossless PNG frame capture; (2) real-time audio waveform rendering with millisecond markers; (3) checkerboard SVG/transparent-image zoom canvas with `1x/2x/4x` PNG export; (4) responsive local HTML sandboxes and streaming PDF reader; (5) frozen-header `CSV/TSV/JSONL` table search/sorting/pagination and `TTF/OTF/WOFF2` font waterfall specimens.
- **Zero-DOM-Mutation Ink-Feather Streaming Fade & Bare URL/Path Activation (`CSS.highlights`)**: Delivers 5-stage `::highlight(ag-stream-f0..f4)` word-level ink-feather streaming fade-ins across main responses and native thinking blocks (paired with a Smooth Token Pacer soft-focus engine in Thought Translator that settles to `0fps` on completion), while activating bare URLs, `localhost` ports, and local file paths without splitting or detaching host React 19 `HostText` nodes.
- **Host Workbench Integration, 26-Key Settings Center & Thought Translator Upgrades**: Adds real-time four-theme token syncing for `plugin://*` extension iframes, sticky headers with manual folding for completed code blocks (`>= 48` lines), conversation rail outline filtering with `Alt+↑/↓` navigation, and three-state `0fps` semantic edge cues; expands the settings schema to **26** validated keys with three scene presets (Full Visuals / Deep Focus / Silent Eco), sanitized JSON config backup/restore, and one-click stored API key clearing; adds `file://` line-number jump pills, keyless local LLM endpoints, concurrency queuing, and full local plugin deployment in Windows/macOS installers.

### Changed & Optimized

- **Microkernel Runtime Split**: Decomposes `ui-runtime.js` into a compact microkernel orchestrating 6 independent controller modules.
- **Shared-Pool Compiler & On-Demand Injection**: Upgrades `cdp.js` with a cross-module shared string pool, GLSL minification, and CSS constant folding (`669.08 KiB < 670 KiB` static main bundle, plus on-demand Omni client injection); reduces warm config refresh builds to `< 3.6ms` and enforces `~30fps` steady-state throttling with `0fps` idle sleep on 300Hz displays.
- **Zero-Visual-Loss Long-Session Optimization & Lock-Free Thought-Cache Overhaul (`52.5×` Streaming FPS Boost)**: Implements `O(1)` caching and strict DOM write/read phase separation across all runtime modules (`smooth-caret` fast-path selection gating, two-phase `prism-rim-canvas` geometry reads, conflict-free shared `CSS.highlights` buckets, and external Pulse re-injection deadlock prevention); overhauls Thought Translator storage caching with `checkVisibility()` hidden-ancestor ghost-DOM suppression, `800px` viewport-band lazy hydration on captured scroll, `O(1)` folded-preload regex/hash elimination, L1 hot-window idle-debounced flushes, first-frame persisted `custom` style-tag hits, and Daemon single-flight async atomic disk writes—delivering a `52.5×` streaming frame-rate boost (`3.30ms` P50 frame interval, `0.00ms` forced synchronous layout, and `74.5%` lower task time under full cache) in `34k+`-node sessions.
- **Telemetry `v0.9.1` Alignment, Solid Optical Quota Bars & 1:1 Pixel-Matrix Effort Slider**: Upgrades `vendor/pulse-dashboard/` telemetry engine with redesigned solid optical-gradient quota bars, main vs. Swarm/subagent token attribution, cache hit rate, and CDP process-lineage discovery; introduces a zero-WMI `NtQueryInformationProcess` fast path on Windows (`< 520ms`), dedicated `#ag-prism-pulse-bar` host isolation (auto-hidden on New Conversation home screens) with compact right-aligned context vial cards, and 1:1 faithful Claude / Gemini pixel-dot matrix, detent dots, and `High`-tier luminous border rendering on the effort slider.
- **Legacy Key & Dead-File Cleanup**: Retires 3 unreferenced legacy config keys (`ringMode`, `effortSliderStyle`, `effortAccent`), removes 8 unused legacy files under `vendor/pulse-dashboard/compat/`, and prunes unused localization entries, sprite tables, and stale CSS rules.

### Security

- **Per-Directory HMAC Sub-Tokens & Opaque Sandbox Isolation**: Protects local HTML preview mounts with `HMAC-SHA256(secret, mountId)` read-only sub-tokens (isolated from `/meta`, `/stream`, and `/viewer` with sliding TTL eviction) inside opaque `sandbox` iframes without `allow-same-origin`.
- **Top-Level Frame Verification on CDP Bindings**: Enforces top-level `mainFrameId` and main-world context validation across all `__agPrism*` CDP bindings, rejecting sub-`<iframe>` RPC calls.
- **Sensitive Credential & Remote UNC Blocking**: Applies pre- and post-`realpath` denylists for `.env*`, `.ssh`, `.aws`, private keys, browser credential stores, and local translator config files, while blocking remote Windows UNC paths (preventing NetNTLMv2 hash leakage) and executable shortcuts.
- **Cross-Site Guards, Linear Allowlist SVG Builder & CodeQL Hardening**: Enforces `Host`, `Sec-Fetch-Site`, explicit slice allocation bounds, strict `CSP`, and `Referrer-Policy: no-referrer`; builds sanitized SVG DOM trees via an `O(n)` lexical allowlist scanner and `createElementNS` (zero `innerHTML` / `DOMParser` sinks); escapes all dynamic CDP callback payloads via `serializeJsonForEval`, eliminates ReDoS backtracking in path tokenizers, and blocks redirects/cloud-metadata IPs in translator requests.

### Fixed

- **Single-Flight Config Broadcast & `pendingAckEpoch` Guard**: Eliminates UI state rebound during rapid consecutive setting toggles and prevents startup script handle leaks via session-scoped `pendingAckEpoch` tracking and single-flight broadcast coalescing.
- **Thought Translator Zero-Flicker `appendData` Streaming, V8 Binding & Badge Fixes**: Preserves live `CSS.highlights` ranges via `TextNode.appendData` with incomplete-Markdown tail buffering and block-level DOM reuse for zero streaming flicker; connects cache stats, disk cache clearing, and queue cancellation through `window.__agPrismThoughtBridge.call`, and fixes false fallback badges on AI responses.
- **`Antigravity v2.33.0+` Dual-Layer Port Self-Healing, Zero-Node Daemon Bootstrap & Stale-PID Guard**: Automatically maintains `--remote-debugging-port=0` on `Antigravity.lnk` shortcuts for `Antigravity v2.33.0+` (cleanly stripped on uninstall) and offers deduplicated single-prompt safe relaunch recovery after `quitAndInstall` auto-updates; bootstraps the full local background `Daemon` via bundled Electron (`ELECTRON_RUN_AS_NODE=1`) without system Node.js, enforces 100% command-line signature checks (`NtQueryInformationProcess` / `ps`) with stale `.daemon.pid` self-healing, and prevents false style teardown in Swarm Full View (`Untitled Conversation`).
- **Font Fallbacks, Monochrome Token Sync & WCAG AA Contrast**: Adds Windows `Consolas` fallback for `SF Mono` and code ligatures; aligns the context vial, quota bars, and effort slider with `mono` silver-titanium tokens; calibrates stacking context layering between bottom telemetry popover cards and the pixel mascot stage; fixes `mascot: "minis"` persistence, `webglcontextlost` 2D fallback, and light-mode workbench contrast (`>= 4.87:1` WCAG AA).

## [1.0.0] - 2026-11-17

### Added

- **Four Dark/Daylight Themes**: Initial release with `obsidian`, `warm`, `crystal`, and `alabaster` palettes, automatic host light/dark tracking, and 5 UI languages (`zh-CN`, `zh-TW`, `yue`, `en`, `ja`).
- **Spring Motion, WebGL2 Shaders & Pixel Mascots**: Introduces 4-tier damped spring physics, WebGL2 horizon and glyph wavefields, read/write-separated smooth caret tracking, and optional composer pixel mascots.
- **Smart-Coexisting Telemetry, Effort Slider & Dual-Mode Thought Translator**: Ships the 512K shallow-water context vial, model-menu effort slider with Auto-Yield coexistence, dual-mode thought translation, standalone Windows/macOS installers, and `GPL-3.0-only` + `NOTICE` compliance metadata.
