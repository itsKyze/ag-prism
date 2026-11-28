# ADR-004: Channel 1 Budget & Sole Channel Registry (CHANNEL_REGISTRY)

- **Status**: Accepted (Immutable)
- **Guarded Law**: [`.github/ARCHITECTURE.md`](../../.github/ARCHITECTURE.md) Law 3, 4 · **Gate**: [`bundle-budget.test.mjs`](../../test/gates/bundle-budget.test.mjs)

## Context
Bundling all features into the initial injection payload (Channel 1) inflates cold-start size, slows CDP transmission, and consumes unnecessary memory for users who have certain features disabled.

## Decision
1. Channel 1 across all 9 locales (+ `auto`) is strictly budgeted `< 390,000 B`, `pulse-vial-bridge.js < 31,000 B`, and incremental `configRefresh < 4,096 B`;
2. All non-critical features are declared as on-demand lazy channels in [`src/channels/registry.cjs`](../../src/channels/registry.cjs) (16 channels), each with its own byte ceiling and teardown handler;
3. When toggled `off`, an on-demand channel incurs **0 compile overhead, 0 DOM injection, and 0 memory consumption**.

## Why Never Revert
Bloating Channel 1 directly degrades first-screen rendering speed, increases CDP latency, and violates our lightweight performance contract.
