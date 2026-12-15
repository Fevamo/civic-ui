// Small path-based router. The playground needs six route shapes, not a
// router dependency, so this is a reactive path plus one click handler that
// lets ordinary <a href> links navigate client-side.
import { computed, ref } from 'vue'

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

function currentPath() {
  const path = window.location.pathname.slice(BASE.length) || '/'
  return path.replace(/\/+$/, '') || '/'
}

// The query string without its `?`, kept apart from the path so route
// matching stays a plain string comparison. Only /search uses it.
function currentQuery() {
  return window.location.search.replace(/^\?/, '')
}

export const path = ref(typeof window === 'undefined' ? '/' : currentPath())
export const query = ref(typeof window === 'undefined' ? '' : currentQuery())

export const route = computed(() => {
  const p = path.value
  if (p === '/') return { name: 'home', path: p }
  if (p === '/components') return { name: 'catalog', kind: 'component', path: p }
  if (p === '/sections') return { name: 'catalog', kind: 'section', path: p }
  if (p === '/docs') return { name: 'docs', path: p }
  if (p === '/search') return { name: 'search', path: p }

  const detail = p.match(/^\/(components|sections)\/([\w-]+)$/)
  if (detail) {
    return {
      name: 'detail',
      kind: detail[1] === 'sections' ? 'section' : 'component',
      slug: detail[2],
      path: p
    }
  }

  const doc = p.match(/^\/docs\/([\w-]+)$/)
  if (doc) return { name: 'doc', slug: doc[1], path: p }

  const demo = p.match(/^\/demo\/([\w-]+)$/)
  if (demo) return { name: 'demo', slug: demo[1], path: p }

  return { name: 'not-found', path: p }
})

export function navigate(to) {
  const [target, search = ''] = to.split('?')
  const next = target.replace(/\/+$/, '') || '/'
  if (next !== path.value || search !== query.value) {
    window.history.pushState(null, '', BASE + next + (search ? `?${search}` : ''))
    path.value = next
    query.value = search
    window.scrollTo(0, 0)
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    path.value = currentPath()
    query.value = currentQuery()
    window.scrollTo(0, 0)
  })

  // Client-side navigation for catalog and guide routes. Links to any other
  // path (including the placeholder href="#" used in examples) are left to
  // the browser or ignored, so a demo can never hijack the playground.
  window.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const link = event.target.closest?.('a[href]')
    if (!link || link.target || link.hasAttribute('download')) return

    const href = link.getAttribute('href')
    if (href === '#') {
      event.preventDefault()
      return
    }
    if (!href.startsWith('/') || href.startsWith('//')) return

    const url = new URL(href, window.location.origin)
    if (!/^(\/(components|sections|docs)(\/[\w-]+)?|\/search|\/)$/.test(url.pathname)) return

    event.preventDefault()
    navigate(url.pathname + url.search)
    const target = url.hash && document.getElementById(url.hash.slice(1))
    if (target) target.scrollIntoView()
  })
}
