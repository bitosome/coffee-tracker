# Coffee Tracker

<!-- workspace-pointer -->
## Shared workspace rules

Part of the bitosome Home Assistant workspace. Shared rules, access (SSH, ha-mcp) and processes
are in `../AGENTS.md` (the workspace entry point) and `../home-assistant-knowledge/`; they take
precedence over this file. Build, test, release and known gotchas for this repo:
[repo catalog](../home-assistant-knowledge/docs/repo-catalog.md#coffee-tracker).

- Edit and release from this checkout; never patch production directly.
- Push, tag/release, HACS install, production changes, reloads and restarts need the owner's explicit approval.
- Shared UI comes from `@bitosome/ha-card-ui` (exact release tarball pin). Build anything two or more cards use there first; follow `../home-assistant-knowledge/docs/card-style-guide.md`.
- After a release or install, update `docs/current-state.md` and `docs/changelog.md` in the knowledge repo.

This repository owns the Home Assistant integration and bundled Lovelace card.

- Store money as integer cents, validate decimal input, serialize mutations, and save before publishing success. Never use browser storage for the authoritative balance/history.
- All pool users share the same persisted ledger. Preserve Home Assistant context and entity permissions for service calls. Public examples/tests must use synthetic data.
- Never test against a real pool or deploy to a live Home Assistant without authorization.
- Frontend must follow Space Hub Card tokens/typography/isolated under-tile glows. Use the versioned `@bitosome/ha-card-ui` package and preserve its provenance and license; do not fork tokens, glows or modal behavior locally. Support light/dark, narrow mobile, accessible labels, and reduced motion.
- Integration category in HACS: ship the built card inside custom_components/coffee_tracker/www. Do not require a second Dashboard installation.
- Keep Python integration, pure ledger, frontend presentation, and tests separate. Build and test before committing/releasing; keep package/manifest/bundle versions aligned.
