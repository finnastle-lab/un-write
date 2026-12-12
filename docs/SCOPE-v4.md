# un-write — v4 approved product scope

Status: approved direction; implementation is staged and must not be described as released.
Recorded: 10 December 2026. Baseline: `main` at `6bd908134ade8661f32a8bb92ca69da83e81011b`.

## Editorial proposition

un-write is an editorial instrument, not an AI-authorship detector or an automated replacement for a writer. Flags are observations, not proof of origin. Preserve the author's meaning, cadence, ambiguity, specific detail and control. A useful rewrite can be **no change**. Surface the contradiction that a rewriting tool can reproduce the conventions it criticises. Do not optimise solely for a lower AI-read score.

## Two distinct editing jobs

- **Un-write** — identify formulaic language, frictionless argument, excess scaffolding, over-polished rhythm and generic voice; propose restrained edits that recover specificity, nuance and an author's original register. Do not automatically flatten idiom or remove intentional repetition.
- **Cut through** — improve the priority and clarity of the central message, lead with the useful claim, reduce throat-clearing and redundancies, and sharpen the argument without adding unsupported claims or an artificial punchline. An editorial principle, not a numerical “Trott score.”

Each mode explains what it is attempting, what it changed, and what it deliberately left alone.

## Architecture and privacy

1. **Local-first by default.** Existing rules, exclusions, score, deterministic swaps and comparison remain in-browser; local work must not send user text externally.
2. **Optional model-assisted rewrite** requires a separate, explicit opt-in on each external rewriting flow; show destination/provider, what text is sent, privacy implications and failure behaviour before sending. Do not put API secrets in the static GitHub Pages bundle or persistent browser storage. Provider integration and any secure proxy need separate review.
3. Keep rewriting behind an adapter boundary: local deterministic mode always available; model mode optional and never silently chosen. If model integration is unavailable or declines, the original text remains intact.
4. Protect user-specified spans (quotes, names, references, factual claims and passages to preserve). Generate reviewable proposals with **accept/reject**, not silent edits; preserve the source and support undo. A model's output is untrusted and must not override these restrictions.
5. The detection engine is an evidence lens for *before and after*, not a guarantee of human authorship; scoring must be visibly separated from editorial quality.

## Provenance Lab (separate, preserved)

Retain the existing `src/watermark.ts`, stylometric attribution and illustrative shadow-key demonstration. Move their experience conceptually into a separate **Provenance Lab**, not the core writing journey. They are educational experiments, not provider watermark verification, authorship identification or forensic claims. Never label a simulation “verified,” and preserve the unknown/insufficient-evidence outcome.

## Experience and identity

Preserve the existing CodeMirror editor, FA design identity (sun signature, filmic spine, Instrument Serif / InterFA / Cousine), light/dark theme, hand-authored notes, accessible highlights, score explainability and existing page capability until replacements pass regression tests. Avoid feature bloat and unsupported certainty.

## Approved minimum interface (12 December 2026)

One writing surface, two editorial lenses. Retain the existing editor and FA visual identity; no redesign is required for the first prototype.

- Editor: paste, write, select and revise.
- Mode selector: Un-write / Cut through.
- One primary action: Review text.
- Inline suggestions: proposed change, brief editorial rationale, accept or reject.
- Observations: build on existing detection feedback; distinguish observations from authorship claims.
- Document controls: original/revised, undo and copy. Consolidate these where practical rather than adding duplicate controls.

Protected spans, privacy safeguards and validation belong behind the interface wherever possible. Add a visible control only when it improves writer agency or is required for informed consent. Keep the Provenance Lab separate. No intensity sliders, tone menus, alternative-rewrite galleries, provider dashboards, new numerical quality scores, complex version histories or mandatory side-by-side views in the first prototype. Exact component placement is not approved; earlier wireframes were illustrative.

## Release gates

- Capture and version a baseline of the current app before rewriting it.
- Establish automated tests for detection, exclusions, score, local swaps, formatting/text integrity, protected spans, no-change behaviour, two modes, failure and privacy boundaries.
- Build and test every feature on a separate development branch, with small commits and a PR to `main`; no direct deployment before validation.
- Maintain `docs/DEVELOPMENT-LOG.md` and a regression benchmark containing positive and negative cases (~80 cases as the target; start small, expand intentionally).
- Run the actual tests and build; record commands, commit SHA and outcomes, distinguishing executed runs from not-run checks.

## Implementation sequence

1. Scope record + regression harness + honest pre-change baseline.
2. Editor state and protected spans; non-destructive proposals and accept/reject.
3. Local rewrite planner; Un-write mode.
4. Cut through mode, with separate editorial criteria.
5. Optional model adapter, explicit privacy gate and secure credential approach.
6. Provenance Lab separation.
7. Full regression, UX/accessibility validation and release decision.

## Out of scope unless separately approved

Automated evidence of AI authorship; reading private SynthID/provider keys; hidden off-device analysis; a “human” guarantee; indiscriminate paraphrasing; scoring by a fabricated editorial metric; silent replacement of the live v3 app.
