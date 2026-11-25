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
    restoreQueue()
  } catch {
    clearSelection()
    videoData = []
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
    ;(focusTarget || queueButton).focus()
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
        ;[queue[i], queue[other]] = [queue[other], queue[i]]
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
