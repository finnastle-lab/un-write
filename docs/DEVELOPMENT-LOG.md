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
- Local baseline tests: pending actual execution; test cases derived from the baseline code are not equivalent to a verified green run.
- Live production: untouched; `main` not merged.
- GitHub Actions: check the branch run before calling CI green.

### Issues to address
- Current exclusion gate covers fenced code, inline code and URLs; citations/quotes and user-defined protected spans need an explicit v4 policy.
- Existing raw `onmousedown` tooltip swap is destructive at the click point, without an accept/reject proposal review.
- Existing editor unmounts when switching views, which may affect undo history. Cover in browser integration tests.
- Current score is stylistic heuristics, not authorship evidence; the original verdict copy should be reviewed for overclaiming.
- External model integration requires explicit consent/privacy review and safe credential handling.

### Next actionable task
Verify a clean CI run for the baseline suite, then implement non-destructive editor proposals and protected spans on this branch or a successor branch; keep the default branch unchanged.
