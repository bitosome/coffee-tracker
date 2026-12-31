# Changelog

## 0.6.0 — 2026-12-31

- **The balance tile is about 90px lower and reads like the main tile of the other cards:** "Available balance" directly above the amount, "Enough for 16 coffees" under it. The cup is on the right with its price per cup below it. The price still opens the same form.
- **The balance tile no longer glows all the time.** It lights up together with the cup in the header only while a coffee is being recorded and while it is celebrated, and never while Home Assistant is disconnected.
- **A lost connection is a warning with a title,** "Home Assistant is disconnected", as in the NIBE card. A pool that is unavailable for another reason keeps its own text.
- A negative balance has the normal text colour; "Add money to settle the balance" under it has the warning colour.
- **A long balance stays in one piece.** `NOK 12,345.50` broke inside the number. Now it gets smaller until it fits, and in the narrowest case only the currency goes on its own line.
- **Add money, Adjust balance and Price per cup have a Cancel button** beside the action, both the same width, as in Reset ledger. Cancel changes nothing and asks before it drops a changed draft.
- **Activity is a tile like all others.** It was bare text under the balance. Now it is a full-width row with its icon on the left, the number of coffees under the name and an arrow at the end. The history opens inside the same tile.
- Every row in Settings has its icon on the left: a tag for the price, a pencil for the balance and a red bin for Reset ledger. The bin was on the right.
- The history entries line up with the Activity row and their text is larger. A price change shows the tag instead of a cog, and Older activity has its icon on the left.
- The forms stand on a tile with their explanation under it. "The pool changed" is a notice with its button inside.
- Reset ledger shows the balance and the number of coffees as two tiles. The amount, reason and price fields look like the fields of the other cards.
- The cup in the header is as large as the room icons in Space Hub.
- The page for unsaved changes has its two buttons at the bottom, as every other confirmation.
- Ledger, services, confirmations and configuration are unchanged.
- Uses `@bitosome/ha-card-ui` 2.0.0.

## 0.5.1 — 2026-12-30

- Tests: pin `habluetooth` to the version Home Assistant 2026.10 uses. The 0.5.0 tag has no release, because its checks stopped on a newer one.

## 0.5.0 — 2026-12-30 (not released)

- Space Hub look: opaque tiles with 16px corners, 8px gaps and a neutral header icon.
- A negative balance, credits and errors use the readable text tones.
- Uses `@bitosome/ha-card-ui` 1.14.0.

## 0.4.0 — 2026-11-03

- Bundle shared UI 1.4.0. Card, reset and dialog notices use the shared tones with severity icons: unavailable and disconnected states are neutral rather than warning-tinted, and Retry/Dismiss match the dialog actions.
- Show the shared busy indicator with `aria-busy` on Coffee purchased, Save, Reset ledger, Undo action and Older activity while Home Assistant confirms; pending labels stay readable.
- Give the reset and Undo confirmations equal-width footer buttons with Cancel/Keep it focused first; an uncertain reset still offers only Retry. Contribution, balance and price forms submit from the dialog footer.
- A failed activity load shows an error with Try again instead of the empty-pool message. Success messages clear after a few seconds; the balance and activity keep the result.
- Format money and activity times from the Home Assistant profile (number format, 12/24-hour clock and time zone).
- Use shared surfaces, status colours, quiet actions and the price chip; raise metadata to 11px and the balance floor to 38px, and size icons by context. Ledger, services and configuration are unchanged.

## 0.3.3 — 2026-10-26

- Bound activation glows to the outer dashboard card so they cannot wash over neighboring cards. Keep internal tile gaps, focus rings and native top-layer dialogs visible.

## 0.3.2 — 2026-10-26

- Keep error and status notices above the hero activation glow using shared UI 1.0.1; preserve ledger and control behavior.

## 0.3.1 — 2026-10-26

- Identify Settings, contribution, balance, price and Undo controls as modal launchers rather than inline expanded sections.
- Keep Activity as a true collapsed disclosure and retain the shared settings cog, guarded form drafts and serialized ledger writes.

## 0.3.0 — 2026-10-25

- Bundle `@bitosome/ha-card-ui` for canonical Space Hub design, glows and reusable modal/action/feedback components.
- Move contributions, balance and price editing, Settings, ledger reset and Undo into one shared modal flow. Back returns to the parent; X closes the whole flow.
- Guard changed form values on Back, X, Escape and backdrop with Keep editing / Discard changes, preserving focus and drafts during telemetry updates.
- Keep pending ledger writes and idempotent retries independent of modal dismissal. Late acknowledgements cannot close a newer flow or alter another pool configuration.
- Keep Activity collapsed on the dashboard and retain shared persisted integer-cent accounting and revision validation.

## 0.2.1 — 2026-10-25

- Adopt the shared Space Hub header, icon buttons and native dialog shell with safe-area geometry and focus restoration.
- Replace hand-drawn utility icons with Home Assistant MDI icons; use the family settings icon and retain the cup illustration.
- Add the consistent X to ledger reset, including uncertain outcomes; keep Cancel for an unsubmitted confirmation.
- Allow a pending reset to be dismissed without cancelling or repeating it. Pending feedback remains on the card, and uncertain retry reuses the original request ID.
- Keep integer-cent accounting, revision checks, cross-user history and backend persistence unchanged.
- Validate 42 frontend and 68 integration/ledger tests, plus narrow/short viewport and light-theme fixtures.
