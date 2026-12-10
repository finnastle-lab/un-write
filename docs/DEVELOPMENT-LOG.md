# un-write — development log

## 2026-12-10 · Session 01 · v4 foundations

Repository checked: `finnastle-lab/un-write`; default branch `main`, baseline commit `6bd908134ade8661f32a8bb92ca69da83e81011b`.

### Inventory verified by reading the repository
- Vite/React/TypeScript + CodeMirror 6.
- Existing analysis: structural, figurative, punctuation, phrase, transition, vocabulary detectors; exclusions and overlap resolution; score breakdown; v3a deterministic word swaps.
- Existing secondary view: model-register classifier and watermark-survival / shadow-key simulations.
- Existing Pages deployment on push to `main`.
- `package.json` initially has build/dev/preview but no automated test script and no CI regression job.

### Changes in this branch
- `docs/SCOPE-v4.md`: approved v4 directions and staged release gates.
- Added regression benchmark / automated tests and CI staging (see commit diff and execution record).
- **No edits to core app files or production deployment workflow** in the foundation changes.

### Execution record
- Initial remote code inspection: completed.
- Pre-existing automated test suite: not present; no historical tests claimed as executed.
- Initial CI run failed (Node ESM could not resolve extensionless TypeScript imports). A subsequent tsx attempt failed at `npm ci` because package-lock was not updated; that approach was discarded. The test runner now uses a small native ESM resolve hook (`tests/resolve-ts.mjs`), leaving application imports untouched.
- **Verified GitHub Actions run 48472465918 at commit `a949930435d6aa46c6f6d27b56dbd2b61446d0b3`: `npm ci` succeeded; `npm test` executed 15 tests, 15 passed / 0 failed; `npm run build` succeeded (`vite build` completed).** [CI run](https://github.com/finnastle-lab/un-write/actions/runs/48472465918).
- `npm ci` reported **3 dependency audit vulnerabilities: 1 moderate, 2 high**. These are unresolved and need a scoped dependency/security review; this run did not execute `npm audit` for details.
- Browser-level UI tests, accessibility tests and ~80-case editorial benchmark: **not run**.
- Live production: untouched; `main` not merged.
- Pull request: [#2 (draft)](https://github.com/finnastle-lab/un-write/pull/2).

### Issues to address
- Current exclusion gate covers fenced code, inline code and URLs; citations/quotes and user-defined protected spans need an explicit v4 policy.
- Existing raw `onmousedown` tooltip swap is destructive at the click point, without an accept/reject proposal review.
- Existing editor unmounts when switching views, which may affect undo history. Cover in browser integration tests.
- Current score is stylistic heuristics, not authorship evidence; the original verdict copy should be reviewed for overclaiming.
- External model integration requires explicit consent/privacy review and safe credential handling.

### Next actionable task
Review dependency audit findings and expand browser-level regression coverage. Then implement non-destructive editor proposals and protected spans on a separate development branch; keep the default branch unchanged.
