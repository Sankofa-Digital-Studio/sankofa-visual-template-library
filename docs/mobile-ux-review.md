# Mobile UX recovery review — 5 December 2026

Base: main `128d90cf591f62ff0b27063299774be13423ae41`. Review branch: `review/mobile-ux-recovery`.

## Scope and decisions

| Step | Implementation | Devil's-advocate check |
| --- | --- | --- |
| 1 | Observe queued, sending, sent and needs-attention outbox transitions; automatically drain new work after start; resume interrupted sends with their original IDs. | Work added during a send requests another pass. Unsent IDs with different JSON payloads are rejected. Server acknowledgement and deduplication remain adapter obligations. |
| 2 | Select parent navigation by stable ID; wrap long labels; measure the bottom bar and reserve its actual height. | Existing activeHref consumers still work. ResizeObserver has a window-resize fallback. Browser layout evidence is required for enlarged text. |
| 3 | Preserve both catalogue and detail reading positions across Back/Forward; exclude the fixed navigation from scroll anchoring; force immediate scrolling for reduced motion inside the shared scope. | No global anchoring opt-out. Existing content remains visible without experimental animation APIs. |
| 4 | Replace the status-only preview with a persistent synthetic recovery demo. Add browser cases for lost acknowledgement, reopen, offline queueing, reconnect, long labels, anchoring and Forward restoration. | The receiver is explicitly simulated in IndexedDB; its receipt count proves only local demo deduplication. |

## Verification record

- The 20 December integrated candidate at `00b971e` passed CI and mobile browser regression on both dev and preview (runs 50630719954, 50630719958, 50630835347, 50630835344). See GitHub Actions for subsequent candidates.
- The original 5 December local browser blocker is historical. The integrated candidate passed automated Chromium browser checks; physical Android/iOS and Safari/Firefox acceptance remain separate.
- The browser harness uses Chromium touch emulation at 320 × 740 with reduced motion. It is not physical-device or Safari/Firefox evidence.
- The original review was isolated. The current integrated candidate includes the reconciled remote branch histories; use the production alias and release marker to verify promotion.

## Remaining device acceptance

Owner: project tester. Use the candidate preview linked from the pull request, in a normal browser and installed mode where supported. Capture device model, OS, browser version, build SHA and redacted screenshots or recording.

1. **NAV-01:** Open Components, filter to Foundations, search Button and open it. Components remains current. Browser Back restores filters, focus and reading position; Forward restores the detail reading position.
2. **NAV-02:** At the largest supported text setting, open Documentation and reach its final links. No page-level horizontal scrolling; the bottom navigation does not cover focused actions. Repeat in portrait and landscape.
3. **OFF-01:** Online, save Button and Offline Sync Status for offline use. Close and reopen the installed app while offline. Both saved entries, code and local recovery demo remain available; unsaved entries explain their unavailability.
4. **OFF-02:** Open Offline Sync Status, select Simulate lost acknowledgement and queue one sample. Record its ID, queued status and simulated receipt count. Reopen online: the same ID becomes Sent and receipt count does not increase. Queue a second sample offline; reconnect: two distinct IDs, exactly two new receipts across these operations. This tests the synthetic adapter only.
5. **MOT-01:** Enable Reduce Motion, open documentation and move between component tabs. No nonessential motion or animated history restoration. Confirm keyboard focus remains visible and screen-reader status updates are intelligible.

Host adapters still need independent authenticated server read-back, correct account lifecycle handling and conflict-resolution policy before any product can claim durable server synchronization. Stopping an outbox removes listeners; it does not cancel a send already in flight. Remove records for retention only after delivery settles.
