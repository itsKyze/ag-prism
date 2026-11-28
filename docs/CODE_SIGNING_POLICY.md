# Code Signing Policy

> **Free Code Signing Notice**
>
> Free code signing for official Windows release binaries of **Obsidian Prism** is planned to be provided by [SignPath.io](https://signpath.io/), using a certificate issued by the [SignPath Foundation](https://signpath.org/) (when enabled on official public release tags).

---

## 1. Open Source License & Scope

- **Project**: `itsKyze/obsidian-prism` (**Obsidian Prism**)
- **License**: **GNU General Public License v3.0 only (`GPL-3.0-only`)** — see [`LICENSE`](../LICENSE).
- **100% Open Source & Zero Runtime npm Dependencies**: All source code (JavaScript/ESM, C# Windows installer/watcher, Swift macOS installer/watcher, and Linux portable scripts) is publicly auditable in this repository with zero closed-source blobs and zero external runtime `node_modules` dependencies.
- **Signed Artifacts Scope**:
  1. `obsidian-prism-watcher.exe` — Background optical bridge watcher (embedded inside the Windows installer payload);
  2. `obsidian-prism-installer.exe` — Standalone Windows installer & uninstaller.

---

## 2. Reproducible Public CI & Two-Step Signing Pipeline

All signed release binaries **MUST** be built exclusively on public GitHub-hosted runners via [`.github/workflows/release.yml`](../.github/workflows/release.yml) from signed/protected `v*` Git tags. Developer workstations never submit ad-hoc local builds for signing.

To ensure every signed installation package is publicly verifiable and reproducible, all signing requests are submitted automatically by GitHub Actions CI upon release tag triggers. Personal development machines are prohibited from manually uploading binaries for signing.

### Two-Step Signing Order

Because `obsidian-prism-installer.exe` embeds `obsidian-prism-watcher.exe` inside its `AGY_PAYLOAD.zip` resource together with a SHA-256 `install-manifest.json`, Windows signing strictly follows a two-step order:

1. **Step 1 — Build & Sign Watcher**:
   `node scripts/build-installer.mjs --watcher-only --out dist/unsigned/obsidian-prism-watcher.exe`
   Submit `obsidian-prism-watcher.exe` to SignPath Foundation and retrieve `dist/signed/obsidian-prism-watcher.exe`.
2. **Step 2 — Embed Signed Watcher, Build & Sign Installer**:
   `node scripts/build-installer.mjs --prebuilt-watcher dist/signed/obsidian-prism-watcher.exe --out dist/unsigned/obsidian-prism-installer.exe`
   Compute exact SHA-256 digests into `install-manifest.json`, embed the signed `watcher.exe` into `AGY_PAYLOAD.zip`, compile `installer.exe` with synchronized PE version metadata derived from `package.json#version`, then submit `obsidian-prism-installer.exe` to SignPath Foundation.

---

## 3. Team Roles & Governance

In accordance with SignPath Foundation requirements, repository access and signing approval responsibilities are explicitly defined:

- **Committers & Maintainers**: Project maintainer [`itsKyze`](https://github.com/itsKyze) and authorized collaborators listed in [`docs/CONTRIBUTORS.md`](./CONTRIBUTORS.md).
- **Reviewers & Approvers**: Release commits must pass all automated architectural, bundle-budget, version-SSOT, and security red-team gates (`npm run test:gates`, `npm run version:check`, and full regression suite) before a release tag is created and approved for signing.
- **No Unreviewed Third-Party Code**: Community Pull Requests undergo code review and CI gate verification before merge; external contributors cannot trigger production signing secrets from forks.

---

## 4. Privacy & Host Safety Commitment

As documented in [`.github/SECURITY.md`](../.github/SECURITY.md):

- **Zero Telemetry / Zero Data Exfiltration**: Obsidian Prism does not transmit user prompts, file paths, API keys, or analytics to any external server.
- **Zero Host Binary Modification**: The installer and runtime never patch Antigravity's `app.asar`, never modify host executables, and never open host SQLite databases (`state.vscdb` or live `conversations/*.db`).
- **Loopback-Only Local Services**: Local companion services strictly bind to `127.0.0.1` with `Host` and `Origin` / `Sec-Fetch-Site` enforcement.

---

## 5. Verifying Release Integrity (`SHA256SUMS.txt`)

Every GitHub Release publishes a `SHA256SUMS.txt` file generated directly from the CI build artifacts. Users can verify both the SHA-256 digest and (when SignPath signing is active) the Authenticode digital signature before running any binary:

### Windows (PowerShell)

```powershell
# 1. Verify SHA-256 against SHA256SUMS.txt from the GitHub Release page
Get-FileHash .\obsidian-prism-installer.exe -Algorithm SHA256

# 2. Verify Authenticode signature (for SignPath-signed releases)
Get-AuthenticodeSignature .\obsidian-prism-installer.exe | Format-List Status, SignerCertificate, TimeStamperCertificate
```

### macOS (Terminal)

```bash
shasum -a 256 Obsidian-Prism-macOS-universal.dmg
# Compare the digest with the corresponding line in SHA256SUMS.txt
```

### Linux (Terminal)

```bash
sha256sum -c SHA256SUMS.txt --ignore-missing
```

---

## 6. Vulnerability Disclosure & Revocation

If you discover a security vulnerability, compromised artifact, or unexpected signature mismatch, please report it privately via **GitHub Security Advisories** as described in [`.github/SECURITY.md`](../.github/SECURITY.md). Verified security incidents involving signed artifacts will trigger immediate release withdrawal and SignPath certificate/artifact revocation notification.
