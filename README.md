# Culebra AI Spell Correct

Correct spelling, grammar and punctuation in selected text or Markdown notes.

## Release 4.4.108

Improves account recovery and error reporting while preserving queued corrections. Local build and tests passed. [Published on GitHub](https://github.com/tutivsoft-com/Culebra-Obsidian-AI-Auto-Correct-Spelling/releases/tag/4.4.108) and confirmed in Obsidian Community on 4 December 2026.

## Use

Install or update the plugin through Obsidian Community plugins, enable it, and open its settings. Run **Correct selection or current note** with text selected to limit the edit, or clear the selection to correct the whole note. For multiple notes, use **Correct selected notes** from the file explorer menu. Overlapping folders and files are processed once per Markdown path. Enable **Review before applying** to inspect changes before accepting them.

## Account and billing

Connect your Constance account in plugin settings. If you create an account, confirm the email link and then connect again. Authentication, current offers, free allowance, purchased balance and payment confirmation use the Constance v2 service at https://app.tutivsoft.com.

Current paid names, descriptions, prices, currencies and included units come from the payment provider through Constance. Reopen plugin settings to reload offers before buying. If current pricing cannot be verified, buying is unavailable. Only canonical payment fulfillment grants credits. A completed purchase stays saved until the refreshed balance is saved and acknowledged. Pending requests retain their original identity after a retry or restart. Account and Buy credits use separate theme-aware sections with standard Obsidian controls. Balance summaries stay with Account. Purchase progress and elapsed time appear directly below the offers. Automatic checks begin after three seconds, then every five seconds for up to five minutes. Check payment and Cancel current purchase are the only purchase-status actions. Completion requires canonical fulfillment, a saved refreshed balance and acknowledgement of the original purchase. A browser return or timer does not grant credits.

New purchases use Paddle and USD. Existing historical purchases retain their original provider. No payment credentials are bundled in the plugin.

In 4.4.108, **Check payment** can display “Purchase status checked” even when the service is unavailable. If the purchase is still pending, keep the original purchase and check again after connectivity returns. Wait for confirmation and a refreshed balance before assuming credits were added. Avoid paying again.

## Privacy and recovery

Account requests send authentication and billing information to Constance. Passwords are not saved. Session credentials and recovery state are kept in local plugin settings. Billing requests do not contain note or image contents. Requested AI actions send the selected input directly to the existing AI service. Basic app usage events use the existing analytics service without note contents. The local diagnostic buffer is separate from automatic startup and plugin error reports sent to Datadog. Reports include the plugin version, platform, error details and recent action names. Credentials are redacted; details from a failed operation can include file paths or content.

Uncertain older billing records are retained and are never replayed as new v2 charges. Connect the original account and contact support if an earlier operation needs recovery.

## Earlier release 4.4.104

Improves settings and protects queued corrections when selected notes change. [Release on GitHub](https://github.com/tutivsoft-com/Culebra-Obsidian-AI-Auto-Correct-Spelling/releases/tag/4.4.104).

## Version 4.4.102

Keep queued corrections bound to their original note and selection. Skip unchanged corrections.

Requires Obsidian 1.5.0 or later. [GitHub releases](https://github.com/tutivsoft-com/Culebra-Obsidian-AI-Auto-Correct-Spelling/releases).

## Support

Choose **Open Help** in plugin settings or run **Open documentation**. For sign-in help, expand **Email not received?** in Account and choose **Open account page**. For a billing problem, retain the original purchase or operation identity and use the account portal. Do not share passwords or session tokens.

[Offline checks and screenshots for 4.4.108](docs/testing/offline-20261217/README.md)
