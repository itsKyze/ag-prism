# ADR-002: Host Physical Isolation & Strict CDP Allowlist

- **Status**: Accepted (Immutable)
- **Guarded Law**: [`.github/ARCHITECTURE.md`](../../.github/ARCHITECTURE.md) Law 7 · **Gate**: [`security-redteam.test.mjs`](../../test/gates/security-redteam.test.mjs)

## Context
Modifying the host's `app.asar` breaks software code integrity signatures, triggers update overwrite failures, and alerts host security checks. Cross-process `OpenProcess` killing or `EmptyWorkingSet` triggers antivirus detections and corrupts host state. Directly opening the host's live `state.vscdb` or `conversations/*.db` creates SQLite lock contention and database corruption risks. Invasive CDP domains (`Network.*`, `Fetch.*`, `Debugger.*`) violate host isolation and privacy boundaries.

## Decision
1. **Physical Isolation**: Permanently prohibit modifying `app.asar`, opening `state.vscdb` or `conversations/*.db`, and killing or trimming the host working set;
2. **Permanent CDP Allowlist**: All DevTools Protocol usage is strictly limited to `Page.*`, `Runtime.*`, `Target.*`, and `Browser.close` (diagnostic probe permits read-only `Performance`);
3. **Loopback Constraint**: All local HTTP servers strictly bind to `127.0.0.1` and validate `Host` and `Origin`.

## Why Never Revert
Any invasive call into host binaries, live SQLite databases, or high-risk CDP domains converts a pure optical UI suite into an intrusive vulnerability, compromising user trust and safety.
