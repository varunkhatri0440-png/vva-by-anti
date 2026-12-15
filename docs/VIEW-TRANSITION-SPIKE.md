# Phase 3 Spike Verdict: React `<ViewTransition>` vs GSAP `Flip` (`T3`)

- **Target**: `T3` Shared Frame morph (`[data-flip-card]` 4:5 card -> `[data-flip-hero]` 16:9 detail hero).
- **Tested on**: Branch `spike/react-view-transition` with React `19.3.1`, Next.js `16.5.1`, and `next-transition-router@0.2.11`.

## Evaluation Against Section 5 Criteria

1. **Coexistence with `next-transition-router` `leave` delay — FAIL**:
   `TransitionRouter` withholds Next.js navigation until GSAP's `leave` timeline completes (`~450 ms`–`900 ms` after click), outside the synchronous React click transition frame. Bypassing `TransitionRouter` loses `lenis.stop()`, `html[data-transitioning]` click locking, and the `pageReady` gate.
2. **Zero double animation — FAIL**:
   Running `<ViewTransition>` inside `TransitionRouter` causes browser view-transition pseudo-elements (`::view-transition-group`) to run concurrently with `TransitionProvider`'s `leave` / `enter` GSAP animations unless `TransitionRouter` is bypassed for `T3`.
3. **Cross-browser / Safari behavior & Back/Forward — FAIL**:
   React `<ViewTransition>` does not animate history Back/Forward navigations (`T6`), and WebKit/Safari cross-fade behaviour during `4:5 -> 16:9` aspect changes is less consistent than GSAP `Flip.fit` on a single `object-fit: cover` clone.

## Decision

Keep **GSAP `Flip.fit`** inside `src/motion/transitions/sharedFrame.ts` (`T3`) and do **not** adopt `<ViewTransition>` alongside `next-transition-router`.
