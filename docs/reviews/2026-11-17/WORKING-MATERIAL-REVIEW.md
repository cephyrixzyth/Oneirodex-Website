# Working material file review

Reviewed: November 24, 2026 (Central time)

## Scope and accounting

The source folder `C:\Apps\Website reviews 2026-11-17\Working material` contained 2,319 files totaling 28,495,422 bytes at review time. The detailed [SHA-256 inventory](working-material-inventory.csv) records every relative path, byte count, hash, file type, and disposition. The pre-existing `inventory-review.txt` lists the other 2,318 files; recomputation found 2,318 exact path/size/hash matches, with no missing, extra, or changed files.

The folder contains three projects: peer research for Oneirodex, Crayon Kite, and chrisjrovira.com; browser/build checks for the same three sites; and a separate generated portfolio-site build. The Oneirodex website review and its related implementation evidence are archived alongside this audit. The other sites are separate products and were not merged into `Oneirodex-Website`.

## File-level checks

- All 2,247 JSON files parsed successfully. This includes 2,239 page-cache records; 1,918 contain captured page fields and 321 record fetch errors. The cache exposes 1,138 unique hostnames.
- All 23 JavaScript/CommonJS files passed `node --check`; all 14 Python files parsed with `ast.parse`; all four CSS files parsed with PostCSS. The one Ruby file is a short local Jekyll launcher; it was read, but Ruby is not installed here, so it was not executed or syntax-checked by Ruby.
- All 14 HTML documents were inventoried by title and primary heading. The three image files were opened and visually inspected. Six logs were read and cross-checked against the final datasets and peer register.
- The final Oneirodex peer research has 200 ranked unique sites and 176 additional checked destinations (376 pages). The earlier candidate dataset has 219 unique hosts. The final register and its stated counts are retained in this archive.
- Every Working material path is present in the hash inventory. The copied standalone review and the 16 Oneirodex check/build scripts are preserved under this archive's `working-material/` folder.

## Data handling and scope decisions

The 2,239 page-cache files contain copied text from public websites. Email-shaped text appears in page body/description fields; the scan found 410 occurrences in 256 files. A token-shaped pattern matched 64 times across 22 files, all in URL-like fields (including the original input URL), not credential fields. No values are reproduced in this report. To avoid republishing raw third-party page text and contact details, the public repo contains the curated 200-site Oneirodex register and its review, not the raw cache or the three unfiltered project datasets. The inventory preserves hashes so the local source can be checked later.

Peer-research scripts can fetch external sites and write caches, rankings, or HTML. Some Oneirodex build scripts write directly to `index.html`, `plan/`, `styles.css`, or media assets. Those scripts were inspected and syntax-checked but not run during this audit; the current production source was verified through its browser harness instead. The archived copies are historical references, not safe-to-rerun build commands without a disposable checkout and path review.

The separate portfolio build contains a Oneirodex case study that links to the review baseline commit `d72a021...`. That is a historical portfolio artifact under the distinct `chrisjrovira.com` target, not a deployment input for `oneirodex.com`; it was not changed here. Crayon Kite and portfolio release checks remain with their separate project reviews.

## Current Oneirodex result

The website source changes were published in `4ddad4d`. On the clean `main` head `86c8ffc` (subsequent documentation-only commits), all six Oneirodex handoff browser checks passed and all nine planner routes passed at four viewport sizes, including print and JavaScript-off checks. The current rerun records confirm the clean source head and no page errors. Live HTTP readback returned 200 for both the homepage and `/plan/`. These results and the original review evidence are linked from [the reconciliation](README.md).

Still open: a first-time host's authorized library scan, a real game launch, physical-device Safari, a first-time visitor session, a fresh demo cold/warm session, and the media-duration validator (requires `ffprobe`, absent in this environment). These require human/device/service evidence; the static deploy and browser fixtures do not establish them.

