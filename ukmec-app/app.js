import { UKMEC_METHODS, UKMEC_CONDITIONS } from './data/ukmec-data.js'

function debounce(fn, wait = 200) {
  let timeoutId = null
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), wait)
  }
}

function normalize(text) {
  return (text || '')
    .toString()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{Letter}\p{Number}\s]/gu, ' ')
}

function matchesCondition(condition, query) {
  if (!query) return true
  const hay = normalize([
    condition.name,
    ...(condition.synonyms || []),
    condition.notes || ''
  ].join(' '))
  const needles = normalize(query).split(/\s+/).filter(Boolean)
  return needles.every(n => hay.includes(n))
}

function countMatches(condition, query) {
  if (!query) return 0
  const hay = normalize([
    condition.name,
    ...(condition.synonyms || []),
    condition.notes || ''
  ].join(' '))
  return normalize(query).split(/\s+/).filter(Boolean).reduce((sum, n) => sum + (hay.includes(n) ? 1 : 0), 0)
}

const state = {
  query: new URLSearchParams(location.search).get('q') || '',
  selectedMethodIds: new Set(
    (new URLSearchParams(location.search).get('m') || '')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
  ),
  get activeMethods() {
    if (this.selectedMethodIds.size === 0) return UKMEC_METHODS
    return UKMEC_METHODS.filter(m => this.selectedMethodIds.has(m.id))
  }
}

// Theme toggle
const root = document.documentElement
const themePref = localStorage.getItem('theme')
if (themePref) {
  root.classList.toggle('dark', themePref === 'dark')
} else {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  root.classList.toggle('dark', prefersDark)
}

document.getElementById('themeToggle').addEventListener('click', () => {
  root.classList.toggle('dark')
  localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light')
})

// Search
const searchInput = document.getElementById('search')
const clearSearchBtn = document.getElementById('clearSearch')
searchInput.value = state.query

searchInput.addEventListener('input', debounce((e) => {
  state.query = e.target.value
  updateUrl()
  render()
}, 150))

clearSearchBtn.addEventListener('click', () => {
  state.query = ''
  searchInput.value = ''
  updateUrl()
  render()
})

// Methods
const methodChipsEl = document.getElementById('methodChips')
document.getElementById('methodsReset').addEventListener('click', () => {
  state.selectedMethodIds.clear()
  updateUrl()
  render()
})

function renderMethodChips() {
  methodChipsEl.innerHTML = ''
  for (const method of UKMEC_METHODS) {
    const isActive = state.selectedMethodIds.has(method.id)
    const btn = document.createElement('button')
    btn.className = [
      'px-3 py-1.5 rounded-full border text-sm transition',
      isActive
        ? method.activeClasses
        : 'border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
    ].join(' ')
    btn.textContent = method.short
    btn.title = method.name
    btn.setAttribute('aria-pressed', String(isActive))
    btn.addEventListener('click', () => {
      if (isActive) state.selectedMethodIds.delete(method.id)
      else state.selectedMethodIds.add(method.id)
      updateUrl()
      renderMethodChips()
      render()
    })
    methodChipsEl.appendChild(btn)
  }
}

function updateUrl() {
  const params = new URLSearchParams()
  if (state.query) params.set('q', state.query)
  if (state.selectedMethodIds.size > 0) params.set('m', Array.from(state.selectedMethodIds).join(','))
  const newUrl = `${location.pathname}${params.toString() ? `?${params.toString()}` : ''}`
  history.replaceState(null, '', newUrl)
}

// Results
const resultsEl = document.getElementById('results')
const resultCountEl = document.getElementById('resultCount')

function render() {
  const filtered = UKMEC_CONDITIONS
    .filter(c => matchesCondition(c, state.query))
    .sort((a, b) => {
      // Primary: number of search term matches desc
      const diffMatch = countMatches(b, state.query) - countMatches(a, state.query)
      if (diffMatch !== 0) return diffMatch
      // Secondary: alphabetical
      return a.name.localeCompare(b.name)
    })

  resultCountEl.textContent = `${filtered.length} item${filtered.length === 1 ? '' : 's'}`
  resultsEl.innerHTML = ''

  for (const condition of filtered) {
    const card = document.createElement('article')
    card.className = 'group rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 hover:shadow-soft transition cursor-pointer fade-in'

    const title = document.createElement('div')
    title.className = 'font-medium mb-2'
    title.textContent = condition.name
    card.appendChild(title)

    const badges = document.createElement('div')
    badges.className = 'flex flex-wrap gap-2'

    for (const method of state.activeMethods) {
      const cat = condition.categories[method.id]
      if (!cat) continue
      const badge = document.createElement('div')
      badge.className = `inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs ${categoryClasses(cat.category)} ${method.badgeClasses}`
      badge.innerHTML = `<span class="font-semibold">${method.short}</span> <span class="opacity-80">${cat.category}</span>`
      badge.title = cat.summary || ''
      badges.appendChild(badge)
    }

    card.appendChild(badges)

    card.addEventListener('click', () => openDetail(condition))
    resultsEl.appendChild(card)
  }
}

function categoryClasses(cat) {
  switch (String(cat)) {
    case '1': return 'border-green-200 bg-green-50 text-green-800 dark:border-green-900/40 dark:bg-green-900/20 dark:text-green-300'
    case '2': return 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/40 dark:bg-amber-900/20 dark:text-amber-300'
    case '3': return 'border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-900/40 dark:bg-orange-900/20 dark:text-orange-300'
    case '4': return 'border-red-200 bg-red-50 text-red-800 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-300'
    default: return 'border-gray-200 bg-gray-50 text-gray-700 dark:border-gray-800 dark:bg-gray-800 dark:text-gray-300'
  }
}

// Detail drawer
const drawer = document.getElementById('detailDrawer')
const detailTitle = document.getElementById('detailTitle')
const detailContent = document.getElementById('detailContent')

function openDetail(condition) {
  detailTitle.textContent = condition.name
  detailContent.innerHTML = ''

  // Notes
  if (condition.notes) {
    const notes = document.createElement('div')
    notes.className = 'text-sm text-gray-600 dark:text-gray-400'
    notes.textContent = condition.notes
    detailContent.appendChild(notes)
  }

  // Categories table
  const list = document.createElement('div')
  list.className = 'space-y-2'
  for (const method of UKMEC_METHODS) {
    const cat = condition.categories[method.id]
    if (!cat) continue
    const row = document.createElement('div')
    row.className = 'rounded-lg border border-gray-200 dark:border-gray-800 p-3'
    row.innerHTML = `
      <div class="flex items-center justify-between mb-1">
        <div class="font-medium">${method.name}</div>
        <div class="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs ${categoryClasses(cat.category)} ${method.badgeClasses}">
          <span class="font-semibold">${method.short}</span>
          <span class="opacity-80">${cat.category}</span>
        </div>
      </div>
      ${cat.summary ? `<div class="text-sm text-gray-600 dark:text-gray-400">${cat.summary}</div>` : ''}
      ${cat.clarifications ? `<div class="mt-2 text-xs text-gray-500 dark:text-gray-400">${cat.clarifications}</div>` : ''}
    `
    list.appendChild(row)
  }
  detailContent.appendChild(list)

  drawer.classList.remove('hidden')
}

for (const el of drawer.querySelectorAll('[data-close]')) {
  el.addEventListener('click', () => drawer.classList.add('hidden'))
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') drawer.classList.add('hidden')
})

// Initial render
renderMethodChips()
render()