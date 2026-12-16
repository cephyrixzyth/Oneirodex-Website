const screenList = [
  { key: 'discover', src: 'screenshot-discover.png', title: 'Discover', caption: 'Shelves arranged around your household library', alt: 'Actual Oneirodex Discover view' },
  { key: 'library', src: 'screenshot-library.png', title: 'Game catalog', caption: 'The collection with real filters and system labels', alt: 'Actual Oneirodex game catalog' },
  { key: 'systems', src: 'screenshot-systems.png', title: 'Systems', caption: 'Your owned library grouped by platform', alt: 'Actual Oneirodex Systems page' },
  { key: 'game', src: 'screenshot-game.png', title: 'Game page', caption: 'Actions, play paths, and title information in one place', alt: 'Actual Oneirodex game detail page' },
  { key: 'chat', src: 'screenshot-chat.png', title: 'Household', caption: 'Chat and presence live alongside the library', alt: 'Actual Oneirodex chat panel' },
  { key: 'big-picture', src: 'screenshot-big-picture.png', title: 'Big Picture', caption: 'A controller-friendly view for the television', alt: 'Actual Oneirodex Big Picture view' },
  { key: 'admin-ops', src: 'screenshot-admin-ops.png', title: 'Admin', caption: 'Operational health and household tools for administrators', alt: 'Actual Oneirodex admin operations dashboard' },
]
const featureGroups = {
  library: { eyebrow: 'FIND WHAT YOU ALREADY OWN', title: 'Library & discovery', items: [
    ['Scan your libraries', 'Scan game folders across your libraries. Review anything Oneirodex could not match, or that looks mismatched, and correct it yourself.'],
    ['Game details and matching', 'Identify games with IGDB, Steam, GOG, RAWG, the Meta Quest store, an offline LaunchBox dump, VNDB and Wikidata. Require several sources to agree before a scan imports a game.'],
    ['Organize and tidy', 'Preview how updates will be filed and undo moves. Disk health lists games stored twice, loose files and games whose files have gone.'],
    ['Search and filters', 'Find games by system, genre, or how they can be played. See which games are new, changed, or missing.'],
    ['Discover shelves', 'Browse curated and upcoming games, or add your own shelves and events.'],
    ['Systems and set progress', 'Browse your games by console. Compare your ROM set with DAT references added by an admin.'],
    ['Collections and reminders', 'Keep favorites, wishlists, and downloads together, and check upcoming releases and news.'],
    ['Store ownership records', 'Keep track of games you own through supported stores. Oneirodex does not download games from those stores.'],
    ['Related media and reference tools', 'Link related games, adaptations, and soundtracks. Check game details and DAT reports without downloading files.'],
    ['Languages and patches', 'Filter games by detected ROM language and find listed translation patches. Applying a patch keeps the original file safe.'],
    ['Game pages with history', 'See a timeline of each game, its age ratings, ProtonDB and Steam Deck ratings, and your own physical copies, with edition, condition and who borrowed it.'],
    ['Deals and feeds', 'Spot deep discounts and record-low prices on Discover, and share private RSS or JSON feeds of a shelf, your favorites or your wishlist.'],
    ['Optional downloads', 'Search indexers set up by your server admin and send approved requests to the household download client. This feature is optional.'],
  ]},
  play: { eyebrow: 'FOLLOW THE RIGHT PATH', title: 'Play & companion', items: [
    ['Play in your browser', 'Play supported systems when the required core and BIOS are ready. Cloud saves with history and restore, cheats, translation patches and a RetroAchievements panel are available for supported games.'],
    ['Desktop companion', 'Pair with a code, then install, launch, and update compatible PC games. Keep several servers, and queue commands for a computer that is offline.'],
    ['PC save sync', 'Sync a PC game&rsquo;s saves between computers through your server, which keeps the last 20 revisions. When both computers changed, you choose which to keep.'],
    ['Steam, Moonlight and Linux', 'Add installed games to Steam as shortcuts, publish them to Apollo or Sunshine for Moonlight, and run Windows builds on Linux through Proton or Wine.'],
    ['Handheld sync', 'muOS and KNULLI handhelds copy your favorites into their ROM folders and keep battery saves in step with browser play.'],
    ['Native ports and controllers', 'Install and launch native ports such as recompiled N64 games, set up gamepad-to-keyboard layouts, and install the runtimes a PC game ships.'],
    ['Download from your library', 'Download files from your home server when your library access allows it.'],
    ['Big Picture and VR', 'Play from the controller-friendly TV view or try the optional Quest app.'],
    ['Mods and profiles', 'Browse supported mods and check which loaders they need. Share setup profiles with others. The companion prepares files but does not install loaders.'],
    ['Know how each game can be played', 'Each game shows whether it is ready for browser play, the companion, or catalog access.'],
    ['Game details', 'Find versions, extras, save states, cheats, system information, and save locations on each game page.'],
    ['Front-end exports', 'Export library details for other front ends without moving your game files.'],
    ['Translation tools', 'Find listed patches and apply supported formats with the desktop companion. Live translation is an optional overlay and does not change the ROM.'],
    ['VR and controller browsing', 'Browse with a gamepad, Big Picture, or the VR hub. Each game shows whether it supports VR natively, through a community profile, or in flat play.'],
  ]},
  household: { eyebrow: 'MADE FOR THE PEOPLE AT HOME', title: 'Household', items: [
    ['Members and access', 'Invite people, choose their roles, set quotas and age limits for children, and control which libraries they can use.'],
    ['Spaces and chat', 'Create spaces for your household or invited guests. Chat includes presence, profiles, messages, reactions, and threads.'],
    ['Friends and activity', 'Add friends, see who is around, and catch up on what people at home have been playing.'],
    ['Voice and screen sharing', 'Set up the optional LiveKit service for voice chat and screen sharing.'],
    ['Themes and rooms', 'Pick a color theme, room style, icon pack, and fonts for your view, or walk through eight themed 3D library rooms.'],
    ['Onei&rsquo;s night city', 'A ten-chapter story the whole household shares. Library milestones move it on, with rain, fog and winter snow on idle screens and empty pages.'],
    ['Playtime and streaks', 'See a year-long play calendar with your current and longest streak, and add notes to recent sessions.'],
    ['Phone and TV layouts', 'Use touch-friendly controls on your phone or browse from the couch.'],
    ['Notifications and support', 'Keep up with mentions and invites, or send a problem to your household admin.'],
    ['Store ownership records', 'Link stores to keep track of games you own. Oneirodex does not download from stores or bypass DRM.'],
    ['Personal settings', 'Choose how games are sorted and displayed, along with your language, themes, icons, and room style.'],
  ]},
  admin: { eyebrow: 'RUN YOUR OWN HOUSEHOLD SERVER', title: 'Admin & operations', items: [
    ['Libraries and scans', 'Choose where your games are stored, start scans, follow their progress, and fix games that could not be matched.'],
    ['Members and invites', 'Manage accounts, roles, sign-up rules, invite links, and quotas.'],
    ['Server dashboard', 'Check services, the database, queues, companion status, available capacity, and logs.'],
    ['Settings and features', 'Set up integrations and turn on optional features. OpenID Connect is off until you enable it.'],
    ['Artwork and themes', 'Manage cover art, locally generated artwork, system details, uploaded themes, and defaults.'],
    ['Discover and announcements', 'Arrange shelves, pick featured games, schedule events, and post announcements.'],
    ['Emulation setup', 'Choose cores and BIOS files for each system. Browser play appears when the required pieces are ready.'],
    ['Help and support', 'Read the built-in admin guide, review member reports, and send them to the project issue tracker if it is connected.'],
    ['Game servers', 'List household game servers with status and join details, find servers on the network, and start or stop them through Docker.'],
    ['Lighting and hooks', 'Drive WLED, OpenRGB, Hyperion.ng or Home Assistant lights while a game plays, and run your own scripts on scans, downloads and play sessions.'],
    ['Optional integrations', 'Connect the metadata, notifications, identity, or download services you use. Some features send data outside your server, so they stay off until enabled.'],
    ['Devices and server resources', 'Check companion connections, service status, queues, server resources, and GPU details when supported.'],
    ['Access and safety', 'Set invite rules and library permissions, pause sign-in after failed tries, and optionally scan files for malware.'],
  ]},
}
const videoGrid = document.querySelector('#video-grid')
const videoPlayer = document.querySelector('#walkthrough-player')
const siteConfig = JSON.parse(document.querySelector('#demo-config').textContent)
const rawBase = 'https://raw.githubusercontent.com/cephyrixzyth/Oneirodex/' + siteConfig.productRevision + '/docs/media/video/howto/'
const mediaVersion = '20261118-1'
const siteThemes = [
  { id: 'default', name: 'Default (system)', accent: '#2fd67b', swatch: '#2fd67b', background: '#0b0d10' },
  { id: 'aurora', name: 'Arcade Neon', accent: '#22d3ee', swatch: '#22d3ee', background: '#071217' },
  { id: 'ember', name: 'Hot Cabinet', accent: '#f472b6', swatch: '#f472b6', background: '#160b12' },
  { id: 'violet', name: 'Modern Violet', accent: '#a78bfa', swatch: '#a78bfa', background: '#100d1b' },
  { id: 'forest', name: 'Vector Green', accent: '#4ade80', swatch: '#4ade80', background: '#09130d' },
  { id: 'ocean', name: 'Modern Ocean', accent: '#3b82f6', swatch: '#3b82f6', background: '#080f1b' },
  { id: 'rose', name: 'Modern Rose', accent: '#fb7185', swatch: '#fb7185', background: '#160c10' },
  { id: 'mono', name: 'Modern Mono', accent: '#94a3b8', swatch: '#94a3b8', background: '#101014' },
  { id: 'sunset', name: 'Coin Gold', accent: '#fbbf24', swatch: '#fbbf24', background: '#151108' },
  { id: 'ice', name: 'Modern Ice', accent: '#7dd3fc', swatch: '#7dd3fc', background: '#09121c' },
]
let videoData = []
let videoFilter = 'all'
let selectedVideoName = null
let screenIndex = 0
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

const themeOptions = document.querySelector('#theme-options')
const themePicker = document.querySelector('#theme-picker')
function updateFavicon(theme) {
  const favicon = document.querySelector('link[rel="icon"]')
  const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="15" fill="${theme.background}"/>
    <rect x=".75" y=".75" width="62.5" height="62.5" rx="14.25" fill="none" stroke="${theme.accent}" stroke-opacity=".3" stroke-width="1.5"/>
    <g fill="${theme.accent}">
      <rect x="12.4" y="17" width="3.2" height="30" rx="1.5"/><rect x="48.4" y="17" width="3.2" height="30" rx="1.5"/><rect x="12.4" y="44.4" width="39.2" height="3.2" rx="1.5"/>
      <rect x="19.5" y="26.5" width="4.6" height="17.7" rx="1.3" opacity=".78"/><rect x="25" y="22" width="5.4" height="22.2" rx="1.3"/><rect x="31.4" y="24.5" width="4.2" height="19.7" rx="1.3" opacity=".58"/><rect x="36.6" y="20.5" width="5" height="23.7" rx="1.3"/><rect x="42.2" y="23.5" width="4.8" height="20.7" rx="1.3" opacity=".72" transform="rotate(-13 44.6 44.2)"/>
    </g>
  </svg>`
  favicon.href = `data:image/svg+xml,${encodeURIComponent(faviconSvg)}`
}
function applySiteTheme(themeId) {
  const theme = siteThemes.find((item) => item.id === themeId) || siteThemes[0]
  document.documentElement.dataset.siteTheme = theme.id
  document.querySelector('#current-theme-name').textContent = theme.name.replace(' (system)', '')
  document.querySelector('#current-theme-swatch').style.setProperty('--theme-swatch', theme.swatch)
  document.querySelector('meta[name="theme-color"]').content = theme.background
  updateFavicon(theme)
  themeOptions.querySelectorAll('[data-theme-option]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.themeOption === theme.id))
  })
  try { localStorage.setItem('oneirodex-site-theme', theme.id) } catch {}
}
themeOptions.innerHTML = siteThemes.map((theme) => `<button type="button" class="theme-option" data-theme-option="${theme.id}" aria-pressed="false"><span class="theme-swatch" style="--theme-swatch:${theme.swatch}" aria-hidden="true"></span><span>${theme.name}</span></button>`).join('')
themeOptions.addEventListener('click', (event) => {
  const button = event.target.closest('[data-theme-option]')
  if (!button) return
  applySiteTheme(button.dataset.themeOption)
  themePicker.open = false
})
applySiteTheme(document.documentElement.dataset.siteTheme)

function switchScreen(nextIndex, focusTab = false) {
  screenIndex = (nextIndex + screenList.length) % screenList.length
  const screen = screenList[screenIndex]
  const image = document.querySelector('#screen-image')
  const panel = document.querySelector('#viewer-panel')
  image.src = 'assets/screenshots/' + screen.src
  image.alt = screen.alt
  document.querySelector('#screen-caption').textContent = screen.title + ' · ' + screen.caption
  document.querySelector('#screen-count').textContent = (screenIndex + 1) + ' / ' + screenList.length
  for (const tab of document.querySelectorAll('.viewer-tabs [role=tab]')) {
    const active = tab.dataset.screen === screen.key
    tab.setAttribute('aria-selected', String(active))
    tab.tabIndex = active ? 0 : -1
    if (active) {
      panel.setAttribute('aria-labelledby', tab.id)
      if (focusTab) tab.focus()
    }
  }
}
document.querySelectorAll('.viewer-tabs [role=tab]').forEach((tab) => {
  tab.addEventListener('click', () => switchScreen(screenList.findIndex((screen) => screen.key === tab.dataset.screen)))
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? screenList.length - 1 : screenIndex + (event.key === 'ArrowRight' ? 1 : -1)
    switchScreen(index, true)
  })
})
document.querySelector('#prev-screen').addEventListener('click', () => switchScreen(screenIndex - 1))
document.querySelector('#next-screen').addEventListener('click', () => switchScreen(screenIndex + 1))

function renderFeatureGroup(groupName) {
  const group = featureGroups[groupName] || featureGroups.library
  const target = document.querySelector('#feature-content')
  target.innerHTML = `<div class="feature-content-head"><div><span>${group.eyebrow}</span><h3>${group.title}</h3></div><span>${String(group.items.length).padStart(2, '0')} CAPABILITIES</span></div><div class="feature-list">${group.items.map(([title, desc]) => `<article class="feature-item"><h4>${title}</h4><p>${desc}</p></article>`).join('')}</div>`
  document.querySelectorAll('[data-feature-group]').forEach((button) => {
    const selected = button.dataset.featureGroup === groupName
    button.setAttribute('aria-selected', String(selected))
    button.tabIndex = selected ? 0 : -1
    if (selected) target.setAttribute('aria-labelledby',button.id)
  })
}
document.querySelectorAll('[data-feature-group]').forEach((button) => button.addEventListener('click', () => renderFeatureGroup(button.dataset.featureGroup)))
document.querySelectorAll('[data-feature-group]').forEach((button) => button.addEventListener('keydown', (event) => {
  const horizontal = narrowFeatureList.matches
  const forward = horizontal ? 'ArrowRight' : 'ArrowDown'
  const back = horizontal ? 'ArrowLeft' : 'ArrowUp'
  if (![forward, back, 'Home', 'End'].includes(event.key)) return
  event.preventDefault()
  const buttons = [...document.querySelectorAll('[data-feature-group]')]
  let next = (buttons.indexOf(button) + (event.key === forward ? 1 : -1) + buttons.length) % buttons.length
  if (event.key === 'Home') next = 0
  if (event.key === 'End') next = buttons.length - 1
  buttons[next].click()
  buttons[next].focus()
}))
const narrowFeatureList = matchMedia('(max-width: 700px)')
function updateOrientation() {
  document.querySelector('.feature-nav').setAttribute('aria-orientation', narrowFeatureList.matches ? 'horizontal' : 'vertical')
}
narrowFeatureList.addEventListener('change', updateOrientation)
updateOrientation()
const search = document.querySelector('#video-search')
const stage = document.querySelector('.video-stage')
const mediaNotice = document.querySelector('#media-notice')
const guide = document.querySelector('#clip-guide')
const status = document.querySelector('#clip-status')
const queueButton = document.querySelector('#queue-add')
const queueList = document.querySelector('#queue-list')
const queueStatus = document.querySelector('#queue-status')
const params = () => new URL(location.href).searchParams
const guideUrl = path => 'https://github.com/cephyrixzyth/Oneirodex/blob/' + siteConfig.productRevision + '/' + path
let queue = []

function element(tag, text, className) {
  const node = document.createElement(tag)
  node.textContent = text
  if (className) node.className = className
  return node
}
function action(label, callback) {
  const button = element('button', label)
  button.type = 'button'
  button.addEventListener('click', callback)
  return button
}
function formatDuration(seconds) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
}
function clearSelection() {
  selectedVideoName = null
  videoPlayer.pause()
  videoPlayer.removeAttribute('src')
  videoPlayer.replaceChildren()
  videoPlayer.load()
  stage.hidden = true
}
function setSelectedVideo(clip, autoplay = false) {
  if (selectedVideoName !== clip.name) {
    selectedVideoName = clip.name
    mediaNotice.hidden = true
    videoPlayer.pause()
    videoPlayer.poster = 'assets/posters/poster-' + clip.name + '.png'
    videoPlayer.src = rawBase + clip.file
    const track = document.createElement('track')
    Object.assign(track, {kind:'captions', src:'assets/captions/' + clip.vtt, srclang:'en', label:'English', default:true})
    videoPlayer.replaceChildren(track)
    videoPlayer.load()
    document.querySelector('#current-video-kicker').textContent = clip.kicker
    document.querySelector('#current-video-title').textContent = clip.title
    document.querySelector('#current-video-description').textContent = clip.blurb
    guide.href = guideUrl(clip.guide)
    const transcript = document.querySelector('#clip-transcript div')
    transcript.replaceChildren(...clip.transcript.map(line => element('p', line)))
  }
  stage.hidden = false
  if (autoplay) {
    videoPlayer.play().catch(error => {
      if (selectedVideoName === clip.name && error.name !== 'AbortError') showMediaNotice()
    })
  }
  for (const choice of videoGrid.querySelectorAll('[data-play-clip]')) {
    const selected = choice.dataset.playClip === selectedVideoName
    choice.classList.toggle('is-selected', selected)
    choice.setAttribute('aria-pressed', String(selected))
  }
  updateQueueButton()
}
function showMediaNotice() {
  if (!selectedVideoName) return
  mediaNotice.textContent = 'If the movie cannot play, read its transcript or open the written guide below.'
  mediaNotice.hidden = false
}
videoPlayer.addEventListener('error', showMediaNotice)

function setFilter(value) {
  videoFilter = value
  for (const button of document.querySelectorAll('[data-video-filter]')) {
    const selected = button.dataset.videoFilter === value
    button.classList.toggle('selected', selected)
    button.setAttribute('aria-pressed', String(selected))
  }
}
function chooseClip(key, autoplay = false) {
  const clip = videoData.find(item => item.name === key)
  if (!clip) return
  if (!Array.from(videoGrid.querySelectorAll('[data-play-clip]')).some(button => button.dataset.playClip === key)) {
    setFilter('all')
    search.value = ''
    renderVideos(clip)
  }
  setSelectedVideo(clip, autoplay)
  const url = new URL(location.href)
  if (url.searchParams.get('clip') !== key || url.hash !== '#watch') {
    url.searchParams.set('clip', key)
    url.hash = 'watch'
    history.pushState(null, '', url)
  }
  status.textContent = 'Selected ' + clip.title
}
function renderVideos(preferred) {
  if (!videoData.length) return
  const query = search.value.trim().toLowerCase()
  const visible = videoData.filter(clip => (videoFilter === 'all' || clip.kicker === videoFilter) &&
    (clip.title + ' ' + clip.blurb + ' ' + clip.kicker).toLowerCase().includes(query))
  videoGrid.replaceChildren()
  if (!visible.length) {
    clearSelection()
    const reset = action('Clear filters', () => {
      setFilter('all')
      search.value = ''
      renderVideos()
      search.focus()
    })
    videoGrid.append(element('p', 'No walkthroughs match these filters.', 'empty-videos'), reset)
  } else {
    for (const clip of visible) {
      const button = element('button', '', 'video-choice')
      button.type = 'button'
      button.dataset.playClip = clip.name
      const meta = element('span', '', 'video-choice-meta')
      meta.append(element('span', clip.kicker), element('span', formatDuration(clip.seconds)))
      button.append(element('span', clip.title, 'video-choice-title'), meta)
      videoGrid.append(button)
    }
    setSelectedVideo(preferred || visible.find(clip => clip.name === selectedVideoName) || visible[0])
  }
  document.querySelector('#video-total').textContent = videoData.length
  status.textContent = visible.length + ' walkthroughs. ' + (selectedVideoName ? 'Selected ' + document.querySelector('#current-video-title').textContent : '')
}

function restoreSelection() {
  if (!videoData.length) return
  const key = params().get('clip')
  const clip = videoData.find(item => item.name === key)
  setFilter('all')
  search.value = ''
  renderVideos(clip || videoData[0])
  const missing = document.querySelector('#shared-notice')
  missing.hidden = !key || Boolean(clip)
  if (!missing.hidden) missing.textContent = 'This shared walkthrough is unavailable. Showing the overview.'
}
function validCatalog(records) {
  if (!Array.isArray(records) || !records.length) return false
  const keys = new Set()
  return records.every(clip => {
    if (!clip || !/^[a-z0-9-]+$/.test(clip.name) || keys.has(clip.name)) return false
    keys.add(clip.name)
    return typeof clip.title === 'string' && typeof clip.blurb === 'string' &&
      ['Overview', 'Admins', 'Members'].includes(clip.kicker) && Number.isInteger(clip.seconds) && clip.seconds > 0 &&
      /^[\w-]+\.mp4$/.test(clip.file) && /^[\w-]+\.vtt$/.test(clip.vtt) && /^docs\/[\w/-]+\.md$/.test(clip.guide) &&
      Array.isArray(clip.transcript) && clip.transcript.length && clip.transcript.every(line => typeof line === 'string')
  })
}
async function loadVideos() {
  try {
    const response = await fetch('assets/videos.json?v=' + mediaVersion)
    if (!response.ok) throw new Error('Walkthrough index unavailable')
    const records = await response.json()
    if (!validCatalog(records)) throw new Error('Incomplete walkthrough index')
    videoData = records
    restoreSelection()
    document.querySelector('.tour-queue').hidden = false
    restoreQueue()
  } catch {
    clearSelection()
    videoData = []
    document.querySelector('.tour-queue').hidden = true
    const fallback = element('a', 'Read the getting started guide')
    fallback.href = guideUrl('docs/user/getting-started.md')
    videoGrid.replaceChildren(element('p', 'Walkthroughs are temporarily unavailable.'), fallback, action('Retry loading walkthroughs', loadVideos))
    status.textContent = 'Walkthroughs are unavailable.'
  }
}
search.addEventListener('input', () => renderVideos())
for (const button of document.querySelectorAll('[data-video-filter]')) {
  button.addEventListener('click', () => {
    setFilter(button.dataset.videoFilter)
    renderVideos()
  })
}
videoGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-play-clip]')
  if (button) chooseClip(button.dataset.playClip, true)
})
window.addEventListener('popstate', () => {restoreSelection(); restoreQueue()})

function updateQueueButton() {
  const added = queue.includes(selectedVideoName)
  queueButton.textContent = added ? 'Added to tour queue' : 'Add to tour queue'
  queueButton.disabled = added || queue.length >= 3
}
function restoreQueue() {
  const keysFromUrl = params().get('queue')
  let wanted = []
  if (keysFromUrl !== null) {
    wanted = keysFromUrl.split(',').filter(Boolean)
  } else {
    try {wanted = JSON.parse(localStorage.getItem('oneirodex-tour-queue') || '[]')} catch {}
  }
  if (!Array.isArray(wanted)) wanted = []
  const unique = [...new Set(wanted.filter(value => typeof value === 'string'))]
  const retired = unique.filter(key => !videoData.some(clip => clip.name === key))
  queue = unique.filter(key => !retired.includes(key)).slice(0, 3)
  queueStatus.textContent = retired.length ? 'Unavailable walkthroughs omitted: ' + retired.join(', ') : ''
  renderQueue()
}
function saveQueue(focusClip) {
  try {localStorage.setItem('oneirodex-tour-queue', JSON.stringify(queue))} catch {}
  const url = new URL(location.href)
  if (url.searchParams.has('queue')) {
    url.searchParams.set('queue', queue.join(','))
    history.replaceState(null, '', url)
  }
  renderQueue()
  if (focusClip) {
    const focusTarget = Array.from(queueList.querySelectorAll('button[data-queue-clip]')).find(button => button.dataset.queueClip === focusClip)
    const target = focusTarget || queueButton
    target.focus()
  }
}
function renderQueue() {
  queueList.replaceChildren()
  let total = 0
  queue.forEach((key, i) => {
    const clip = videoData.find(record => record.name === key)
    if (!clip) return
    total += clip.seconds
    const row = document.createElement('li')
    const play = action('Play ' + clip.title, () => chooseClip(key, true))
    play.dataset.queueClip = key
    const link = element('a', 'Written guide')
    link.href = guideUrl(clip.guide)
    row.append(play, element('span', formatDuration(clip.seconds)), link)
    for (const [direction, offset] of [['up', -1], ['down', 1]]) {
      const other = i + offset
      if (other < 0 || other >= queue.length) continue
      const move = action('Move ' + direction, () => {
        const displaced = queue[other]
        queue[other] = key
        queue[i] = displaced
        saveQueue(key)
      })
      move.setAttribute('aria-label', 'Move ' + clip.title + ' ' + direction)
      row.append(move)
    }
    const remove = action('Remove', () => {
      queue.splice(i, 1)
      saveQueue(queue[i] || queue[i - 1] || key)
      queueStatus.textContent = 'Removed ' + clip.title
    })
    remove.setAttribute('aria-label', 'Remove ' + clip.title)
    row.append(remove)
    queueList.append(row)
  })
  document.querySelector('#queue-summary').textContent = queue.length ? queue.length + ' of 3 walkthroughs · ' + formatDuration(total) : 'Choose up to three walkthroughs.'
  const share = document.querySelector('#queue-share')
  const url = new URL(location.href)
  url.searchParams.set('queue', queue.join(','))
  url.hash = 'watch'
  share.href = url
  share.hidden = queue.length === 0
  updateQueueButton()
}
queueButton.addEventListener('click', () => {
  if (!selectedVideoName || queue.includes(selectedVideoName) || queue.length >= 3) return
  queue.push(selectedVideoName)
  saveQueue(selectedVideoName)
  queueStatus.textContent = 'Added ' + document.querySelector('#current-video-title').textContent
})

const navButton = document.querySelector('.nav-toggle')
const nav = document.querySelector('#site-nav')
function setMenu(open) {
  navButton.setAttribute('aria-expanded', String(open))
  navButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
  nav.classList.toggle('open', open)
}
navButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')))
nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false) })
matchMedia('(max-width:700px)').addEventListener('change', () => setMenu(false))
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  if (themePicker.open) {
    themePicker.open = false
    themePicker.querySelector('summary').focus()
  } else if (nav.classList.contains('open')) {
    setMenu(false)
    navButton.focus()
  }
})
document.querySelector('#year').textContent = new Date().getFullYear()
const demoConfig = siteConfig
if (demoConfig.liveDemoUrl) {
  const demoButton = document.querySelector('#live-demo-button')
  demoButton.href = demoConfig.liveDemoUrl
  demoButton.target = '_blank'
  demoButton.rel = 'noreferrer'
  demoButton.innerHTML = 'Launch the live demo <span aria-hidden="true">↗</span>'
  document.querySelector('#demo-entry-description').textContent = 'Explore the live Oneirodex service in a separate, isolated demo environment. It uses sample data and stays separate from household libraries.'
  document.querySelector('#demo-status-label').textContent = 'Live demo instance'
  document.querySelector('#nav-demo-link').href = demoConfig.liveDemoUrl
  document.querySelector('#nav-demo-link').target = '_blank'
  document.querySelector('#nav-demo-link').rel = 'noreferrer'
}
if (!reduceMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-reveal')
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return
    entry.target.classList.add('is-visible')
    observer.unobserve(entry.target)
  }), { threshold: .1 })
  document.querySelectorAll('.reveal').forEach((item) => observer.observe(item))
} else document.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'))
renderFeatureGroup('library')
loadVideos()
