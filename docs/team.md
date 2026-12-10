# Team, contributions & reviews

## Team

| Member | GitHub |
|---|---|
| Konrad Sikorski | [KonradSikorski5](https://github.com/KonradSikorski5) |
| Safwaan Arif | [safwaanarif](https://github.com/safwaanarif) |

## Contributions

Each row links to the actual work. Anything not done yet is marked **pending**.

| Member | Research | Review | Decisions |
|---|---|---|---|
| Konrad | Picked the business idea (an interior car kit with a scent), checked the three competitor pages on 2026-11-15, wrote the research, and built this site | Opened the review request for Safwaan (see Reviews below) | Chose Position A (commuting students) and the three proposed features on [Research](/research#from-finding-to-decision-to-check). Wrote the [group plan](/plan) and proposed the work split |
| Safwaan | Joined the shared repo (Nov 15). Checked a source against our table, and added a [Chemical Guys scent observation](/research#safwaan-s-added-observation) ([#1](https://github.com/KonradSikorski5/is117-group-business/issues/1)) | Traced one finding to its decision and check, and questioned the scent-strength assumption ([#1](https://github.com/KonradSikorski5/is117-group-business/issues/1)). Reviewed the plan ([#2](https://github.com/KonradSikorski5/is117-group-business/issues/2)) | Agreed to the work split. Asked how the refill is priced, which led to the "separate add-on line" decision ([#2](https://github.com/KonradSikorski5/is117-group-business/issues/2)) |

## Build

| Member | Part (from the [team work plan](/plan#team-work-plan)) | Status |
|---|---|---|
| Konrad | [Version A store page](https://konradsikorski5.github.io/is117-group-business/store/a.html), "What's inside" (S1), and the price summary and total (S2) ([issue #3](https://github.com/KonradSikorski5/is117-group-business/issues/3)) | **Done and live.** Safwaan reviewed and approved it in [PR #4](https://github.com/KonradSikorski5/is117-group-business/pull/4), and it was merged Nov 29. Checks: 4 automated price tests pass; in the browser the total shows $18.00, and $23.00 with the refill; no sideways scrolling on a phone |
| Safwaan | [Version B store page](https://konradsikorski5.github.io/is117-group-business/store/b.html), the scent picker and refill option (S3), and checkout with order history (S4) ([issue #5](https://github.com/KonradSikorski5/is117-group-business/issues/5)) | **Done and live.** Konrad reviewed, tested, and approved it in [PR #9](https://github.com/KonradSikorski5/is117-group-business/pull/9), and merged it Dec 6 |

## Reviews

| Issue | What it's for | Status |
|---|---|---|
| [#1 Review request: group research](https://github.com/KonradSikorski5/is117-group-business/issues/1) | Safwaan opens one source, traces one finding to its decision and check, and questions one assumption | **Reviewed Nov 15.** Decision: added an Unscented option and strength notes, and recorded his observation. Change made and issue closed Nov 16. Safwaan can comment to reopen if his retry finds a problem |
| [#2 Plan review](https://github.com/KonradSikorski5/is117-group-business/issues/2) | Safwaan agrees on or changes the [team work plan](/plan#team-work-plan), checks one story, and questions one thing | **Reviewed Nov 15.** He agreed to the split. Decision on his refill question: a separate add-on line, priced in our shared price code (`pricing.js`). Change made and issue closed Nov 16. Safwaan can comment to reopen if his retry finds a problem |
| [PR #4 Version A review](https://github.com/KonradSikorski5/is117-group-business/pull/4) | Safwaan reviews Konrad's Version A, "What's inside," and price summary | **Approved Nov 29.** He said it matches our agreed split. Merged, and issue #3 closed |
| [PR #9 Version B review](https://github.com/KonradSikorski5/is117-group-business/pull/9) | Konrad reviews Safwaan's Version B, scent picker, and checkout | **Approved Dec 6** after testing it in a browser (errors, $23.00 total, order kept after reload). One fix after merging: the store index still said B was "coming next" |
| [#5 Partner retest](https://github.com/KonradSikorski5/is117-group-business/issues/5) | Professor Williams asked each of us to try the other's flow: Unscented + refill, order, reload | **Both passed Dec 6.** Safwaan on Version A ([comment](https://github.com/KonradSikorski5/is117-group-business/issues/5#issuecomment-7459591427)), Konrad on Version B ([comment](https://github.com/KonradSikorski5/is117-group-business/issues/5#issuecomment-7463219046)) |
| [#6 Outside tester](https://github.com/KonradSikorski5/is117-group-business/issues/6) | Vincent Steiner, a classmate outside our team, tries A and B with no help | **Tested Dec 8.** Both worked ($23.00). He found two problems: choices stayed checked after ordering, and he had to scroll to reach the refill box and email. We fixed both ([ab8df56](https://github.com/KonradSikorski5/is117-group-business/commit/ab8df56)) |

When feedback comes in, we record the decision, the linked change, and how we checked it.

## AI help

We used **Claude** (Anthropic) to find and check sources, organize notes, and build the site. We checked every fact against the original pages.
