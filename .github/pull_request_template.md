## Summary
- 

## Verification Checklist
- [ ] `npm run test:gates` and `npm test` pass with 0 failures (`0 fail`)
- [ ] Channel 1 across all 9 locales packaged size `< 390,000 B`, `pulse-vial-bridge.js < 31,000 B`, `style.css` has 0 `:has()` and pure ASCII
- [ ] New tests are organized under domain-scoped test files (no version-stamped `v10x-*` or `issueXX-*` test files), and 0 unexpected root files
- [ ] Zero plaintext API keys, private URLs, local paths, or confidential tokens
- [ ] Preserves `GPL-3.0` license and attribution chains in `NOTICE` and `THIRD_PARTY_NOTICES.md`
