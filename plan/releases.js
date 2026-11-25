const form = document.querySelector('form')
const start = form.querySelector('#from')
const end = form.querySelector('#to')
const title = document.querySelector('#range')
function compare() {
  const changed = start.selectedIndex < end.selectedIndex
  title.textContent = changed ? 'Changes from ' + start.value + ' to ' + end.value : 'Choose a target release newer than the starting release.'
  for (const article of document.querySelectorAll('[data-version]')) {
    const index = Array.from(start.options).findIndex(option => option.value === article.dataset.version)
    article.hidden = !changed || index <= start.selectedIndex || index > end.selectedIndex
  }
}
form.hidden = false
form.addEventListener('change', compare)
compare()
