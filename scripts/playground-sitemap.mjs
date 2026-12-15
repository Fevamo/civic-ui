// robots.txt and sitemap.xml for the published playground.
//
// The site is a single-page app: every route is served by the same
// index.html, so a crawler only learns the full page list from the sitemap.
// It is generated from the catalog and the guide list, so a new component or
// guide is listed without an edit here.
import { collectComponents } from './component-index.mjs'
import { guides } from '../playground/src/data/guides.js'

export const SITE = 'https://civic.fevamo.de'

export function playgroundSitemap() {
  return {
    name: 'civic-ui:playground-sitemap',
    apply: 'build',
    generateBundle() {
      const { info } = collectComponents()
      const routes = [
        '/',
        '/components',
        '/sections',
        '/docs',
        '/search',
        ...info
          .filter((component) => component.exported)
          .map((component) =>
            component.group === 'sections' ? `/sections/${component.name}` : `/components/${component.name}`
          ),
        ...guides.map((guide) => `/docs/${guide.slug}`)
      ]

      const urls = routes
        .map((route) => `  <url>\n    <loc>${SITE}${route}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`)
        .join('\n')

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
      })
    }
  }
}
