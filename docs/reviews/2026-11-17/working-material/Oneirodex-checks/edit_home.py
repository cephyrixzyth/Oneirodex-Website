from pathlib import Path
import re, shutil
p=Path('index.html'); s=p.read_text()
sha='28a7d715729affbc905f97d17c355edd302ffaa0'
base=f'https://github.com/cephyrixzyth/Oneirodex/blob/{sha}/'
tour='?clip=tour#watch'
demo='https://demo.oneirodex.blitz.cloud/demo'
s=s.replace('<title>', '<link rel="canonical" href="https://oneirodex.com/" /><title>',1).replace('property="og:image" content="assets','property="og:image" content="https://oneirodex.com/assets')
s=s.replace('styles.css?v=20261004-7','styles.css?v=20261118-1').replace('script.js?v=20261004-8','script.js?v=20261118-1')
s=s.replace('<body><svg','<body><a class="skip-link" href="#top">Skip to main content</a><svg')
s=s.replace('<main id="top">','<main id="top" tabindex="-1">')
s=s.replace('<div class="ambient ambient-a" aria-hidden="true"></div><div class="ambient ambient-b" aria-hidden="true"></div>','<div class="ambient-frame" aria-hidden="true"><div class="ambient ambient-a"></div><div class="ambient ambient-b"></div></div>')
s=s.replace('Bring your household’s game collection together. Browse by system, see how each game can be played, and pick what’s next together.','Bring the games your household owns onto one server. Browse from another device and check each title for browser play, desktop companion play, or catalog access.')
a=s.index('<div class="hero-actions">'); b=s.index('<div class="hero-note">',a)
s=s[:a]+f'''<div class="hero-actions">
        <a class="button button-bright" href="{demo}" target="_blank" rel="noreferrer">Try the household demo</a>
        <a class="button button-quiet" href="{base}docs/runbooks/docker-compose-deploy.md">Set up my server</a>
      </div>
      <p class="session-links"><a href="{tour}">Watch the overview tour</a> · <a href="plan/">Plan my first session</a></p>
      '''+s[b:]
s=s.replace('class="theme-accent-media" src="assets/screenshots/screenshot-discover.png?v=20261004-6"','class="theme-accent-media" src="assets/screenshots/screenshot-discover.png" srcset="assets/screenshots/discover-640.webp 640w, assets/screenshots/discover-1200.webp 1200w" sizes="(max-width: 700px) 92vw, 54vw" width="1600" height="900"').replace('id="screen-image" src="assets/screenshots/screenshot-discover.png?v=20261004-6"','id="screen-image" width="1600" height="900" src="assets/screenshots/screenshot-discover.png"')
s=s.replace('role="tab" aria-selected="false"','role="tab" tabindex="-1" aria-selected="false"')
s=s.replace('aria-label="Feature categories"','aria-label="Feature categories" aria-orientation="vertical"')
s=re.sub(r'data-feature-group="([^"]+)"',r'id="feature-\1" aria-controls="feature-content" data-feature-group="\1"',s)
s=s.replace('role="tabpanel" aria-live="polite"></div></div><p class="feature-honesty','role="tabpanel" aria-labelledby="feature-library" tabindex="0"><h3>Library and discovery</h3><p>Scan a game folder, browse by system, then open a title to see available play options.</p></div></div><p class="feature-honesty')
s=s.replace('data-video-filter="all"','aria-pressed="true" data-video-filter="all"').replace('data-video-filter="Members"','aria-pressed="false" data-video-filter="Members"').replace('data-video-filter="Admins"','aria-pressed="false" data-video-filter="Admins"')
s=s.replace('aria-label="Select a walkthrough" aria-live="polite"></nav>','aria-label="Select a walkthrough"><p>Read the <a href="'+base+'docs/user/getting-started.md">getting started guide</a> for the written tour.</p></nav><p id="clip-status" class="sr-only" role="status"></p>')
s=s.replace('<div class="video-stage" aria-live="polite">','<div class="video-stage" hidden>')
s=s.replace('id="walkthrough-player" controls','id="walkthrough-player" controls')
s=s.replace('Choose a video from the menu to play it here.</p></div>','''Choose a video from the menu to play it here.</p>
              <p id="media-notice" role="status" hidden></p>
              <a id="clip-guide">Read the written guide</a>
              <details id="clip-transcript"><summary>Read the transcript</summary><div></div></details>
              <button id="queue-add" type="button">Add to tour queue</button>
            </div>''')
s=s.replace('      <p class="video-credit">','''      <section class="tour-queue" aria-labelledby="queue-heading"><h3 id="queue-heading">My tour queue</h3>
        <p id="queue-summary">Choose up to three walkthroughs.</p><ol id="queue-list"></ol>
        <a id="queue-share" hidden>Link to this queue</a><p id="queue-status" role="status"></p></section>
      <p class="video-credit">''')
s=s.replace('Its data can reset when the service restarts.</p>',f'Its data can reset when the service restarts. <a href="{tour}">Watch the overview while it starts</a>.</p>')
s=s.replace('      <div class="hero-note">','      <div class="hero-note">')
s=s.replace('https://github.com/cephyrixzyth/Oneirodex/blob/main/README.md',base+'docs/README.md')
s=s.replace('<script type="application/json" id="demo-config">','<script type="application/json" id="demo-config">').replace('{"liveDemoUrl":','{"productRevision":"'+sha+'","liveDemoUrl":')
s=s.replace('<div class="closing-actions">','<div class="closing-actions"><a class="button button-bright" href="plan/">Plan my first session</a>')
s=s.replace('<a class="button button-bright" href="#experience">Explore Oneirodex <span aria-hidden="true">↑</span></a>','<a class="button button-quiet" href="plan/releases.html">Compare releases</a>')
p.write_text(s)
p=Path('plan/index.html');s=Path('/tmp/oneirodex-website-review.20261118/features/preview.html').read_text().replace('0b2cb68c49e71a75c4f16f9c362a927900e7cf78',sha).replace('v1.2.0','v1.2.3')
s=s.replace('<header><strong>Oneirodex</strong><span>Design preview</span></header>','<header><a href="../">Oneirodex</a><a href="releases.html">Compare releases</a></header>')
s=s.replace('<figure><img','<p class="tour-link"><a href="../?clip=tour#watch">Watch the overview tour</a> · <a href="../#experience">Browse the screen gallery</a> · <a href="devices.html">Map your devices</a></p></div><figure><img').replace('</p></div><p class="tour-link">','</p><p class="tour-link">')
s=s.replace('</style>','@media print{.tour-link{display:none}}\n</style>').replace('Illustrated setup concept','A household game library')
s=re.sub(r'    if \(data.site === \'kite\'\) \{.*?^    \}\n','',s, flags=re.M|re.S)
p.write_text(s)
