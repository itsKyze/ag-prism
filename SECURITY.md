# Security Policy

## Reporting a Vulnerability

Please **do not** open a public issue for security vulnerabilities.

Instead, report security issues privately using **GitHub Security Advisories** on this repository (`Security → Advisories → Report a vulnerability`), or contact the maintainer through [github.com/itsKyze](https://github.com/itsKyze).

Include:
- AG Prism version and OS (Windows / macOS).
- Steps to reproduce or a minimal proof of concept.
- Potential impact (e.g., local daemon gateway, CDP binding, file access, updater integrity).

## Supported Versions

Security fixes are applied to the latest published release on `main`.

## Security Notes

- Local services bind to loopback (`127.0.0.1`) only.
- Optional API keys for the Thought Translator are stored locally in `~/.gemini/config/` and never bundled in exports.
- Never commit `.env` files, personal API keys, or local plugin config files containing secrets.
