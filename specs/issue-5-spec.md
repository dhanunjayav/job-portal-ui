# Technical Specification — Issue #5

## 1. Issue Overview

| Field | Value |
| --- | --- |
| Title | Inside the footer when user hovers on "Contact Us" not text being displayed |
| Description | Hovering the footer "Contact Us" link shows no help text. The link goes to the Contact page, where users message the admin about problems. Hover help text is requested. The issue asks that CLAUDE.md be followed. |
| Labels | None (milestone: none, state: CLOSED) |
| Priority | Low (cosmetic/UX; no functional breakage) |

## 2. Problem Analysis

Verified against the repo:

- `src/components/Footer.jsx` bottom row has four links: Privacy Policy, Terms of Service, Cookie Policy, Contact Us.
- Commit `5d0ee48` (#3) wrapped the three policy buttons in the shared `Tooltip` (`src/components/Tooltip.jsx`). The "Contact Us" `<Link to="/contact">` was left unwrapped, so hovering it showed nothing. This is the root cause.
- The issue thread shows the `@claude` workflow ran and pushed branch `claude/issue-5-20261216-1344`. Commit `44284fb` (#6, "fix: add hover tooltip to footer contact us link") is on the current history.
- Current code (`Footer.jsx:178-189`) already wraps "Contact Us" in `<Tooltip align="end" text="Having a problem? Send a message to our admin team and we'll help you out.">`. It uses the same `group relative ... focus-visible:text-white` classes and highlight overlay as the sibling links.

**Conclusion: the issue is already implemented.** This spec records the fix and the remaining verification gaps. It does not propose new work.

## 3. Proposed Solution

No further code change is required. The minimal design is the one already in place:

- Reuse `Tooltip` (CSS-only, `group-hover` and `group-focus-within`, `role="tooltip"`, `aria-describedby` via `cloneElement`).
- Use `align="end"` so the 56-unit-wide bubble stays inside the viewport on the right of the row, as with Cookie Policy.
- Trade-off: the tooltip is CSS-only, so there is no touch-hover. Tap triggers `group-focus-within` only if the link takes focus, and the tap also navigates. This matches the existing sibling tooltips, so it is accepted.

## 4. Step-by-Step Implementation

1. Confirm the fix is present — check `Footer.jsx:178-189` on the branch being shipped.
2. Run `npm run lint` — the bot run could not (deps not installed); this is the one unverified step from the issue thread.
3. Manual browser check (section 5).
4. Ship via the existing PR flow (Conventional Commit title, e.g. `fix: add hover tooltip to footer contact us link`, base `main`).

## 5. Verification Strategy

### Unit Tests

- The repo has no test runner (`package.json` has only `dev`, `build`, `lint`, `preview`). Adding one is out of scope for this patch.

### Integration Tests

- None applicable (see above).

### Manual Checks

- Hover "Contact Us" on desktop → tooltip with the admin-help text appears above the link, right-aligned, no clipping.
- Tab to "Contact Us" with the keyboard → same tooltip appears, and the text turns white.
- Click "Contact Us" → navigates to `/contact`.
- Narrow viewport (~375px) → tooltip does not overflow the screen edge; the row wraps cleanly.
- Privacy, Terms and Cookie tooltips still behave as before.

## 6. Files to Modify

| File Path | Nature of Change |
| --- | --- |
| `src/components/Footer.jsx` | None further — already wrapped in `Tooltip` (lines 178-189) |

## 7. New Files to Create

| File Path | Purpose |
| --- | --- |
| None | — |

## 8. Existing Utilities to Leverage

| Utility | Benefit |
| --- | --- |
| `src/components/Tooltip.jsx` | Existing accessible hover/focus tooltip with `align` prop; no new pattern needed |
| Tailwind `group-hover` / `group-focus-within` | Keeps the styling Tailwind-only, per `coding-standards.md` (no inline styles, no `dark:`) |

## 9. Acceptance Criteria

- Hovering or focusing "Contact Us" shows help text explaining it reaches the admin team. ✔ (implemented)
- Link still navigates to `/contact`. ✔
- `npm run lint` passes. ☐ (not yet run)
- Manual browser check done. ☐
- No regressions to the other footer tooltips. ☐ (verify manually)

## 10. Out of Scope

- Adding a test framework (Vitest/RTL) to the project.
- Touch-device tooltip behaviour (tap-to-show).
- Making `Tooltip` a named export (a standards preference, but a cross-file refactor).
- Wiring up Privacy/Terms/Cookie buttons to real pages.
