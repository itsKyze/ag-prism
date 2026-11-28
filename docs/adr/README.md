# Architecture Decision Records (ADR) Index

This directory documents the core, non-negotiable engineering decisions for **Obsidian Prism** (*Why this must never be reverted*). Each card summarizes historical context, decision rules, non-reversion boundaries, and the automated fitness gates guarding them.
Day-to-day contributions must adhere to [`AGENTS.md`](../../AGENTS.md) and the supreme constitution [`.github/ARCHITECTURE.md`](../../.github/ARCHITECTURE.md).

| ID | Topic | Guarded Law & Core Gate |
| --- | --- | --- |
| [ADR-001](./ADR-001-zero-runtime-deps.md) | Zero Runtime External Dependencies & Node >= 22.0 CJS/ESM Layering | Law 1 · [`architecture-fitness.test.mjs`](../../test/gates/architecture-fitness.test.mjs) |
| [ADR-002](./ADR-002-host-safety-and-cdp-allowlist.md) | Host Physical Isolation & Strict CDP Allowlist | Law 7 · [`security-redteam.test.mjs`](../../test/gates/security-redteam.test.mjs) |
| [ADR-003](./ADR-003-anti-av-and-two-step-signing.md) | Antivirus Redlines, Native `FilePicker.cs` & SignPath Two-Step Signing | Law 7 · [`security-redteam.test.mjs`](../../test/gates/security-redteam.test.mjs) |
| [ADR-004](./ADR-004-ch1-budget-and-single-channel-registry.md) | Channel 1 `< 390 KB` Budget & Sole `CHANNEL_REGISTRY` | Law 3, 4 · [`bundle-budget.test.mjs`](../../test/gates/bundle-budget.test.mjs) |
| [ADR-005](./ADR-005-explicit-fsm-and-composition.md) | Explicit Composition Subsystems, FSM Circuit Breaker & SHA-256 Fingerprints | Law 5 · [`architecture-fitness.test.mjs`](../../test/gates/architecture-fitness.test.mjs) |
| [ADR-006](./ADR-006-zero-innerhtml-and-cssom-hygiene.md) | Runtime 0 `innerHTML`, CSSOM Hygiene & Bridge Observation Isolation | Law 6 · [`architecture-fitness.test.mjs`](../../test/gates/architecture-fitness.test.mjs) |

## Adding an ADR

1. Only when establishing new permanent architectural constraints, or upon explicit maintainer approval to adjust `test/gates/*`, create a new card following `ADR-NNN-<slug>.md` (15–25 lines minimalist format).
2. Update this index table and the links in [`test/gates/repo-hygiene.test.mjs`](../../test/gates/repo-hygiene.test.mjs).
