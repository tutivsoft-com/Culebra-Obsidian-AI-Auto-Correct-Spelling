# Offline checks for Culebra AI Spell Correct 4.4.108

17 December 2026. The [plugin](../../../README.md) ran from the checked-in JavaScript bundle. Run `node --test tests/bundle.test.cjs` at the repository root to repeat the [offline feature checks](../../../tests/bundle.test.cjs). Eight passed. One expected failure remains visible as a TODO.

## Payment status during an outage

With an example offer, return HTTP 503 for checkout creation and press **Check payment**. Both layouts show “Purchase status checked” even though no checkout ID or payment status was returned. The original journal survives. Cancellation remains unconfirmed. This test involved no real order or provider.

In [billing-checkout.ts](../../../billing-checkout.ts), the manual check treats a normal return from `recoverAccountCheckout` as success, including early returns for unsuccessful responses. A temporary in-memory experiment returned an explicit failure for invalid creation and status responses and routed that result through the manual check's existing error handler. The nine checks passed in that experiment. The published bundle remains unchanged. A future source fix should also test successful recovery, a changed account, and confirmed cancellation before removing the TODO.

## UI evidence

Headless Chromium ran the plugin and its stylesheet with simulated Obsidian controls, editor, vault and clipboard. Desktop was 920 × 760 and mobile was 390 × 844. Each capture shows a viewport. Host styling is approximate. All data and prices are examples. Network requests were intercepted. Native Windows, Android and iOS Obsidian behavior and live services remain unverified.

| State | Desktop | Mobile |
| --- | --- | --- |
| Account setup | [Desktop](desktop-01-setup.jpg) | [Mobile](mobile-01-setup.jpg) |
| Recovery and allowance details | [Desktop](desktop-02-guidance.jpg) | [Mobile](mobile-02-guidance.jpg) |
| Email validation | [Desktop](desktop-03-validation.jpg) | [Mobile](mobile-03-validation.jpg) |
| Advanced controls and version | [Desktop](desktop-04-advanced.jpg) | [Mobile](mobile-04-advanced.jpg) |
| Help and commands | [Desktop](desktop-05-help.jpg) | [Mobile](mobile-05-help.jpg) |
| Empty queue | [Desktop](desktop-06-empty.jpg) | [Mobile](mobile-06-empty.jpg) |
| Review navigation | [Desktop](desktop-07-review.jpg) | [Mobile](mobile-07-review.jpg) |
| Active and waiting requests | [Desktop](desktop-08-waiting.jpg) | [Mobile](mobile-08-waiting.jpg) |
| Failed batch and retry | [Desktop](desktop-09-results.jpg) | [Mobile](mobile-09-results.jpg) |
| Pending payment after HTTP 503 | [Desktop](desktop-10-pending.jpg) | [Mobile](mobile-10-pending.jpg) |

The checks covered both settings modes, toggles, recovery actions, refresh, sign-out, Help sections, account navigation and diagnostic copy. The signed-out correction stopped before AI processing. With simulated correction and charge responses, review cancellation preserved the text, applying a selection avoided duplicate punctuation and an intervening edit survived review. Whole-note replacement also ran.

The queue finished the active job after clearing the waiting job. Editor, single-file, folder and multi-file menu callbacks ran against synthetic notes. The batch tests exercised retry, opening results from the queue and stopping remaining work. The offer controls accepted a valid USD fixture and disabled an incomplete price. Live email, account verification, AI, billing, telemetry, timed recovery and host restart were outside the offline checks.
