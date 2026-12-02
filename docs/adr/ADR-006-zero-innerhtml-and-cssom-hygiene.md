# ADR-006: Runtime 0 innerHTML, CSSOM Hygiene & Bridge Observation Isolation

- **Status**: Accepted (Immutable)
- **Guarded Law**: [`.github/ARCHITECTURE.md`](../../.github/ARCHITECTURE.md) Law 6 · **Gate**: [`architecture-fitness.test.mjs`](../../test/gates/architecture-fitness.test.mjs)

## Context
When Electron/Chromium enforces Trusted Types, writing to `innerHTML` throws fatal exceptions and introduces XSS risks. Using `:has()` in `style.css` causes expensive full-tree style recalculations on frequent DOM changes. Non-ASCII characters cause encoding bugs, and overriding shorthand properties containing `var(...)` with longhand properties triggers Chromium CSSOM bugs. In `pulse-vial-bridge.js`, observing `style` attribute changes while writing `--pv-*` variables creates self-triggering microtask deadlocks.

## Decision
1. Runtime JavaScript is permanently locked to **0 `innerHTML` / `outerHTML` / `insertAdjacentHTML`** writes (using pure DOM APIs: `createElement`, `textContent`, `replaceChildren`);
2. `style.css` strictly enforces **0 `:has(`, 100% ASCII, and balanced brackets**; never override shorthands containing `var(...)` with longhands; no `--_*` or short `<= 4` character variables;
3. In [`pulse-vial-bridge.js`](../../runtime/pulse-vial-bridge.js), `MutationObserver` on host nodes monitors only explicit whitelist attributes (`attributeFilter` never includes `'style'`).

## Why Never Revert
Violating any of these rules causes silent UI crashes under Trusted Types policies, broken stylesheets, or 100% CPU lockups in host rendering threads.
