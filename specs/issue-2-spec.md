# Technical Specification — Issue #2

## 1. Issue Overview

| Field | Value |
| --- | --- |
| Title | Inside the footer when hover onto the "Cookie Policy" nothing being displayed |
| Description | Hovering "Cookie Policy" in the footer shows nothing. It should show text about the cookie policy. |
| Labels | None (assignee: dhanunjayav, milestone: none, state: CLOSED) |
| Priority | Low (UX polish) |

## 2. Problem Analysis

- `src/components/Footer.jsx` bottom row has Privacy Policy, Terms of Service, Cookie Policy and Contact Us. Originally these were plain buttons/links with no hover help text.
- Commit `5d0ee48` (#3, "add styled tooltips to footer policy links") wrapped Cookie Policy (and Privacy and Terms) in the shared `Tooltip` (`src/components/Tooltip.jsx`).
- Current code (`Footer.jsx:166-177`): `<Tooltip align="end" text="We use browser storage to keep you signed in and remember your light or dark theme.">` around a `<button type="button">`. The text matches what the app does: auth and theme state live in localStorage, per `.claude/rules/architecture.md`.
- No dedicated Cookie Policy page or route exists, so the button itself does nothing on click.

**Conclusion: the issue is already implemented.** Nothing in the repo contradicts it.

## 3. Proposed Solution

No change needed. The existing design is minimal: reuse `Tooltip` (CSS-only, `group-hover` and `group-focus-within`, `role="tooltip"`, `aria-describedby`), with `align="end"` so the bubble does not overflow the viewport.

## 4. Step-by-Step Implementation

1. Confirm the tooltip is present at `Footer.jsx:166-177`.
2. Run `npm run lint`.
3. Do the manual checks in section 5.
4. Close out (the issue is already closed).

## 5. Verification Strategy

### Unit Tests
- No test runner in `package.json` (only `dev`, `build`, `lint`, `preview`); out of scope.

### Integration Tests
- None applicable.

### Manual Checks
- Hover "Cookie Policy" → tooltip appears above, right-aligned, with the browser-storage text.
- Tab to it → same tooltip, text turns white.
- ~375px viewport → no horizontal overflow or clipping.
- Other three footer tooltips unaffected.

## 6. Files to Modify

| File Path | Nature of Change |
| --- | --- |
| `src/components/Footer.jsx` | None further — already done (lines 166-177) |

## 7. New Files to Create

| File Path | Purpose |
| --- | --- |
| None | — |

## 8. Existing Utilities to Leverage

| Utility | Benefit |
| --- | --- |
| `src/components/Tooltip.jsx` | Existing accessible tooltip with `align` prop |
| Tailwind `group-hover` / `group-focus-within` | Tailwind-only styling per `coding-standards.md` |

## 9. Acceptance Criteria

- Hover/focus on "Cookie Policy" shows relevant cookie text. ✔ (implemented)
- `npm run lint` passes. ☐ (not run)
- Manual browser check done. ☐
- No regressions to other footer tooltips. ☐

## 10. Out of Scope

- A real Cookie Policy page or route.
- Test framework setup.
- Touch-device tap-to-show behaviour.
- Making `Tooltip` a named export.
