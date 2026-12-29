# Forsyth Farms — GBI automation test package

This is a TEST-ONLY implementation. It cannot process live orders. It does not enable public GitHub Pages ordering. No customer email is actually sent; both owner and customer notifications in test mode go to the signed-in script owner only.

## Files
- `OrderAutomation.gs`: Gmail polling, strict machine record validation against the 28 active menu SKUs, tracker import, private review link, acknowledgment and status-triggered confirmation, completion date, delivery/fee and confirmed tax checks, duplicate/uncertain-send controls, workshop notifications.
- `OrderNotification.gs`: customizable branded Gmail HTML/plain-text renderer for owner, acknowledgment and confirmation.
- `test-fixtures.js`: Node test assertions. Run by concatenating both .gs files first, e.g. `cat OrderAutomation.gs OrderNotification.gs test-fixtures.js | node`.
- `assets/js/menu.js` in the test branch: local-only Formspree submission; passes a machine record for reconciliation. The original Formspree email has a machine field meant for archival, NOT client presentation.

## Configure GBI test
1. Open the private GBI TEST copy of the existing tracker (not the original). Existing Orders, Order Items, Workshop Requests and Item Totals formulas and accepted status vocabulary are preserved. Orders Y:AG, Workshop Requests T:Z capture audit/notification information.
2. In Extensions → Apps Script, create a script bound to the **GBI TEST** tracker. Paste both .gs files into separate script files. Never put credentials or private IDs in GitHub.
3. In Apps Script Project Settings → Script Properties, set FF_TEST_TRACKER_ID to the confirmed private test spreadsheet ID and FF_TEST_RECIPIENT to the signed-in script owner's email address. Optionally set FF_LOGO_FILE_ID to an accessible PNG file for the final approved logo; otherwise the current website logo is fetched. The test code requires the signed-in script owner as the recipient, and the spreadsheet name must contain GBI TEST.
4. Run setupGbiTest once, review and authorize requested scopes. Start timestamp excludes old Formspree messages. Run runGbiTestIntake manually after a NEW local test order and workshop submission. Check both emails and tracker data. If a send is uncertain, do not clear Sending status until Gmail Sent is reconciled. Inbox labels FF-Test/Review and FF-Test/Processed distinguish outcomes. Only successfully processed source messages are archived.
5. For confirmation, enter explicitly verified test item tax rates in Order Items J, and if delivery, fee and tax rate on Orders Q:R. Enter confirmed date/time L:M and payment instructions AE, then choose Confirmed. The installable edit trigger must be set up first. Use test-only values. Test confirmation goes to the script owner. Change Complete after fulfillment; completion date is stamped, and existing Item Totals formulas count completed orders. Workshop: enter confirmed date/time, agreed rate and confirm.
6. To test unattended polling, run installGbiTestTriggers only after the manual intake test passes. It creates a five-minute trigger and installable tracker edit trigger; use stopGbiTestTriggers to disable. No duplicate automatic retry on uncertain email send or partially imported order.
7. Verify multi-item orders and distinct flavors/package sizes, pickup, delivery, explicit zero tax, invalid data, duplicate source, cancellation, confirm/complete, workshop, and email mobile layout. Test records remain private and must not be used in production reports.

## Launch gate
Hannah must approve her email address/branding, receive ownership or her own copy of the tracker, confirm sales tax treatment, delivery fees, availability/pickup rules and payment arrangements. Sign in and authorize her business-owned Apps Script and review scopes. A production version needs explicit live-mode config, safe recipient routing, review of trusted source/authentication, server-side price validation and updated pricing version mapping, acceptance and privacy disclosures, and monitored paid hosting. Set final tax/fee details; do not treat sample tax as actual. Update catalog only after approved pricing changes. If a message fails import or a send is uncertain, manually reconcile instead of retrying blindly. Formspree and Gmail limits apply; no payment integration.

Do not enable public live ordering or send actual customer confirmations from this test package.
