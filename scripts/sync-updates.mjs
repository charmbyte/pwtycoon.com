/**
 * Syncs the home page's Updates section with the update notes on Steam.
 * Run with `pnpm sync:updates`, then review and commit src/data/updates.json.
 *
 * Versions already in the file keep their copy, so titles and items can be
 * edited by hand. Delete an entry and run this again to rebuild it from Steam.
 */
import { readFile, writeFile } from 'node:fs/promises'

const APP_ID = 5039120
const MAX_UPDATES = 3
const MAX_ITEMS = 5
/** Sections of the notes, in the order they fill an update's items. */
const SECTIONS = ['Added', 'Changed', 'Fixed']

const file = new URL('../src/data/updates.json', import.meta.url)
const newsUrl =
  'https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/' +
  `?appid=${APP_ID}&feeds=steam_community_announcements&count=50&maxlength=0`

const sentences = new Intl.Segmenter('en', { granularity: 'sentence' })
// Steam's own time zone, so results don't depend on where this runs.
const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
  timeZone: 'America/Los_Angeles',
})

/** Reads "1.16" from "Update Notes for Version 1.16.0", but keeps "1.0.1". */
function parseVersion(title) {
  const match = /\bversion (\d+\.\d+)(\.\d+)?/i.exec(title)
  if (!match) return null
  const [, base, patch = '.0'] = match
  return patch === '.0' ? base : base + patch
}

/** Removes Steam's BBCode tags and the Markdown bold used in the notes. */
function toPlainText(text) {
  return text
    .replace(/\[\/?[a-z*][^\]]*\]/gi, '')
    .replaceAll('**', '')
    .replaceAll("'", '’') // The site's copy uses curly apostrophes.
    .replace(/\s+/g, ' ')
    .trim()
}

/** Shortens a note to its first sentence, or two if the first is a label. */
function summarize(note) {
  const [first = '', second = ''] = Array.from(
    sentences.segment(toPlainText(note)),
    ({ segment }) => segment,
  )
  const isLabel = first.trim().split(' ').length < 4
  return (isLabel ? first + second : first).trim().replace(/\.$/, '')
}

function parseItems(contents) {
  const notes = new Map(SECTIONS.map((name) => [name, []]))
  // Splitting on a captured heading gives [intro, heading, body, heading, ...].
  const parts = contents.split(/\[h2\](.*?)\[\/h2\]/i)
  for (let i = 1; i < parts.length; i += 2) {
    const bullets = parts[i + 1].split('[*]').slice(1)
    notes.get(toPlainText(parts[i]))?.push(...bullets)
  }
  const items = [...notes.values()].flat().map(summarize).filter(Boolean)
  return [...new Set(items)].slice(0, MAX_ITEMS)
}

const response = await fetch(newsUrl, { signal: AbortSignal.timeout(30_000) })
if (!response.ok) throw new Error(`Steam returned HTTP ${response.status}`)

const posts = (await response.json()).appnews?.newsitems
if (!Array.isArray(posts)) throw new Error('Steam sent an unexpected response')

const before = await readFile(file, 'utf8')
const current = new Map(
  JSON.parse(before).map((update) => [update.version, update]),
)

const updates = new Map()
for (const post of posts.toSorted((a, b) => b.date - a.date)) {
  if (updates.size === MAX_UPDATES) break
  const version = parseVersion(post.title)
  if (!version || updates.has(version)) continue

  const update = current.get(version) ?? {
    version,
    date: monthYear.format(post.date * 1000),
    items: parseItems(post.contents),
  }
  if (update.items.length === 0) {
    console.warn(`skipped ${version}: no Added, Changed, or Fixed notes found`)
    continue
  }
  updates.set(version, update)
}

// Keep the current section if Steam's reply is missing most of the notes.
if (updates.size < MAX_UPDATES) {
  throw new Error(`Found ${updates.size} of ${MAX_UPDATES} updates on Steam`)
}

const after = `${JSON.stringify([...updates.values()], null, 2)}\n`
if (after === before) {
  console.log('Updates already match Steam')
} else {
  await writeFile(file, after)
  for (const version of updates.keys()) {
    if (!current.has(version)) console.log(`added ${version}`)
  }
  for (const version of current.keys()) {
    if (!updates.has(version)) console.log(`removed ${version}`)
  }
  console.log('Wrote src/data/updates.json')
}
