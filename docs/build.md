# Build A/B

Exit Fresh is a **fictional class demo**. No real product, payment, or customer data. Group: **Konrad Sikorski** ([KonradSikorski5](https://github.com/KonradSikorski5)) and **Safwaan Arif** ([safwaanarif](https://github.com/safwaanarif)).

## Both versions

| Version | Live | Status |
| --- | --- | --- |
| A, kit first (clean grid) | [store/a.html](https://konradsikorski5.github.io/is117-group-business/store/a.html) | **Live.** Built by Konrad, reviewed and approved by Safwaan ([PR #4](https://github.com/KonradSikorski5/is117-group-business/pull/4)) |
| B, checklist first (bold look) | Not live yet | **In progress.** Safwaan's part ([issue #5](https://github.com/KonradSikorski5/is117-group-business/issues/5)) |

Both versions share the same code for the kit list and prices (`docs/public/store/pricing.js` and `store.js`), so A and B always show the same items and totals.

## Who built what, and who checked it

| Person | GitHub | Built | Checked for the other person |
| --- | --- | --- | --- |
| Konrad Sikorski | [KonradSikorski5](https://github.com/KonradSikorski5) | Version A page, "What's inside" list (S1), price summary and total (S2), shared price code and its tests | Will review Safwaan's Version B, scent picker, and checkout when his PR is ready, and run the retest from our [plan](/plan#partner-flow-retest-from-instructor-feedback-dec-1) |
| Safwaan Arif | [safwaanarif](https://github.com/safwaanarif) | In progress: Version B page, scent picker with Unscented and refill (S3), demo checkout and order history (S4) | Reviewed and approved Konrad's Version A in [PR #4](https://github.com/KonradSikorski5/is117-group-business/pull/4) (Nov 29) |

## Setup

```bash
npm ci
npm test            # price tests
npm run docs:build  # builds the site, including the store pages
```

The site is published to GitHub Pages by GitHub Actions. It runs `npm test` before every build.

## Checks run so far (Version A)

| Check from our plan | Result |
| --- | --- |
| S1: all 4 kit items listed | Pass. Automated test, and seen on the live page |
| S2: total with and without a refill | Pass. Automated test: $18.00, and $23.00 with the refill. Same numbers on the live page (Dec 2) |
| Phone layout (375px wide) | Pass. No sideways scrolling on the live page (Nov 29) |
| Keyboard focus and accessibility | Pass. Every link shows a focus outline, and an axe scan found 0 problems (Nov 24) |
| Every link opens | Pass (checked with a script on Dec 3) |
| Order saved and found again after reload | **Not yet.** It needs the checkout (S4), which is Safwaan's part |

## Outside tester (no coaching)

**Task** ([issue #6](https://github.com/KonradSikorski5/is117-group-business/issues/6)): pick Unscented, add a refill, check out with a fake email, reload, and find the same order. Try A, then B.

| Version | Result |
| --- | --- |
| A | **Waiting.** The test needs checkout, which isn't built yet |
| B | **Waiting.** Version B isn't built yet |

## Version we'd launch

**Not chosen yet.** We'll choose after the outside tester tries both versions, and write the reason here.

## AI help

We used Claude to help write the code and these pages. Konrad chose the layout and checked the results in a real browser.
