# ADR-001: Zero Runtime External Dependencies & Node >= 22.0 CJS/ESM Layering

- **Status**: Accepted (Immutable)
- **Guarded Law**: [`.github/ARCHITECTURE.md`](../../.github/ARCHITECTURE.md) Law 1 · **Gate**: [`architecture-fitness.test.mjs`](../../test/gates/architecture-fitness.test.mjs)

## Context
The plugin runs on users' local machines via standalone scripts and native installers. Introducing third-party `node_modules` causes offline installation failures, supply chain risks, and unchecked installer payload sizes. Furthermore, Node `22.0–22.11` did not enable `require(esm)` by default, meaning synchronous `require('*.mjs')` from CommonJS throws `ERR_REQUIRE_ESM`.

## Decision
1. `package.json#dependencies` is permanently locked to **0 runtime external packages**. Node-side code uses only `node:*`, `fetch`, `WebSocket`, `node:sqlite`, and `node:test`; browser-side code uses only native Web APIs;
2. Maintain strict `L0 -> L4` and `src/` four-tier acyclic DAG (`L0 config/utils -> L1 cdp/compat/compiler/channels/security -> L2 platform -> L3 daemon`);
3. Standardize `.cjs` for `src/{utils,config,cdp,compat,compiler,channels,platform}/` and `.mjs` for `src/{daemon,security}/`. Mixing extensions within directories or synchronous `require('*.mjs')` from CommonJS is prohibited.

## Why Never Revert
Reverting to external npm packages or introducing cross-layer reverse imports destroys standalone greenfield distribution, instant cold starts, and universal compatibility across Node `22.0–24.x`.
