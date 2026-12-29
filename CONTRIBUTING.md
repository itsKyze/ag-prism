# Contributing to AG Prism

Thank you for contributing to **AG Prism**!

## Getting Started

1. Fork and clone the repository:
   ```bash
   git clone https://github.com/itsKyze/ag-prism.git
   cd ag-prism
   ```
2. Deploy locally for testing:
   ```bash
   npm run install:plugin
   node tools/install-plugin.cjs --status
   ```
3. Run the test suite before submitting changes:
   ```bash
   npm test
   ```

## Pull Request Guidelines

- Keep pull requests focused and small.
- Match the repository's existing code style and security boundaries (loopback-only local services, strict `file://` allowlists, sanitized config exports).
- Update `CHANGELOG.md` and keep version strings synchronized across `package.json`, `plugin.json`, `README.md`, and `README.en.md` when bumping releases.
- Never commit secrets, API keys, or personal configuration files.

## License

By contributing, you agree that your contributions will be licensed under **GPL-3.0-only** in accordance with [LICENSE](LICENSE) and [NOTICE](NOTICE).
