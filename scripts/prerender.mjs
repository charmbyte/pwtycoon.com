/**
 * Writes finished HTML for every page so search engines and link previews can
 * read the site without running JavaScript. Runs after both Vite builds.
 */
import { readFile, rm, writeFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const dist = new URL('dist/', root)
const serverDir = new URL('dist-ssr/', root)

const { paths, render, renderSitemap } = await import(
  new URL('entry-server.js', serverDir).href
)
const template = await readFile(new URL('index.html', dist), 'utf8')

for (const marker of ['<!--app-head-->', '<!--app-html-->']) {
  if (!template.includes(marker)) throw new Error(`index.html needs ${marker}`)
}

/**
 * @param {string} pathname Route to render
 * @param {string} file Output file inside dist/
 */
async function writePage(pathname, file) {
  const { head, html } = render(pathname)
  await writeFile(
    new URL(file, dist),
    template
      .replace('<!--app-head-->', () => head)
      .replace('<!--app-html-->', () => html),
  )
  console.log(`prerendered ${pathname} -> dist/${file}`)
}

for (const path of paths) {
  // GitHub Pages serves privacy.html at /privacy with a 200 status.
  await writePage(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
}

// GitHub Pages serves 404.html, with a 404 status, for unknown paths.
await writePage('/404', '404.html')
await writeFile(new URL('sitemap.xml', dist), renderSitemap())
await rm(serverDir, { recursive: true })
