# Oneirodex website

Dark, responsive marketing site for [Oneirodex](https://github.com/cephyrixzyth/Oneirodex). The page uses real screenshots and the project's captioned walkthrough videos. The screenshots and videos show the app as it is.

## Preview

Serve this folder with any static HTTP server:

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. The screen gallery uses captured app screens; the feature panels are sourced from the Oneirodex README and user/admin documentation; the chooser reads the local release manifest and streams its pinned public movies on demand.

## Live demo

GitHub Pages serves this static site; the isolated, interactive member demo runs at [demo.oneirodex.blitz.cloud/demo](https://demo.oneirodex.blitz.cloud/demo) on the free Blitz plan. The demo uses disposable sample data, can cold-start after idle, and may reset on restart or deploy. If Discover opens blank after wake-up, reload once and select Game Catalog. Both demo buttons launch the isolated service. Do not point them at a household production server.

## Files

- `index.html`: landing page, screenshot gallery, feature explorer, and video player.
- `styles.css`: dark responsive design, motion, and reduced-motion support.
- `script.js`: screen switching, feature panels, video search, filters, player, and demo links.
- `assets/screenshots/` and `assets/posters/`: screenshots and video posters from Oneirodex.
- `assets/videos.json`: walkthrough details from the app repository.

## Product release and household planner

The member demo, first-server guide and 65-second overview are linked on the homepage. The planner at `plan/` offers nine printable routes, a source-linked release comparison and a device map. The tour queue accepts three clips and persists in the current browser. Shared queue links restore the named topics.

The product revision in `index.html` pins the walkthroughs to v1.2.3, commit `28a7d715729affbc905f97d17c355edd302ffaa0`. Keep guide links in the site and planner aligned with that release when advancing the pin. Captions and posters are local release copies. Displayed durations use the nearest whole second. With Git, ffprobe and Python 3 installed, verify all material against a product checkout that contains the pin.

```sh
python3 scripts/check_media.py /path/to/Oneirodex
```

## Analytics

The public marketing site uses Cloudflare Web Analytics for aggregate page-view and visit metrics. Its site-specific beacon is in the document head; it does not use cookies or require the domain's DNS to move to Cloudflare. The analytics hostname is `oneirodex.com`.

## Review and verification archive

The November 2026 website review, peer research, engineering handoff, original evidence, and current browser reruns are preserved in [`docs/reviews/2026-11-17/`](docs/reviews/2026-11-17/). The reconciliation identifies completed site work and acceptance checks that still require a first-time host, physical device, or real household library.

## Working material audit

A file-level audit of the complete `Working material` folder, including the verified 2,318-entry source hash list and detailed per-file manifest, is in [`docs/reviews/2026-11-17/WORKING-MATERIAL-REVIEW.md`](docs/reviews/2026-11-17/WORKING-MATERIAL-REVIEW.md). Raw third-party page-cache bodies remain local; the curated Oneirodex register, review, handoff, checks, and results are archived in the same folder.
