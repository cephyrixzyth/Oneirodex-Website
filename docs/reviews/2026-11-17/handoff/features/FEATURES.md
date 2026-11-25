# Oneirodex · New features and artwork

## Build the household setup planner first

A prospective host wants to know what they can try this evening on the equipment they already have. The marketing site offers a gallery, feature explorer, searchable videos, themes, and a member demo. The new planner combines a starting point with a first goal and returns a three-step checklist with the relevant release guides. This is a marketing-site feature. Its output describes how to evaluate the product; it reads no household inventory. [Reviewed website](https://github.com/cephyrixzyth/Oneirodex-Website/tree/d72a021a5a47f561b28a9f9640579da7d661a672)

[Open the working preview](preview.html) · [Open the original artwork](art/household-studio-master.png) · [See prototype check results](verification.json)

### The nine routes

| Starting point | Browse a collection | Explore browser play | Explore desktop play |
| --- | --- | --- | --- |
| **Try the sample library** | Open demo → find seeded title → inspect its record | Open demo → find sample → check for a browser-play action | Explore a sample → look at its detail → read pairing requirements for a personal environment |
| **Docker Compose** | Open Compose guide → scan a small owned folder → inspect match | Check the host/container view of the folder → scan → check the selected title’s requirements | Prepare host → scan → consult the desktop companion setup |
| **Native install** | Open the OS-specific guide → scan → inspect system and title | Set up host → scan → consult core/BIOS and title support | Set up host → scan → follow the companion guide on the intended computer |

The planner gives release-specific links, a clear observable end point, a local text download and a printable checklist. The same nine choices are available at phone width. A default sample plan appears in the original HTML. The release used by the preview is v1.2.0, pinned to the product commit behind the tag. [Product revision](https://github.com/cephyrixzyth/Oneirodex/tree/0b2cb68c49e71a75c4f16f9c362a927900e7cf78)

### Production implementation

1. Add a static `plan/index.html` to the marketing repository. Place “Plan my first session” near the evaluation and install actions. A visitor already looking for documentation should still be able to go straight to it.
2. Keep separate records for starting point and goal, keyed by stable IDs. Generate the shared first and second steps from the starting point and the final step from the goal. Encode the demo-plus-companion exception explicitly. Treat the demo URL as a configurable site destination and the guides as immutable release references.
3. The required release record has the displayed version, product SHA, guide paths, public demo URL and review date. Validate every guide against that SHA when publishing. A marketing commit and a product commit can change independently. If upgrading the product reference, reread the relevant guides before changing the version label.
4. Keep conditional wording for play support. A catalog entry alone does not establish that its title will launch, that an external tool is installed, or that an asset is owned. The planner can direct a visitor to inspect a play action and prerequisites. A real readiness checker would need evidence from a specific installation.
5. Render a default usable path first. Enhance two native controls and update only the result. Keep focus on the control and announce the new checklist title. Export exactly the displayed steps and full guide URLs. Restore valid fragment choices on reload and handle a removed key by falling back in that field.
6. For production, add a readily reachable 65-second tour link beside the demo choice when the demo is cold. Keep an inline link to the local gallery if the remote docs are unavailable. Never infer an install, a successful scan or a playable title from a marketing-page click. Release behind a normal discoverable link after the paths have been reviewed.

**Acceptance.** Check all nine plans including demo plus companion. Its output must explain the move to a personally configured environment before pairing. Verify the selected source revision in every guide URL and that the downloaded checklist preserves each guide. Have one first-time host perform a real first scan using their own allowed test library. Record that separately from the browser checks. [Compose guide](https://github.com/cephyrixzyth/Oneirodex/blob/0b2cb68c49e71a75c4f16f9c362a927900e7cf78/docs/runbooks/docker-compose-deploy.md) · [Browser-play guide](https://github.com/cephyrixzyth/Oneirodex/blob/0b2cb68c49e71a75c4f16f9c362a927900e7cf78/docs/user/browser-play.md) · [Companion guide](https://github.com/cephyrixzyth/Oneirodex/blob/0b2cb68c49e71a75c4f16f9c362a927900e7cf78/docs/user/desktop-companion.md)

## Three further builds

| Feature | First usable slice | Implementation and main dependency | How to tell it works |
| --- | --- | --- | --- |
| **Build a tour queue** | A visitor selects up to three walkthroughs and sees their order, total duration, and written guides. | Extend the existing clip chooser with an Add action. Store stable clip names in order, validate them against the current manifest, and support Move up/down and Remove. Reuse the player and corrected captions. | Select clips from different filters, reorder, replay, refresh and remove one. Total duration must follow the selected assets. When an old link includes a retired clip, explain which one was omitted. |
| **Compare two releases** | A host selects two verified product releases and sees changes relevant to install, library management and play. | Author a small reviewed dataset keyed by a pair of tags, with source links to release notes or changed docs. Use added, changed, and removed only where sources explicitly support the classification. | Every visible difference cites evidence for the compared releases. An unavailable comparison says which pair has coverage. Start when two releases have been reviewed, then expand. |
| **Design a household device map** | Choose a host, a browsing device and a play device; see what responsibilities sit on each and which steps require separate setup. | A static role inventory and a text-first device list, with an illustrated diagram as an enhancement. Link each role to maintained product docs. Keep the distinction between a catalog client, browser play and an installed companion. | The same explanation works with images off. Selecting a TV alone must never certify a game, controller, operating system or core. Test a host and companion on the same computer and a separate host/client pair. |

**Sequence.** The planner needs five pinned guides and the existing demo. The tour queue benefits from the caption and focus fixes in the original review. The release comparison needs editorial maintenance each release. Build the device map after a usability session identifies a recurring confusion between host and client roles.

## Art direction and production

**Supplied asset.** A small living-room model places a home server, shelf, controller and television in one scene. It introduces the household’s equipment in a warmer way than another technical screenshot. Use the 3:2 art next to the planner introduction; keep the precise setup instructions in HTML. Continue using actual product captures in the gallery and walkthroughs.

**Next artwork.** For the device map, commission separate silhouettes for a host, browser device and companion computer at a common perspective. Pair each with a visible text label and a description, and keep connection lines secondary to the reading order. For a tour queue card, use a frame from the real, pinned clip and an HTML duration. A release comparison should show actual before/after captures from the stated versions.

**Art review.** Check the model at 320 px so the controller and server remain distinct. Keep the television blank in conceptual art; a UI shown on a device should come from a verified product capture. Use a text-free raster, local responsive files and a caption identifying the scene as an illustration. [Asset files and provenance](ARTWORK.md)

## What the next agent can run

From this directory, run `node verify-feature.cjs` after installing the parent handoff’s dependencies. It checks all nine routes, their document destinations, downloaded plans, script-free default, URL recovery, layout, and print output. It uses local files and records any unexpected network request. Use `BROWSER_PATH` to select an installed Chrome and `FEATURE_PDF_DIR` to keep print samples. A real install, playback check or cold demo visit is a separate test.

