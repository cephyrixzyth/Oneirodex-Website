# Oneirodex Website · Engineering handoff

## Build new features and artwork

Start with **Household setup planner**, a working local concept for this site. Open the preview in a browser, try both choices, then save or print the result. The feature brief has the production file plan, editorial dependencies, acceptance checks, and three more original feature briefs. The art guide includes a generated master, two web sizes and placement instructions.

[Open the interactive preview](features/preview.html) · [Read the feature and artwork roadmap](features/FEATURES.md) · [Inspect the art files](features/ARTWORK.md) · [See the feature test evidence](features/verification.json)

To run the prototype checks, install dependencies as described below, then run `node features/verify-feature.cjs` from the handoff directory. The existing site review and its regression checks follow.

## Start here

**Assignment for a fresh agent.** Start with O01, O02 and O04. Use O05 as the control. Verify a real subtitle during real playback after the fixture passes. Then expose the existing transcripts, written guides and setup path. Keep media, website and demo evidence distinct.

**Reference point.** Public repository [cephyrixzyth/Oneirodex-Website](https://github.com/cephyrixzyth/Oneirodex-Website/tree/d72a021a5a47f561b28a9f9640579da7d661a672), main at `d72a021a5a47f561b28a9f9640579da7d661a672`, reconfirmed November 17, 2026. Use the active checkout for implementation. If it has moved, rerun the baseline before applying any suggested edits, and record the new SHA.

| Work in this order | Completion evidence | Dependency or boundary |
| --- | --- | --- |
| 1 · Player and menu | O01, O02, O04, plus O05 | Independent. Confirm real captions separately from the fixture. |
| 2 · Navigation and recovery | O03, O06, URL/history and errors | Build on stable player state. Use the existing transcript and guide metadata. |
| 3 · Two entry paths | Cold/warm demo and release-matched host guide | Independent of cosmetic cleanup. Requires a verified upstream docs revision. |
| 4 · Media release and presentation | 20 asset tuples, real durations, all themes | Choose the media revision before pruning old posters or switching cache URLs. |

**Jump to the implementation steps.** [1. Repair the native player and retain keyboard position](#implementation-1) · [2. Define selection, errors, and history in one place](#implementation-2) · [3. Connect member evaluation to host installation](#implementation-3) · [4. Make a media release repeatable](#implementation-4) · [5. Retire the old dialog and improve small-screen use](#implementation-5)

**Find the code.** Run this in the repository root to locate the exact symbols and their current line numbers.

```sh
rg -n 'walkthrough-player|function (setSelectedVideo|renderVideos|loadVideos|switchScreen)|demoConfig|rawBase' index.html script.js
```

### Run the handoff from a fresh checkout

The kit runs in its own directory. It reads a separate checkout without starting a public server. Install Node.js 22 or newer, Git, and Chromium or Chrome. The tested runtime was v24.22.1 on darwin with Chromium/Chrome 157.0.8103.79 and Playwright Core 1.62.1. The package lists exact direct dependency versions.

1. Open a terminal in the extracted handoff directory. Copy the following commands for a fresh baseline. For an existing checkout, set `SITE_CHECKOUT` to its absolute path and skip the clone and switch commands.

```sh
HANDOFF_DIR="$(pwd)"
SITE_CHECKOUT="$(mktemp -d)/Oneirodex-Website"
git clone https://github.com/cephyrixzyth/Oneirodex-Website.git "$SITE_CHECKOUT"
git -C "$SITE_CHECKOUT" switch --detach d72a021a5a47f561b28a9f9640579da7d661a672
npm install --ignore-scripts --no-audit --no-fund
npx --no-install playwright-core install chromium
node "$HANDOFF_DIR/verify.cjs" "$SITE_CHECKOUT"
```

2. If using an already installed browser, set `BROWSER_PATH` to its executable before the test and skip the Chromium download. For example, on macOS use `export BROWSER_PATH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'`. A managed Node installation may instead supply these exact libraries via `NODE_PATH`. For the portfolio contrast check, an existing axe 4.10.3 browser bundle can be supplied via `AXE_PATH`. All paths in commands refer to the machine running the handoff.
3. Compare the JSON output with [the clean baseline](baseline.json). Exit 0 means every selected expectation passed, 1 means at least one behavior failed, and 2 means a check or its setup errored. Missing dependencies also produce a Node startup error. Investigate error text before interpreting a broken selector, missing browser or incomplete install as a product finding.
4. Read the [reference diff](reference.patch) first. The commands below try it in the disposable checkout and run only its repaired behaviors plus a known-good control. In an existing implementation branch, adapt the specific changes after checking the current source.

```sh
git -C "$SITE_CHECKOUT" apply --check "$HANDOFF_DIR/reference.patch"
git -C "$SITE_CHECKOUT" apply "$HANDOFF_DIR/reference.patch"
node "$HANDOFF_DIR/verify.cjs" "$SITE_CHECKOUT" O01 O02 O04 O05
```

5. Rerun the full suite after your own change. Compare the named checks with [the reference trial](trial.json). Finish the corresponding manual acceptance rows before marking a ticket complete. For a human-driven preview use `python3 -m http.server 8000 --bind 127.0.0.1 --directory "$SITE_CHECKOUT"` and open [localhost](http://127.0.0.1:8000/).

### Expected results

| Check | Behavior | Clean reviewed commit | Same commit + reference patch |
| --- | --- | --- | --- |
| O01 | English captions on all 20 records | FAIL | PASS |
| O02 | Keyboard focus after clip selection | FAIL | PASS |
| O03 | Gallery entry and End key | FAIL | FAIL |
| O04 | Collapsed mobile nav name | FAIL | PASS |
| O05 | Capability and filter control | PASS | PASS |
| O06 | Written fallback on index failure | FAIL | FAIL |

The full trial deliberately retains open backlog items. Check IDs, selector names, and content counts refer to this revision. When an approved redesign changes markup or adds content, update the fixture deliberately and preserve the visitor-facing assertion. The runner serves local files with known MIME types, blocks third-party traffic, and creates a fresh browser context per check. Actual Pages headers, fonts, analytics, CDN configuration and operator publishing settings are separate checks. The baseline and reference trial record the same base commit; the trial also records local changes.

### Verify the real media separately

O01 uses a bundled two-second synthetic MP4 and a one-cue VTT when the page requests an external URL. It still exercises Chromium’s native media origin policy. Any same-origin caption file must exist in the actual checkout. To test delivery, serve the candidate normally, choose the real clip, enable English CC, and inspect this readout in browser DevTools.

```js
const video = document.querySelector('#walkthrough-player')
const english = video.querySelector('track[srclang="en"]')
console.table({
  movieTime: video.currentTime,
  movieReadyState: video.readyState,
  captionReadyState: english?.readyState,
  cueCount: english?.track.cues?.length
})
```

The expected result is advancing movie time, caption state 2, and a positive cue count. Inspect the first spoken line and a later seek. The public upstream movies played with 9 and 7 cues for the tour and Admin settings in the reference preview. [Real media observations](real-media.json)

## Implementation brief for the next agent

Start in the marketing website checkout. The product source, media host and hosted demo are separate dependencies. The first change should let a visitor watch a captioned walkthrough, keep their keyboard position when choosing another, and reopen mobile navigation predictably.

### What is shipped and where state lives

| Surface | Current source of truth | State transition to follow |
| --- | --- | --- |
| Gallery | Seven static tabs in `index.html` and seven `screenList` records in `script.js` | `switchScreen` updates image, caption, count, roving focus and panel label after a timer |
| Capabilities | `featureGroups` in `script.js` | A selected group writes HTML into one panel. The four groups currently contain 40 items. |
| Walkthroughs | `assets/videos.json` for editorial fields, upstream app repository for moving media | `loadVideos → setSelectedVideo → renderVideos`. Role or search changes can choose a new clip. Clicking a clip currently redraws the chooser. |
| Demo | Navigation href, lower CTA, JSON config, and startup enhancement | Both links target the same isolated member demo. The provider can sleep and wake on browser entry. |
| Deployment | Root static HTML/CSS/JS and CNAME | A change to a VTT, poster, script or stylesheet must be present at the URL referenced by the published page. |

<a id="implementation-1"></a>

### Change 1 · Repair the native player and retain keyboard position

**Reproduction.** Select Meet Oneirodex, enable English captions, and compare the native player’s progress with its text track. HTTP 200 for the VTT is insufficient. In the original live test the movie advanced and the track reported state 3 (error) with no cues. With the chooser focused, press Enter on Library and inspect the active element. Open the mobile menu, choose Features, and inspect its collapsed toggle name.

**Small patch.** The reference patch sets `crossorigin="anonymous"` in the initial video markup before adding source and track children. The current raw host permits anonymous CORS. It updates pressed state on the existing chooser buttons after a clip click and resets the collapsed menu label after navigation. The trial passed O01, O02 and O04. In a separate local marketing preview using the real upstream streams, the overview played with nine loaded cues and Admin settings played with seven. The kit’s default O01 uses synthetic remote media so it can run offline.

**Durable alternative.** Serve release-matched captions on the marketing site as `text/vtt`, optionally keeping MP4s external. In the earlier tour trial this loaded nine cues while the movie stayed on its original host. If either the media provider or CORS configuration changes, recheck the movie and VTT together. Setting a crossorigin mode changes how the movie is fetched as well.

**Completion.** Run O01, O02, O04 and the O05 regression control. Then play an actual overview, member and admin clip in Chromium and Safari. Turn CC on, seek to a spoken sentence, turn CC off, switch clips, and check that the old track is gone. Record the title, time, loaded cue count, and a subtitle shown during playback. A mocked one-cue result establishes the browser wiring only.

<a id="implementation-2"></a>

### Change 2 · Define selection, errors, and history in one place

Use the existing clip `name` as the durable key. The display title is editable and translated copy can change. Keep `selectedVideoName`, role filter, and search query distinct. Keep one selection when a list is filtered; repaint list membership only when membership changes. An ordinary selection can update pressed state without reconstructing buttons.

| Visitor action or failure | Intended state | Acceptance observation |
| --- | --- | --- |
| Select a clip by keyboard | Same button focused, updated player and transcript | Pressed state, title, role, source and transcript agree |
| Filter while current clip still matches | Preserve selection and playback position | Current clip name and time survive the filter |
| Filter removes the current clip | Choose first remaining clip without autoplay | Previous audio stops and the selection announcement names the replacement |
| No results | Pause previous movie, present empty state and Clear filters action | No stale “currently selected” title competes with the empty result |
| Missing/invalid/empty JSON | Inline retry and a real link to overview documentation | Keyboard can follow the fallback even when fetch fails repeatedly |
| Video fails but manifest loads | Current text, transcript and guide stay accessible | Native error and project fallback agree; no clip-loop retry |
| Shared clip key on entry | Select the intended clip after manifest load without autoplay | Copy, reload, Back and Forward preserve the selected topic |
| Removed or unknown shared key | Default to overview with an explanatory line | Page loads, gallery and guide remain useful |

**Suggested URL.** `/?clip=admin-libraries#watch`. Parse once after the catalog is available. Update the query on explicit user selection; avoid adding browser history entries for every search keystroke. Apply the matching role when restoring a deep link or leave the role at All. A valid clip should be reachable even when its role differs from the previous view. Derive the transcript and written guide from the same selected record. Render transcript lines as text. Resolve guide links against the same release used for its movie.

**Keyboard details.** Give the active gallery tab tabindex 0 and all peers −1 at first paint. Use the existing screen key on each button to resolve the focus target; the chat screen uses the tab ID `tab-social`. Keep the panel label aligned with the active button. If transitions run asynchronously, cancel obsolete updates so rapid arrows cannot leave the image, label and count out of sync. For the capability list set orientation and arrow keys to match layout. Add a skip link and verify that Home/End, Escape, and 200% zoom work with the theme picker open. O03 checks gallery initialization and End. The capability tab semantics and the error/empty-state matrix need separate checks.

<a id="implementation-3"></a>

### Change 3 · Connect member evaluation to host installation

**Opening view.** Keep the real Discover screenshot. Add a member action for the isolated demo with the 65-second tour beside it. Add a host action leading directly to the installed version’s quick start. Explain in one sentence that the software organizes games the household already owns and that play options depend on the game and system. A visitor should not have to infer which machine runs the server from 40 capability cards.

**Member route.** Start with Discover, then a supported title detail, then its available play paths. Show the three outcomes a visitor could meet: in-browser play, desktop companion, and catalog-only. Caption the actual screen with the decision it helps make. Link directly to that guide or clip. Verify a fresh visitor can identify one game, its system, and a playable path. The last browser verification reached five sample catalog entries after a wake and reload.

**Host route.** Start with a versioned prerequisites/quick-start link. Describe one first success: launch the service, add a small authorized library, complete a scan, open a recognized title and invite a household member. The upstream release contains Docker Compose, native and manual paths. Keep platform commands and hardware-sensitive requirements in those maintained docs. Link to the official release notes for changes. Verify the docs anchor exists on the chosen release and performs the advertised navigation.

**Demo failure handling.** Test from a normal browser during an idle period. Time the wake page, transition to Discover, and appearance of an actionable member control. On this review’s cold path the provider displayed a wake page, then the room background. Reloading exposed navigation and the catalog. A headless 503 had a different meaning. Put a tour link at both demo entry points and give the waiting visitor a way back. An optional future status indicator would need a user-journey signal and a freshness timestamp. Keep availability claims neutral until those exist.

<a id="implementation-4"></a>

### Change 4 · Make a media release repeatable

At review time the app’s annotated v1.2.0 tag resolved to commit `0b2cb68c49e71a75c4f16f9c362a927900e7cf78`. The website has its own different commit. Store both when publishing a marketing refresh. [Upstream release](https://github.com/cephyrixzyth/Oneirodex/releases/tag/v1.2.0)

1. Compare the 20 local records with the upstream release’s `docs/media/video/howto/index.json` by `name`. Preserve deliberate marketing titles and blurbs separately from file identity. The comparison found four duration-field differences. Admin settings advertises 69 seconds; the movie checked during the review measured 62.64 seconds.
2. Choose one manifest for filename, source revision, poster, VTT, guide, and measured duration. The existing `guide` and `transcript` fields can drive the missing written surface. Suggested validation: unique stable name, existing role, finite positive duration, nonempty transcript, reachable guide at the pinned revision, parsable VTT with timed cues, and a player-loadable MP4.
3. Derive seconds by one documented rounding convention. For an already downloaded release movie, use `ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 movie.mp4`. Compare the result to the chosen clip’s menu label and native duration. A link HEAD check covers existence only.
4. Pick local or immutable remote posters. The repository has 20 local copies totaling 1,981,071 bytes, yet the player requests remote files. A source cleanup affects other inbound URLs if anyone linked an asset; retain stable public paths or arrange redirects where available. Keep large movies off the small marketing checkout unless there is a clear hosting reason.
5. Publish all new immutable assets before updating the HTML or manifest reference. Test on both a fresh and a formerly cached page. Retain the previous manifest and media revision through rollback so earlier clients can finish an in-progress session.

<a id="implementation-5"></a>

### Change 5 · Retire the old dialog and improve small-screen use

Format the compressed source in one change. In the next change, inventory selectors used by markup generated in `script.js` as well as initial HTML. The old `.video-dialog`, `.dialog-close`, `.video-card` and circular poster styling are good candidates to verify. The live player uses `.video-choice`, `.video-stage` and `#walkthrough-player`. Remove a group only after opening search, empty, current, failed, mobile, and all ten theme states.

Increase the 10 px phone clip title and 8 px metadata to readable sizes; allow wrapping. Keep the visible player close to the chooser when the software keyboard is up. Contain the decorative right glow without cutting off keyboard outlines or the intentionally scrollable tab row. Use intrinsic dimensions and a smaller responsive hero image, and compare an actual cold network waterfall before reporting a byte or time improvement.

**Manual matrix.** Test a 320 px phone, a 390 × 600 phone, a 768 px tablet, a 740 × 360 landscape layout, and a desktop with 200% text zoom. Cover normal/reduced motion, initial/restored theme, each role, zero results and the last gallery tab. A proposed completion test is a new host finding the correct versioned guide in one action, plus a member reaching a usable game detail even after a cold demo start.

### How to report this change

Give the marketing SHA and product media revision separately. Attach the fixture results, the real playback observations, and the warm/cold demo outcome if retested. Identify the remaining O03/O06 or other failures by ID. Document source deletions and preserved URLs. Distinguish a change to the marketing site from validation of an install or a release of the underlying product.


---

# Original review and source evidence

## What the product site should do

A household member wants to see how finding a game feels. The person who will run the server wants to know which games work, what they must install, and how to reach a first successful scan. The site already has real screens, walkthroughs, and a disposable demo. Give each visitor a short route from curiosity to their next action.

**Keep** the seven-screen gallery, member and admin tours, sample-data boundary, local theme choice, and clear distinctions between browser play, companion play, and catalog-only entries. The gallery reached screen 7 by keyboard. The four feature groups rendered 10, 10, 9, and 11 items respectively, and the Admin filter returned six videos. [Gallery and capability data](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L1-L59) · [Demo documentation](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/README.md#L13-L15)

|Reference|What the reference does|What fits Oneirodex|
|---|---|---|
|RomM|Puts Install now, View demo, Docs, and a release identifier near the top. One click connects a capability to a deeper explanation.|Offer “Try the household demo” and “Set up my server.” Put a versioned setup guide beside the current release. [RomM](https://romm.app/)|
|Jellyfin|Offers See it in Action and Download Now, then explains what runs on the server and where clients fit.|Give a household member a visual tour and a host a short requirements and compatibility path. Explain which play paths need additional setup. [Jellyfin](https://jellyfin.org/)|

## Bugs and behavior to fix

### P1 · Walkthrough videos play with a failed English caption track

On the public site, “Meet Oneirodex” advanced past one second with playable video, while the caption track reported error state 3 and zero cues. A locally served copy showed the same failure on an admin clip. The video element lacks a cross-origin mode and the script inserts a track on another origin. All 60 media URLs and 12 distinct written-guide URLs returned HTTP 200 to HEAD requests. File availability alone misses the playback defect. [Player markup](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/index.html#L35-L43) · [Track construction](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L171-L182)

**Fix · Small to medium.** Publish the small VTT files beside the site and serve them as text/vtt. Alternatively, validate anonymous cross-origin loading for both the movie and captions in every supported browser. Keep an accessible transcript beneath the player and expose a retry or guide link when media fails.

**Accept when** each of the 20 clips loads at least one English cue and shows a timed caption with CC enabled. Check member and admin clips in Safari and Chromium. A temporary same-origin copy of the tour VTT changed the track to loaded state 2 and exposed nine cues while the movie continued playing.

### P1 · Keyboard focus disappears after selecting a walkthrough

Activating a clip rebuilds the entire list with innerHTML. After a selection the active element was BODY, leaving a keyboard user without a position in the 20-item chooser. Filtering to zero matches also leaves the previous title and player visible. These behaviors are particularly confusing when a previously selected movie is playing. [Selection and filtering](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L184-L215)

**Fix · Small.** Update pressed state on existing buttons when selection alone changes. On a search or role change, deliberately manage selection and announce a short result count. For zero results, pause and hide the old selection or explicitly label it as playing outside the current results.

**Accept when** Enter selects a clip, focus stays on that clip, and Tab advances predictably. Zero matches produce a single coherent state. Clearing the query restores a usable selection. Ensure the filter buttons expose their selected state to assistive technology.

### P2 · Some listed durations disagree with the movies

The Admin settings record displays 1:09. The movie served from the configured upstream path measured 62.64 seconds, or about 1:03. The site and upstream release indexes differed on four duration fields. Other editorial differences in titles or blurbs can be intentional. [Admin settings record](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/assets/videos.json#L373-L384) · [Time formatter](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L171-L177) · [Upstream media index](https://github.com/cephyrixzyth/Oneirodex/blob/v1.2.0/docs/media/video/howto/index.json)

**Fix · Small.** Derive duration from the exact movie revision selected for publication, define a rounding convention, and allow deliberate title and blurb overrides independently. Verify seconds when changing the manifest.

**Accept when** the chooser and native player agree to the displayed second for all clips under the chosen rounding rule, including Admin settings.

### P2 · Gallery tabs and feature tabs disagree with their keyboard model

On initial load all seven gallery tabs were in the Tab order. The script applies roving tabindex only after a screen changes. The capability tabs handle Up/Down, while their tablist omits a vertical orientation and the panel lacks a programmatic label for the active tab. [Gallery and feature markup](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/index.html#L25-L30) · [Keyboard handlers](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L117-L169)

**Fix · Small.** Initialize both tabsets from the active key before interaction. Keep exactly one tab stop per set, connect tabs and panels with stable IDs, and use keys appropriate to the displayed orientation. Keep Previous and Next as separately labelled controls.

**Accept when** Tab enters the chosen item once, arrow keys cover every item, Home and End work consistently, and a screen reader announces the selected tab and corresponding panel. Repeat after resizing the layout.

### P2 · The collapsed mobile menu says “Close navigation”

On a 390 px viewport, opening navigation and choosing Features collapsed the menu and set expanded to false. The button’s accessible name stayed “Close navigation.” The toggle click and link click update different slices of state. [Navigation handlers](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L217-L225)

**Fix · Small.** Use a single open/close operation for the element class, expanded state, and name. Add Escape and return focus to the toggle when dismissed that way.

**Accept when** tap, keyboard activation, Escape, and switching to desktop all leave a matching visible state and accessible name. Keep the action reachable at 320 px and in landscape.

### P2 · A failed script or index removes the useful fallback

With scripts disabled, the capability panel and walkthrough list were empty. A manifest failure shows a sentence suggesting documentation with no link in that fallback. The player also swallows a rejected play request. A visitor with a media or script failure has to discover the footer to continue. [Feature panel](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/index.html#L29-L30) · [Walkthrough section](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/index.html#L32-L43) · [Load failure](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L191-L201)

**Fix · Medium.** Ship one use-case summary, an ordinary link to the transcript or written guide, and the install path in static HTML. Use JavaScript to enhance the chooser. Add a retry control, a useful player error, and an explicit empty-manifest state.

**Accept when** failing the manifest, blocking the remote movie, and disabling JS each leave a functioning path to the same subject. A successfully loaded local gallery should still be available when the media host is slow.

### P2 · The chooser is difficult to read on a phone

The mobile clip title is set to 10 px and the metadata to 8 px. The list is a 220 px inner scroller above playback. On the initial desktop page, axe flagged the video-count text at 3.87:1. People trying to select a video while following instructions have little space to distinguish similar titles. [Chooser styling](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/styles.css#L25-L60)

**Fix · Small.** Increase list type, make the active filter clear, and place the current player and choice control near one another on phones. Check that opening a keyboard to search leaves the result and player reachable. Keep the media aspect ratio stable.

**Accept when** the normal-size count reaches 4.5:1, titles wrap without clipping at 200% zoom, and someone can choose a second clip on a 390 × 600 screen with the keyboard alone.

## Finish the experience

### First release · Give hosts a real starting point

The hero’s two actions scroll to the gallery and videos. The footer’s Documentation link points to the general README. The upstream project already documents Docker Compose, native, and manual setup and had a v1.2.0 release during review. Put a direct setup action in the hero and use an “Installing for the first time?” section with version, prerequisites, supported host paths, and a link to the authoritative instructions. [Hero](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/index.html#L18-L22) · [Footer](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/index.html#L45-L49) · [Upstream quick start](https://github.com/cephyrixzyth/Oneirodex/blob/v1.2.0/README.md#-quick-start) · [Release](https://github.com/cephyrixzyth/Oneirodex/releases/tag/v1.2.0)

**Acceptance.** From the landing page, a host reaches the supported guide in one activation, can identify a suitable install route, and knows that scanning a small owned library is the first milestone. Keep current commands in the project docs so a site edit cannot leave stale install instructions behind.

### First release · Make the demo a dependable evaluation path

Both demo buttons target the same service. An HTTP client and headless Chromium got HTTP 503 with a provider “asleep” message. The in-app browser took a different path and displayed a wake screen before navigating to Discover. That first view showed the room background without usable controls. After reloading, the member navigation appeared and Game Catalog listed five sample titles. The homepage labels the demo “Live” from configuration alone. The adjacent walkthrough gives visitors a useful alternative during a cold start. [Demo section and configuration](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/index.html#L45-L49) · [Link setup](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L227-L239) · [Demo entry](https://demo.oneirodex.blitz.cloud/demo)

**Build.** Explain sample data and the possible wait at both entry points. Place “Watch the 65-second tour” beside the demo and preserve the original landing page when it opens. Use neutral “Interactive demo” wording. If availability is shown, base it on an end-to-end visitor check. An HTTP-only uptime probe cannot distinguish sleep from a broken household session.

**Acceptance.** Test cold and warm entries in a regular browser. Record time until a usable member control is available, open a sample item, then return to the marketing page. A visitor waiting for the host can choose the tour immediately.

### Next release · Use the written guides and transcripts already in the manifest

Every one of the 20 records contains transcript text and a guide path. The player shows only title, role, and blurb. Render the selected transcript in a native disclosure and link directly to its release-matched guide. Add stable clip links so documentation, support, and the portfolio can send someone straight to “Libraries and scans.” [Manifest example](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/assets/videos.json#L2-L22) · [Player update](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L172-L188)

**Acceptance.** A copied clip link restores the video, title, captions, transcript, and written guide. An unknown or removed clip falls back to a useful overview. Changing a role filter never shows the transcript of a different clip.

### Next release · Replace the feature inventory with two short evaluation paths

A member needs “find a game → inspect ways to play → choose a device.” A host needs “install → scan → resolve a match → invite a member.” Start each with three or four real screens and a written-guide link. Keep the 40 capabilities as an expandable reference and label prerequisites such as a compatible core, BIOS, companion, or optional service next to the relevant capability. [Current capability descriptions](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L10-L59)

**Acceptance.** A newcomer can answer whether a particular use case is catalog-only, browser-ready, or companion-dependent and find the supporting documentation. One real screenshot with a task-specific caption is sufficient for each step. Validate release-specific claims against the upstream docs when changing the site.

## Clean up the code

|Change|What to do|How to verify it|
|---|---|---|
|Make the media release reproducible|The marketing manifest and assets are local, but movies, VTTs, and posters are requested from upstream main. The date query string follows the moving branch. Record the upstream tag or SHA in one manifest, serve captions locally, and use the matching immutable movie URL. [Media base](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L60-L64) · [Asset selection](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L172-L178)|On a candidate release validate all 20 file, poster, caption, transcript, and guide records. Sample actual playback and every caption track in a browser.|
|Choose one source for posters and gallery metadata|There are 20 checked-in posters totaling 1,981,071 bytes, while the player uses remote posters. The gallery names seven of 12 screenshots. Use the local posters or retire verified-unused copies. Track any screenshots reserved for future docs separately. [Gallery inventory](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L1-L9) · [Poster lookup](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L172-L177)|Compare filenames, inbound links, and visual coverage first. Preserve any externally referenced stable asset URL or provide a migration.|
|Remove retired player styles|The CSS still describes a dialog, circular posters and video cards. The actual implementation is an inline stage and video-choice buttons. Format the compressed CSS and HTML for review before removing obsolete selectors in a separate change. [Legacy rules](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/styles.css#L1-L23) · [Current stage](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/index.html#L33-L42)|Compare the inline player, all themes, small-screen chooser, keyboard focus, and reduced motion before and after pruning.|
|Stop editing the same gallery, theme, and URL lists twice|Screen IDs and titles appear in markup and JS. Theme IDs appear in the early script and theme records. Demo URLs appear in navigation, CTA, and JSON. Generate the initial static markup from one small versioned data file. [Bootstrap](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/index.html#L6-L16) · [Gallery switching](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/script.js#L117-L146)|A renamed screen, new theme, or changed demo destination updates every entry point. Keep working static anchors if deferred JS fails.|
|Trim image and layout overhead|The 1600 × 900 Discover PNG is 784,257 bytes. The static image and switched image use different cache query strings. The decorative right glow also extended the measured document by 290 px. Hiding it in a local 768 px trial reduced scroll width from 1058 to 768. [Hero and gallery](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/index.html#L19-L27) · [Base styles](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/styles.css#L1-L5)|Serve responsive WebP/AVIF with PNG fallback, reserve image dimensions, and contain the decorative layer. Confirm headings, clipped tab tracks, and a full-size screenshot remain legible. A horizontal wheel gesture stayed at zero in that trial.|

## Delivery and verification

**Release 1 · Watch and evaluate.** Fix captions, focus, media failure, and the menu. Expose the transcript and guide for the overview clip. Capture a cold browser session through to a usable demo control and a warm session on a phone. These checks can run independently of upstream feature development.

**Release 2 · Install and learn.** Add the versioned setup route, member and host paths, and deep links for all clips. Update the relative Open Graph image URL to an absolute image URL, add a canonical URL, and give shared clip or setup links informative preview text. Have an unfamiliar host attempt a first scan from the instructions. [Current metadata](https://github.com/cephyrixzyth/Oneirodex-Website/blob/d72a021a5a47f561b28a9f9640579da7d661a672/index.html#L4-L9)

**Release 3 · Maintain the site with the product.** Pin the media release, remove stale player CSS, and validate the generated site and upstream links on changes. Compare intended entry actions in a small usability session. Aggregate page views alone cannot establish a completed install or successful demo.

**Evidence and limits.** Reviewed the marketing repository, its matching live homepage, and the linked public upstream documentation. Tested local layouts from 320 to 1440 px, short landscape, keyboard navigation, filtering, one live captioned playback attempt, and a local caption repair. External HEAD results describe reachability at review time. No backend install, whole-product feature certification, Safari pass, or demo uptime history is implied. Effort labels are relative planning estimates.
