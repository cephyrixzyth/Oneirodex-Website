# Oneirodex website review and local implementation

The website now gives members a direct demo and captioned tour. Hosts can open the v1.2.3 Docker Compose guide from the first screen, or use the household planner to select Docker, a native installation or the sample library. A separate comparison covers the published host and maintenance changes between v1.2.0 and v1.2.3.

[Open the local site](http://127.0.0.1:8741/) · [Open the planner](http://127.0.0.1:8741/plan/) · [Browse the source](site/)

## Behavior and evidence

| Area | Observed result |
| --- | --- |
| November handoff | The original checkout failed O01, O02, O03, O04 and O06. O05 passed. After the repairs all six passed. A subsequent run hit the kit’s five-second click timeout on O04 while the machine was busy. Rerunning the same six assertions with a 20-second action timeout passed. [Baseline](verification/baseline.json) · [Repaired homepage](verification/handoff-homepage.json) |
| Walkthroughs | All 20 clips use an immutable project revision, same-origin English captions and posters, a transcript and a matching written guide. Every menu duration was measured with ffprobe and rounded to the nearest second. Settings and integrations measured 62.64 seconds and now displays 1:03. [Release inventory](verification/media-release.json) |
| Real playback | Safari 27.2 and Chromium 157 each played all 20 pinned public movies with timed English subtitles. The tests observed the first cue and a different subtitle after seeking, then turned captions off. [Safari](verification/webkit-all-movies.json) · [Chromium](verification/chromium-all-movies.json) |
| Household planner | Nine start/goal routes restored on reload, exported their checklists and fit on single Letter and A4 sheets. The default path also worked with JavaScript disabled. [Planner checks](verification/handoff-planner.json) |
| Additional paths | The persistent three-clip tour queue supports reordering, removal and shared links. The device map covered 24 host, browsing and play combinations. The release comparison covered six forward pairs plus same/reversed selections. All ten homepage themes and five viewport widths were exercised. [Browser checks](verification/journeys.json) |
| Public demo | The hosting provider returned 503 to a programmatic mobile visit. Ordinary Chrome displayed its wake page and then opened an empty Discover view. One reload restored navigation. The catalog showed five sample titles. CASCADE7 was identified as a Game Boy Advance title with a browser-play action and its companion offline. The site now explains this recovery and links directly to the 65-second tour. [Demo observations](verification/demo.json) |

## Source decisions

The marketing checkout started at `d72a021a5a47f561b28a9f9640579da7d661a672`, matching the November 17 review. The planner prototype used v1.2.0. The website now uses public product tag v1.2.3, which resolves to `28a7d715729affbc905f97d17c355edd302ffaa0`. The referenced planner guides and walkthrough media are unchanged between these product tags. New release-comparison facts link to the changelog at the v1.2.3 commit. The illustration master remains in the supplied handoff. The site serves its two responsive WebP variants. [Website revision](https://github.com/cephyrixzyth/Oneirodex-Website/tree/d72a021a5a47f561b28a9f9640579da7d661a672) · [Product revision](https://github.com/cephyrixzyth/Oneirodex/tree/28a7d715729affbc905f97d17c355edd302ffaa0)

## Peer findings applied

| Source | Observed pattern | Oneirodex application |
| --- | --- | --- |
| [GameVault](https://gamevau.lt/) | Walks from running the server to adding games to playing from a client. | The planner ends each route with a specific outcome a visitor can observe. |
| [Gameyfin](https://gameyfin.org/installation/) | Names Docker, Unraid and manual installation paths. | The homepage opens a named Compose guide and the planner also offers a native route. |
| [Moonlight](https://moonlight-stream.org/) | Separates host downloads and client downloads. | The household map distinguishes server, browser and companion responsibilities. |
| [webRcade](https://docs.webrcade.com/) | Directs readers to device guidance, gamepad support and application-specific mappings. | Browser-play routes point to prerequisites and the selected title’s actual action. |
| [Playnite](https://playnite.link/) | Describes imported game entries, including uninstalled games, alongside fullscreen controller support. | The homepage and planner explain how a catalog record differs from a launch-ready title. |

## Remaining acceptance

A first-time household host still needs to complete a first scan from these instructions using a library they are allowed to scan. The observed public demo surfaced the sample title’s play action. Actual game launch, mobile Safari on physical hardware and production deployment were outside this local verification. Source edits are uncommitted. To restart the preview, run `python3 -m http.server 8741 --bind 127.0.0.1` inside the site folder.

## Current reconciliation (November 24, 2026)

The site implementation described above has since been committed and deployed. The source is on the website repository's `main` branch at `4ddad4da4a7fc179c0443d855baa5d4373eade2e`; the public homepage and planner both returned HTTP 200 during the reconciliation. The phrase “Source edits are uncommitted” in the original handoff is historical and no longer describes the current repository.

The original browser suite was rerun against that commit on Windows with Chromium 151 and Playwright 1.62.1. O01–O06 passed. The feature prototype suite also passed all nine route cases at four viewport sizes, with print and script-free checks, no page errors and no external requests. Current outputs are linked in [the rerun evidence](verification/rerun/).

Fresh `ffprobe` duration validation remains outstanding because `ffprobe` is not installed in the current environment. The first-time household scan, real game launch, physical-device Safari check and first-time visitor session also remain acceptance gates. See the dated [reconciliation and status ledger](README.md) and the preserved [original handoff](handoff/START-HERE.md).
