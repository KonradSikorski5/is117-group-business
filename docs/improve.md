# Improve

Group: **Konrad Sikorski** ([KonradSikorski5](https://github.com/KonradSikorski5)) and **Safwaan Arif** ([safwaanarif](https://github.com/safwaanarif)). Exit Fresh is a fictional class demo with demo data only.

## Version we'd launch

**Version A (kit first), Konrad's pick.** It shows what's inside and the full price first, for a student who wants to buy fast. Both versions passed our partner retests and Vincent's outside test. See [Build A/B](/build#version-we-d-launch).

## Outside tester, fix, and retry

| Step | Result |
| --- | --- |
| A student outside our team tries the task without coaching ([issue #6](https://github.com/KonradSikorski5/is117-group-business/issues/6)) | **Done.** Vincent Steiner tried both versions on Dec 8 ([comment](https://github.com/KonradSikorski5/is117-group-business/issues/6#issuecomment-7534089035)). Both checked out at $23.00 (A: EF-64585 and EF-33901, B: EF-87387). We first asked José Enrique, who didn't reply after Dec 6 |
| Where they got stuck | (1) The scent and refill stayed checked after the order went through. (2) He had to scroll to reach the refill box and email. He asked for a more normal store checkout |
| Our change (linked commit) | **Fix both** ([ab8df56](https://github.com/KonradSikorski5/is117-group-business/commit/ab8df56)). Refill, email, and the order button now sit right under the total, like a normal store's order summary. The scents are a short list. After an order, the choices and email clear. Checked on A and B at laptop and phone size: errors show, $23.00 with refill, choices clear, order still there after reload |
| Same tester tries again | Asked Vincent in [issue #6](https://github.com/KonradSikorski5/is117-group-business/issues/6) on Dec 9. Waiting on his retry |

## Partner retest (Professor Williams, Dec 1)

Each partner tried the other's flow: Unscented + refill, order, reload, and check that the same refill line and total come back. **Both passed on Dec 6:** Safwaan on Version A ([comment](https://github.com/KonradSikorski5/is117-group-business/issues/5#issuecomment-7459591427)), Konrad on Version B ([comment](https://github.com/KonradSikorski5/is117-group-business/issues/5#issuecomment-7463219046)). Full results are in the [plan's retest table](/plan#partner-flow-retest-from-instructor-feedback-dec-1). These were browser demos. We didn't build a server test.

## What each teammate built and checked

| Person | Built | Checked for the other person |
| --- | --- | --- |
| Konrad Sikorski | Version A, "What's inside," price summary and total, shared price code and tests ([PR #4](https://github.com/KonradSikorski5/is117-group-business/pull/4)) | Reviewed, tested, and merged Safwaan's [PR #9](https://github.com/KonradSikorski5/is117-group-business/pull/9). Retest on Version B passed |
| Safwaan Arif | Version B, scent picker and refill, checkout and order history ([PR #9](https://github.com/KonradSikorski5/is117-group-business/pull/9)) | Reviewed and approved Konrad's Version A ([PR #4](https://github.com/KonradSikorski5/is117-group-business/pull/4)). Retest on Version A passed |

## Still needs work

- Vincent's retry after our checkout fix ([issue #6](https://github.com/KonradSikorski5/is117-group-business/issues/6))

## AI help and setup

We used Claude to help write the code and these pages. Setup steps are on [Build A/B](/build#setup).
