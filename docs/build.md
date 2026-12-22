# Build A/B

Exit Fresh is a **fictional class demo**. No real product, payment, or customer data. Group: **Konrad Sikorski** ([KonradSikorski5](https://github.com/KonradSikorski5)) and **Safwaan Arif** ([safwaanarif](https://github.com/safwaanarif)).

## Both versions

| Version | Live | Status |
| --- | --- | --- |
| A, kit first (clean grid) | [store/a.html](https://konradsikorski5.github.io/is117-group-business/store/a.html) | **Live.** Built by Konrad, reviewed and approved by Safwaan ([PR #4](https://github.com/KonradSikorski5/is117-group-business/pull/4)) |
| B, checklist first (bold look) | [store/b.html](https://konradsikorski5.github.io/is117-group-business/store/b.html) | **Live.** Built by Safwaan, reviewed, tested, and merged by Konrad ([PR #9](https://github.com/KonradSikorski5/is117-group-business/pull/9), Dec 6) |

Both versions share the same code (`docs/public/store/pricing.js` and `store.js`): Konrad's kit list and price summary, and Safwaan's scent picker and checkout. So A and B always show the same items, scents, and totals. Only the order and look change.

## Who built what, and who checked it

| Person | GitHub | Built | Checked for the other person |
| --- | --- | --- | --- |
| Konrad Sikorski | [KonradSikorski5](https://github.com/KonradSikorski5) | Version A page, "What's inside" list (S1), price summary and total (S2), shared price code and its tests ([PR #4](https://github.com/KonradSikorski5/is117-group-business/pull/4)) | Reviewed and tested Safwaan's [PR #9](https://github.com/KonradSikorski5/is117-group-business/pull/9) before merging, and ran the retest on Version B: **passed** ([comment](https://github.com/KonradSikorski5/is117-group-business/issues/5#issuecomment-7463219046)) |
| Safwaan Arif | [safwaanarif](https://github.com/safwaanarif) | Version B page, scent picker with 3 scents + Unscented and the refill (S3), demo checkout and order history (S4) ([PR #9](https://github.com/KonradSikorski5/is117-group-business/pull/9)) | Reviewed and approved Konrad's Version A in [PR #4](https://github.com/KonradSikorski5/is117-group-business/pull/4) (Nov 29), and ran the retest on Version A: **passed** ([comment](https://github.com/KonradSikorski5/is117-group-business/issues/5#issuecomment-7459591427)) |

## Setup

```bash
npm ci
npm test            # price tests
npm run docs:build  # builds the site, including the store pages
```

The site is published to GitHub Pages by GitHub Actions. It runs `npm test` before every build.

## Checks we ran

| Check from our plan | Result |
| --- | --- |
| S1: all 4 kit items listed | Pass. Automated test, and seen on the live page |
| S2: total with and without a refill | Pass. Automated test: $18.00, and $23.00 with the refill. Same numbers on the live page (Dec 2) |
| Phone layout (375px wide) | Pass on A and B. No sideways scrolling on the live pages (A on Nov 29, both again Dec 6) |
| Keyboard focus and accessibility | Pass. Every link shows a focus outline (Nov 24). On Dec 6 an axe scan of the live A and B found 1 problem on both: the "No demo orders yet" text was too light a gray. We made it darker ([commit 9b095cf](https://github.com/KonradSikorski5/is117-group-business/commit/9b095cf)) and the scan now finds 0 problems on both (Konrad) |
| Every link opens | Pass on A and B (checked with a script on Dec 3 and again Dec 6) |
| S3: scent required | Pass. Ordering with no scent shows an error and saves nothing (Konrad, Dec 6) |
| S4: bad email saves nothing | Pass. `not-an-email` shows an error and saves nothing (Konrad, Dec 6) |
| S4: order saved and found after reload | Pass on both. B: EF-66088, $23.00. A at phone width: EF-85213, $23.00. Same order, refill line, and total after reload (Konrad, Dec 6) |
| Partner retest (Unscented + refill, reload) | Pass both ways. See the [retest table](/plan#partner-flow-retest-from-instructor-feedback-dec-1) |

## Outside tester (no coaching)

**Task** ([issue #6](https://github.com/KonradSikorski5/is117-group-business/issues/6)): pick Unscented, add a refill, check out with a fake email, reload, and find the same order. Try A, then B.

| Version | Result |
| --- | --- |
| A | **Passed** (Vincent Steiner, Dec 8, [comment](https://github.com/KonradSikorski5/is117-group-business/issues/6#issuecomment-7534089035)). Orders EF-64585 and EF-33901, both $23.00, and he saw them at the bottom of the page. He noticed the choices stayed checked after ordering |
| B | **Passed** (Vincent Steiner, Dec 8). Order EF-87387, same result. He liked B's look better (the blue checklist at the top), and said checkout on both should be tighter: he had to scroll to reach the refill box and email |

## Version we'd launch

**Version A (kit first), Konrad's pick.** Our customer is a commuting student who wants to buy fast, and A shows what's inside, the price, and the scent picker before anything else. Both versions passed the same task in our partner retests. Vincent, our outside tester, liked B's look better, but both versions worked the same for him, so we're keeping A because it gets a commuter to the price fastest.

## Store polish (Dec 10)

We made A and B look and work more like a real store. Prices, scents, and checkout rules did not change.

| Change | Why | How it's honest |
|---|---|---|
| Real photos in the hero: A shows dashboard detailing, B shows a car air vent | A drawing of a box didn't show what the kit is for | Stock photos from Unsplash (free license), credited under each: [Luay Barani](https://unsplash.com/photos/pdMgepnEapo) and [Jamaal Cooks](https://unsplash.com/photos/AglKLBcum30). Each caption says "Not our kit" |
| Black bar at the top: "$0.00 shipping on every order" | Real stores show shipping up front, and our promise is no surprise costs | Says it's a demo and nothing is charged or shipped |
| Side drawer after an order, with the scent, refill, order number, and total | Real stores confirm the order in a panel from the right | Same order data the page already saves. Says nothing was charged |

Checks (Konrad, Dec 10): `npm test` 4 of 4 pass. On A and B at laptop and phone width: Unscented + refill shows $23.00, the drawer shows the same order number and total, the order is still there after reload, there's no sideways scrolling, and the axe scan finds 0 problems with the drawer closed and open.

Dec 22: Konrad moved checkout into a cart drawer and added a demo Apple Pay button. Same prices, same saved orders.

## AI help

We used Claude to help write the code and these pages. Konrad chose the layout and checked the results in a real browser.
