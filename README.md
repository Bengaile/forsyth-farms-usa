# Forsyth Farms USA
Private draft website, developed by GBI Partners LLC for Hannah and Mary. Domain: forsythfarmsusa.com (not connected by this prototype).
Official website for Forsyth Farms USA, a family-owned farm and artisan kitchen featuring sourdough baked goods, garden preserves, rabbitry, workshops, and customer order requests. Developed and maintained by GBI Partners LLC.

## Preview locally
Clone this repository, open the folder in VS Code, and open index.html with Live Server or serve with `python3 -m http.server 8000` and visit http://localhost:8000. No package installation or build step.

## Starter scope
Three pages: Home, Our Story, Menu & Ordering. Six client-provided visuals (including the original menu) and the client logo; no cart, checkout or automated scheduler. A single preview-only order request form with product/flavor/package dropdowns and automatic minus/plus quantity controls (0–12), editable selections and estimated subtotal, pickup/delivery preference, conditional delivery address, preferred date and time, plus the existing workshop inquiry link. No production data is transmitted or stored by the prototype form. No Charleston Donuts credentials, endpoints, domain configuration or assets.

## Content & price maintenance
`assets/js/menu-data.js` is the prototype product source. The 28 active priced entries were transcribed from Hannah’s December 14, 2026 menu, with sourdough starter removed at her request. The revised menu is also displayed. `assets/data/menu-import.csv` is an initial import snapshot for Google Sheets; it is not live-synced. Approve all prices, names, and availability before going live. Remove outdated menu artwork when the source is updated.

## Launch checklist
- Hannah and Mary approve copy, logo, photos, menu, rabbit milestones, workshop terms and phone/contact routing.
- Confirm Google Form link and ownership.
- Obtain Hannah’s new dedicated Forsyth Farms Gmail address. Create a client-owned Formspree endpoint, route order requests to that verified business inbox and test with an authorized test submission; do not reuse Donut Connection's endpoint or Hannah's personal inbox. Keep preview-only until confirmed.
- Confirm pickup locations, whether delivery is offered, delivery area/fees, available dates and times, lead times, payment arrangements, and required business/food disclosures. Requested fulfillment dates/times are not reservations; delivery fees are excluded from the prototype total and must be confirmed.
- Confirm whether menu prices are tax-inclusive and have Hannah or her tax professional verify the South Carolina tax treatment by product, fulfillment location and consumption type (state and local taxes, including any applicable hospitality tax). The prototype uses a clearly labeled illustrative 6% state-rate calculation on all merchandise; no real tax liability or exemption is determined. `SAMPLE_TAX_RATE` in `assets/js/menu.js` is for preview only. Before launch, replace with validated item-level treatment, applicable rates and tax rounding, or remove the tax calculation only if verified not required; do not treat the illustrative total as a final charge.
- Confirm Google Sheets menu workflow; publish only approved product data.
- Choose hosting, configure domain and HTTPS, remove draft noindex metadata after approval.
- Design and approve QR business card after domain is active.
- No platform, paid service or deployment has been activated.

## Formspree internal testing (separate branch only)
- Test endpoints: Customer Orders `xzegoydr`, Workshop Requests `moewryjl`, temporary recipient GBI.
- Serve this branch on localhost and visit `/menu.html?ff_test=1`. Use synthetic test data only. Public domains always remain preview-only, including if the query parameter is present. Do not publish or merge this branch until final inbox, platform ownership, tax/fulfillment and hosting decisions are approved; production activation requires a deliberate code change.
- First preview an order, then choose Send test order to GBI. Workshop tests use the internal form beneath the existing workshop inquiry link. Check each test in its Formspree dashboard and GBI inbox. A failed or uncertain response must be checked before retrying.
- Customer confirmations and Google Sheets integration are not yet active. Use separate test data for Apps Script; never send a customer's confirmation merely because an order request was received.
