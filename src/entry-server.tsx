import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from '@/App'
import {
  getCanonicalUrl,
  getPageMeta,
  getStructuredData,
  PAGES,
  SITE_ORIGIN,
} from '@/data/seo'
import { SCREENSHOTS } from '@/data/site'

/** Used by scripts/prerender.mjs at build time. Never shipped to the browser. */

export const paths = Object.keys(PAGES)

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

function renderHead(pathname: string) {
  const { title, description, noindex } = getPageMeta(pathname)
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  ]

  if (noindex) {
    tags.push('<meta name="robots" content="noindex" />')
    return tags.join('\n    ')
  }

  const url = getCanonicalUrl(pathname)
  const image = `${SITE_ORIGIN}/art/og.jpg`
  tags.push(
    '<meta name="robots" content="index, follow, max-image-preview:large" />',
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Pro Wrestling Tycoon" />',
    '<meta property="og:locale" content="en_US" />',
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Pro Wrestling Tycoon logo over a packed arena" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  )

  if (pathname === '/') {
    const json = JSON.stringify(getStructuredData()).replaceAll('<', '\\u003c')
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }

  return tags.join('\n    ')
}

export function render(pathname: string) {
  return {
    head: renderHead(pathname),
    html: renderToString(
      <StrictMode>
        <StaticRouter location={pathname}>
          <AppRoutes />
        </StaticRouter>
      </StrictMode>,
    ),
  }
}

export function renderSitemap() {
  const images = SCREENSHOTS.map(
    (shot) =>
      `    <image:image><image:loc>${SITE_ORIGIN}/screenshots/${shot.id}.webp</image:loc></image:image>`,
  ).join('\n')
  const urls = paths.map(
    (path) =>
      `  <url>\n    <loc>${getCanonicalUrl(path)}</loc>\n${path === '/' ? `${images}\n` : ''}  </url>`,
  )

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`
}
