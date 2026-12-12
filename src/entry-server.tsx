import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import AuthProvider from './components/AuthProvider'
import { pages, SITE_URL, type PageMeta } from './data/seo'

/*
 * Build-time entry (see scripts/prerender.js): renders every page to HTML so
 * search engines and slow phones get the content before any JavaScript runs.
 * The browser then picks it up in main.tsx.
 */

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const pageUrl = (page: PageMeta) => SITE_URL + (page.path === '/' ? '/' : `${page.path}/`)

function seoHead(page: PageMeta): string {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${pageUrl(page)}" />`,
    page.noindex ? '<meta name="robots" content="noindex" />' : '',
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Practice Hangul" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${pageUrl(page)}" />`,
    `<meta property="og:image" content="${SITE_URL}/og-image.png" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ]
    .filter(Boolean)
    .join('\n    ')
}

export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </StaticRouter>
    </StrictMode>,
  )
}

export interface OutputFile {
  /** Relative to the build folder */
  file: string
  content: string
}

/**
 * Every page as its own HTML file, plus a 404 fallback and the sitemap,
 * made from the built index.html.
 */
export function prerender(template: string): OutputFile[] {
  if (!template.includes('<div id="root"></div>') || !template.includes('seo:start')) {
    throw new Error('index.html is missing the empty #root or the seo:start marker')
  }
  const html = (page: PageMeta, body: string) =>
    template
      .replace(/<!-- seo:start[\s\S]*?seo:end -->/, () => seoHead(page))
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)

  const files: OutputFile[] = pages.map((page) => ({
    file: page.path === '/' ? 'index.html' : `${page.path.slice(1)}/index.html`,
    // Personal pages (noindex) depend on this device, so the browser draws them
    content: html(page, page.noindex ? '' : render(page.path)),
  }))

  // GitHub Pages serves this for unknown paths; the app sends them on
  files.push({ file: '404.html', content: html({ ...pages[0], noindex: true }, '') })

  const urls = pages
    .filter((p) => !p.noindex)
    .map((p) => `  <url><loc>${pageUrl(p)}</loc></url>`)
  files.push({
    file: 'sitemap.xml',
    content: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  })
  return files
}
