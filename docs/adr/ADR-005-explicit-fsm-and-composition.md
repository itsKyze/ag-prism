# ADR-005: Explicit Composition Subsystems, FSM Circuit Breaker & SHA-256 Fingerprints

- **Status**: Accepted (Immutable)
- **Guarded Law**: [`.github/ARCHITECTURE.md`](../../.github/ARCHITECTURE.md) Law 5 · **Gate**: [`architecture-fitness.test.mjs`](../../test/gates/architecture-fitness.test.mjs)

## Context
Legacy daemons using `Object.assign(PrismDaemon.prototype, ...)` merged thousands of lines into an unwieldy god object, making isolated testing nearly impossible. Ad-hoc boolean flags and wall-clock debounce timers produced oscillations, race conditions, and false health reports under delayed DOM mounts.

## Decision
1. Eliminate all `Object.assign(*.prototype, ...)` mixins in `src/`, adopting explicit composition via [`SessionRegistry`](../../src/daemon/session-registry.mjs), [`ChannelOrchestrator`](../../src/daemon/channel-orchestrator.mjs), [`TelemetrySubsystem`](../../src/daemon/telemetry-subsystem.mjs), and [`UpdateStorageSubsystem`](../../src/daemon/update-storage-subsystem.mjs);
2. Manage session and channel lifecycles through an explicit FSM in [`src/daemon/session-fsm.mjs`](../../src/daemon/session-fsm.mjs) (`AWAITING_DOM` capped at 3 retries; consecutive failures trigger exponential backoff);
3. Hot reload and style synchronization rely on content `SHA-256` fingerprints (`codeHash`, `cssHash`) rather than fragile timers.

## Why Never Revert
Implicit prototype mixins and wall-clock debounce in multi-window concurrent environments inevitably trigger self-healing oscillations. Explicit FSM + content hashing is the only provably idempotent approach.
