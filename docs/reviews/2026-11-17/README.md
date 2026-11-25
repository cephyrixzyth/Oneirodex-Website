# Oneirodex website review and implementation status

Historical review date: November 18–19, 2026 (Central time). Reconciled against website commit `4ddad4da4a7fc179c0443d855baa5d4373eade2e` on November 24, 2026 (Central time).

The review source and its evidence are preserved in this folder. `REVIEW.md` is the original site-specific review with an appended current status. `verification/` contains the original JSON and screenshots plus current rerun results. `handoff/` preserves the feature brief, artwork guidance, prototype, test fixture and original regression scripts. `oneirodex-peers.html` is the offline peer research register.

## Reconciliation

| Planned item | Current state | Evidence or remaining gate |
| --- | --- | --- |
| Repair caption tracks, keyboard focus, gallery tabs, mobile navigation, and failed-manifest fallback | Implemented and verified | Current `verification/rerun/handoff-checks-current.json`: O01–O06 pass. |
| Pin media to product v1.2.3; local captions and posters; accurate durations | Implemented in the site | Original `verification/media-release.json` records the release measurements. A fresh complete `scripts/check_media.py` run was not possible here because `ffprobe` is unavailable. |
| Household setup planner, nine routes, print/download, URL restore and no-JS fallback | Implemented and browser-verified | Current `verification/rerun/planner-checks-current.json`: nine cases, four viewports, no page errors or external requests. |
| Persistent tour queue and shared clip links | Implemented and verified in the original journey run | `verification/journeys.json`. |
| Release comparison and device map | Implemented and verified in the original journey run | Six supported release pairs, reverse/same behavior, and 24 device combinations in `verification/journeys.json`. |
| Responsive artwork and updated gallery/media assets | Implemented | The two production WebP variants and handoff source artwork are retained. The original full-size master is in `handoff/features/art/`. |
| GitHub publication and live Pages deployment | Complete | `main` is at `4ddad4d`; `oneirodex.com/` and `/plan/` returned HTTP 200 and served the planner link and pinned product revision. |

## Remaining acceptance

These require evidence that is not available from the local browser fixture or the deployed static site:

- A first-time host must follow the setup guide and complete a scan with a small library they are authorized to use.
- A real household title launch remains unverified; the reviewed public demo exposed a play action, but the title was not launched.
- Mobile Safari on physical hardware and a short first-time visitor usability session remain unverified.
- Demo cold-start and warm-start behavior should be rechecked when the hosting service is available; the archived review observed a wake screen, a blank first Discover view and recovery after reload.
- Re-run the complete media validator after installing `ffprobe`.

The current deployed page is a static marketing site. Its successful HTTP response and page contents establish deployment, not completion of a product installation, a playable title, or these human acceptance checks.

## Working material reviewed

The Oneirodex check/build scripts in this folder were preserved from the Working material directory for traceability. Some edit site files and some research utilities fetch remote pages and write outputs. They were not run during the audit; use the published source and the browser rerun outputs as current evidence.
