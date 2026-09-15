# AdSense remediation

Ad serving is paused: the global AdSense script is removed. Ownership verification remains through the `google-adsense-account` meta tag and `public/ads.txt`.

## Implemented

- Prerendered original guidance and worked examples in the initial HTML, including when rate APIs are unavailable.
- Automatic, independent bank loading, bounded requests, invalid response handling, and retry.
- Removed invented AIK rates, Addiko's invented buying-rate fallback, and Alta's replacement of source dates with today's date.
- Labeled published middle rates versus calculated averages; removed best-bank claims across incomparable feeds.
- Added source limitations, route metadata, sitemap, robots.txt, and a prerendered 404.
- Paused advertising consent and aligned privacy/terms text with disabled ads.

## Validation

Run `npm run lint`, `npm run build`, then `node scripts/check-site.mjs` (Chrome required; set `CHROME_PATH` on other systems). Browser tests use fixture feeds; they do not certify every live bank parser.

## Before requesting review

1. Confirm the deployed domain serves the new HTML, linked legal pages, and ads.txt. Use Netlify for this app's `/.netlify/functions/*` backend; GitHub Pages alone does not run these functions.
2. Review the content and contact information as publisher. Verify source dates, currency parities and transaction types against bank lists. AIK remains unavailable pending a verified feed.
3. Request review in AdSense after deployment. Google decides eligibility; this change does not guarantee approval.
4. Before reintroducing ads, implement content eligibility and route exclusions so ads cannot appear on loading, error, missing-content or utility screens. Configure applicable Google consent requirements; the analytics preference banner is not an AdSense-certified CMP.

Policy: https://support.google.com/publisherpolicies/answer/11112688
