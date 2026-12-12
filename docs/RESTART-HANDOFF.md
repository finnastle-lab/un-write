# un-write — restart handoff

Checkpoint: 12 December 2026. Paused for a higher-priority development project at owner's request. No release or merge authorised by this checkpoint.

## Where to resume
- Branch: `dev/v4-scope-regression-baseline`; [draft PR #2](https://github.com/finnastle-lab/un-write/pull/2).
- Production base: `main` at `6bd908134ade8661f32a8bb92ca69da83e81011b` as observed in PR #2.
- Verified foundation checkpoint: `54b723126dec4a294624822893131d7003076b8f`; [successful CI](https://github.com/finnastle-lab/un-write/actions/runs/48472528070). 15 baseline tests and production build were verified on the preceding implementation commit and CI is green at this checkpoint.
- Read [SCOPE-v4.md](SCOPE-v4.md), [DEVELOPMENT-LOG.md](DEVELOPMENT-LOG.md), [REGRESSION-BENCHMARK.md](REGRESSION-BENCHMARK.md). Earlier scope and provenance research remain in docs.
- All work so far is documentation and test infrastructure; v4 product code is not implemented.

## Reproduce
Check out the development branch, use Node 22 (CI uses the 22 series), then run:
```sh
npm ci
npm test
npm run build
npm run dev
```
Check the latest branch and PR CI before making any claims. Existing test runner uses a local ESM resolution hook; no new npm dependency was retained.

## Ordered restart tasks
1. Inspect latest branch/main differences; run the commands above.
2. Run npm audit, assess actual advisories and runtime exposure; fix safely in isolated commits. Three findings were reported previously (2 high, 1 moderate); not yet investigated.
3. Establish small browser regression coverage: paste, highlights, swap, undo/redo, tab switching and mobile layout. Check editor unmount/history behaviour.
4. Build a pure proposal model: source snapshot, range, original text, replacement, rationale, protected ranges, stale proposal rejection. Unit-test accept/reject, no-change, overlap, undo and exact source preservation before adding UI.
5. Integrate inline review into existing CodeMirror surface; only the six approved interface components in SCOPE-v4.md. Keep scope manageable.
6. Implement local Un-write and Cut through strategies independently; optional model adapter and separate Provenance Lab follow later. Never use a lower style score as the sole quality criterion.

## Release checklist
No merge until relevant unit, browser and editorial tests pass, privacy and accessibility are checked, and the owner approves release. Expand benchmark progressively; target ~80 varied cases, not yet complete. Preserve existing functionality, theme and research experiments. Record every executed test and commit in the development log. Do not treat conversation history as implementation evidence.
