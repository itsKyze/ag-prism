# ADR-003: Antivirus Redlines, Native FilePicker.cs & SignPath Two-Step Signing

- **Status**: Accepted (Immutable)
- **Guarded Law**: [`.github/ARCHITECTURE.md`](../../.github/ARCHITECTURE.md) Law 7 · **Gate**: [`security-redteam.test.mjs`](../../test/gates/security-redteam.test.mjs)

## Context
Historical setups using hidden PowerShell (`-WindowStyle Hidden`), `Add-Type` dynamic C# dialog compilation, WMI queries, and inline `node -e` self-deleting scripts triggered false-positive heuristic alerts under Windows Defender and third-party antivirus engines. Additionally, Windows `installer.exe` embeds `watcher.exe` and `install-manifest.json` SHA digests; inverting the build/sign order invalidates hashes or leaves binaries unsigned.

## Decision
1. Permanently eliminate hidden PowerShell, `-EncodedCommand`, WMI (`Win32_Process`, `Get-CimInstance`), `Add-Type`, `WScript.Shell`, `taskkill` / `Stop-Process`, and un-whitelisted inline `node -e`;
2. Native file/directory selection uses statically compiled [`installer/watcher/FilePicker.cs`](../../installer/watcher/FilePicker.cs) WinForms STA subcommands;
3. Strictly enforce the two-step signing sequence in [`docs/CODE_SIGNING_POLICY.md`](../CODE_SIGNING_POLICY.md): **first build and sign `watcher.exe` via SignPath -> embed signed `watcher.exe`, compute manifest hashes, and sign `installer.exe`**.

## Why Never Revert
Any regression in antivirus redline patterns triggers security blocks across user systems. Inverting signing order breaks Authenticode trust chains and installation manifest verification.
