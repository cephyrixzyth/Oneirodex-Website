const form = document.querySelector('form')
const guide = document.querySelector('#play-guide')
const docs = new URL('.', guide.href)
const host = {
  computer: 'Your computer runs the server and needs read access to the game folder you intend to scan.',
  server: 'Keep the server running on the home machine with access to the game folder. Connect other household devices to that server.'
}
const browse = {
  host: 'Open the member library on the host computer and inspect a title.',
  client: 'Open the member library on your computer or phone using the host’s address, then sign in to the household.',
  tv: 'Use a supported browser or a connected lounge computer to open Big Picture. Check controls and input support on the actual device.'
}
const play = {
  browse: ['Inspect the title’s browser-play action, required core and BIOS on this installation.', 'Browser play guide', 'browser-play.md'],
  host: ['Install and pair the desktop companion on the same computer as the server. Check the selected title’s available launch path.', 'Desktop companion guide', 'desktop-companion.md'],
  other: ['Install the desktop companion on the computer that will launch the game, then pair it with the household server.', 'Desktop companion guide', 'desktop-companion.md'],
  catalog: ['Browse the record and its metadata. A catalog entry alone does not establish a playable version.', 'Library and systems guide', 'library-and-systems.md']
}
function update() {
  document.querySelector('#host-copy').textContent = host[form.querySelector('#host').value]
  document.querySelector('#browse-copy').textContent = browse[form.querySelector('#browse').value]
  const [copy, label, file] = play[form.querySelector('#play').value]
  document.querySelector('#play-copy').textContent = copy
  guide.textContent = label
  guide.href = new URL(file, docs)
}
form.hidden = false
form.addEventListener('change', update)
update()
