# Antigravity Host Compatibility Matrix & 10-Minute Rapid Triage Manual

> Infrastructure References: [src/compat/host-selectors.cjs](../../src/compat/host-selectors.cjs) · [scripts/probe-host-compat.mjs](../../scripts/probe-host-compat.mjs) · [test/host-compat-probe.test.mjs](../../test/host-compat-probe.test.mjs)

This manual provides rapid 10-minute diagnostic and compatibility reconciliation procedures for **Obsidian Prism** during frequent Antigravity host iterations. It enforces elastic selector contracts and an "N-2 minor version cleanup" policy to prevent hotfix bloat from becoming architectural debt.

---

## 1. Host DOM / CSS / RPC Change Ledger

| Antigravity Version | Key Changes | Impacted Contract IDs | Impacted Prism Modules | Adaptation & Retention Baseline |
| --- | --- | --- | --- | --- |
| **v2.33.x** | Baseline contracts established: standalone host shell `.agy-shell`, split sidebar `[data-testid="sidebar-split"]`, conversation view `[data-testid="conversation-view"]`, and input box `[data-testid="agent-input-box"]`. | `sidebarSplit`, `modelSelectorTrigger`, `modelSelectorPanel`, `composerFooter`, `composerEditor`, `conversationView`, `chatBackdropChain`, `mainContentBody` | `style.css`, `ui-runtime.js`, `smooth-caret.js`, `conv-aura.js` | Retained as long-term baseline contracts in the `primary` tier. |
| **v2.34.x** | Introduced Radix Popper portals (`[data-radix-popper-content-wrapper]`), auxiliary overview host panels (`overview-panel-host` / `aux-pane-split`), autoscroll viewport (`autoscroll-viewport`), and plan cards (`step-plan`); tightened backdrop transparency layering. | `hoverCardPortal`, `autoscrollViewport`, `overviewPanelHost`, `stepPlan`, `chatBackdropChain` | `style.css`, `ui-runtime.js`, `host-workbench-enhancer.js`, `vendor/omni-viewer/omni-client.js`, `vendor/thought-translator/thought-client.js` | Added new `data-testid` anchors to `primary` tier with `.agy-*` semantic classes in `fallback`. Scheduled for cleanup in **v2.36.x**. |
| **v2.35.x** | Upgraded reasoning effort triggers and model-lock selectors; added side-question `/btw` button (`side-question-button`); enhanced detached Swarm Sidecar window sync with `data-ag-prism-mode`. | `modelSelectorTrigger`, `composerFooter`, `sideQuestionButton`, `chatBackdropChain` | `vendor/effort-slider/slider-coexist.js`, `context-menu-btw.js`, `vendor/host-i18n/swarm-i18n-runtime.js`, `style.css` | Declared centrally via `host-selectors.cjs` without hardcoded Tailwind classes. Scheduled for cleanup in **v2.37.x**. |

---

## 2. Centralized Elastic Selector Contracts (13 Core Contracts)

All critical host DOM anchors are registered centrally in `src/compat/host-selectors.cjs` using a **three-tier fallback defense model**:

1. **`primary` (Stable Contract Tier)**: Binds to `data-testid`, `role`, or semantic `data-*` attributes; matching evaluates as `OK`.
2. **`fallback` (Semantic Class Tier)**: Engages when the host refactors `data-testid` (e.g. `.agy-*` or `aria-label`); matching evaluates as `FALLBACK_ONLY`, signaling a needed primary update in the next cycle.
3. **`structural` (Fragile Fallback Tier, `fragile: true`)**: Emergency structural signals (e.g. Tailwind utility chains or direct descendant structures); triggers a `FALLBACK_ONLY [FRAGILE]` diagnostic alert.

| Contract ID | Tier | Scope | Since Host Version | Impacted Modules |
| --- | --- | --- | --- | --- |
| `sidebarSplit` | `critical` | `shell` | `2.33.0` | `style.css`, `ui-runtime.js`, `host-workbench-enhancer.js` |
| `chatBackdropChain` | `critical` | `shell` | `2.33.0` | `style.css`, `ui-runtime.js`, `home-ripple-host.js`, `conv-aura.js` |
| `mainContentBody` | `critical` | `shell` | `2.33.0` | `style.css`, `ui-runtime.js`, `home-studio-panel.js`, `host-workbench-enhancer.js` |
| `conversationView` | `critical` | `conversation` | `2.33.0` | `style.css`, `ui-runtime.js`, `stream-choreography.js`, `conv-aura.js`, `context-menu-btw.js` |
| `composerEditor` | `critical` | `conversation` | `2.33.0` | `style.css`, `ui-runtime.js`, `smooth-caret.js`, `vendor/prompt-suggester/suggester-client.js` |
| `modelSelectorTrigger` | `critical` | `conversation` | `2.33.0` | `ui-runtime.js`, `vendor/periodic-picker/periodic-picker.js`, `vendor/effort-slider/slider-coexist.js` |
| `overviewPanelHost` | `major` | `shell` | `2.34.0` | `style.css`, `ui-runtime.js`, `vendor/omni-viewer/omni-client.js` |
| `composerFooter` | `major` | `conversation` | `2.33.0` | `style.css`, `ui-runtime.js`, `vendor/effort-slider/slider-coexist.js` |
| `autoscrollViewport` | `major` | `conversation` | `2.34.0` | `style.css`, `ui-runtime.js`, `host-workbench-enhancer.js` |
| `modelSelectorPanel` | `optional` | `overlay` | `2.33.0` | `style.css`, `ui-runtime.js`, `vendor/periodic-picker/periodic-picker.js` |
| `hoverCardPortal` | `optional` | `overlay` | `2.34.0` | `style.css`, `ui-runtime.js` |
| `stepPlan` | `optional` | `overlay` | `2.34.0` | `style.css`, `ui-runtime.js`, `vendor/thought-translator/thought-client.js` |
| `sideQuestionButton` | `optional` | `overlay` | `2.35.0` | `context-menu-btw.js`, `ui-runtime.js` |

---

## 3. 10-Minute Rapid Triage Standard Operating Procedure (SOP)

When a new Antigravity release alters styles or interactions, follow this 4-step procedure within 10 minutes:

1. **Minutes 0–2: One-Click Read-Only Probe**
   - If Antigravity is running with `--remote-debugging-port`:
     ```bash
     npm run compat:probe -- --live
     ```
   - For offline DOM snapshots or mock environments:
     ```bash
     npm run compat:probe -- --snapshot workbench/replica.html
     ```
   - The probe executes read-only `querySelectorAll` and `getBoundingClientRect` with zero writes or side effects.
2. **Minutes 2–5: Diagnostic Evaluation**
   - `OK`: All critical anchors matched; inspect CSS variables or animation layers if visual glitches persist.
   - `FALLBACK_ONLY`: Critical contracts degraded to fallback or fragile tiers; locate channels via `affectedModules`.
   - `BROKEN_CRITICAL` (exit code `2`): Critical contracts disconnected; export `--json` to isolate broken IDs.
3. **Minutes 5–8: Contract Reconciliation**
   - Update `primary` and `sinceHostVersion` in `src/compat/host-selectors.cjs`, then adjust affected channels and `style.css`.
   - Record changes in Section 1 of this ledger and add regression tests to `test/host-compat-probe.test.mjs`.
4. **Minutes 8–10: Gate Verification**
   - Run `npm run test:gates` and `node --test test/host-compat-probe.test.mjs` to ensure 0 regressions.

---

## 4. Hotfix Retirement Policy (N-2 Minor Version Rule)

To prevent compatibility bloat and maintain codebase cleanliness, the repository enforces an **N-2 retirement schedule**:

- **Version Tagging**: Any selector fallback branch or CSS/JS patch added for a specific host version must explicitly tag its introduction version (e.g. `v2.34`) in `src/compat/host-selectors.cjs` and Section 1 of this ledger.
- **Retirement Trigger**: When stable Antigravity advances to **`v2.(X + 2).0`** (e.g., reaching `v2.36.0` retires pre-`v2.34` legacy patches):
  1. Deprecated `fallback` and `structural` entries with zero active users are removed;
  2. Dead branches in `style.css` and channel code are pruned;
  3. This matrix is updated and validated with `npm run compat:probe` and `npm run test:gates`.
- **Exceptions**: Extended support requires written architectural rationale and a scheduled review milestone.
