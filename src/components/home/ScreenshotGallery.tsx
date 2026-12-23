import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  SCREENSHOTS,
  SCREENSHOT_CATEGORIES,
  type ScreenshotCategory,
} from '@/data/site'
import { cn } from '@/lib/utils'

const INITIAL_COUNT = 9
const FILTERS = ['All', ...SCREENSHOT_CATEGORIES] as const

export function ScreenshotGallery({
  onOpen,
}: {
  onOpen: (id: string) => void
}) {
  const [filter, setFilter] = useState<'All' | ScreenshotCategory>('All')
  const [expanded, setExpanded] = useState(false)

  const matching =
    filter === 'All'
      ? SCREENSHOTS
      : SCREENSHOTS.filter((shot) => shot.category === filter)
  const collapsed = filter === 'All' && !expanded
  const visible = collapsed ? matching.slice(0, INITIAL_COUNT) : matching

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter screenshots"
      >
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className={cn(
              'rounded-md border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              filter === name
                ? 'border-cyan-500 bg-cyan-500 text-black'
                : 'border-line text-muted hover:border-cyan-500 hover:text-ink',
            )}
          >
            {name}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((shot) => (
          <li key={shot.id}>
            <button
              type="button"
              onClick={() => onOpen(shot.id)}
              className="group block w-full rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="block overflow-hidden rounded-lg border border-line bg-paper transition-colors group-hover:border-cyan-500">
                <img
                  src={`/screenshots/thumbs/${shot.id}.webp`}
                  alt={`Pro Wrestling Tycoon screenshot: ${shot.label}`}
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
              </span>
              <span
                aria-hidden
                className="mt-2 block text-sm text-muted transition-colors group-hover:text-ink"
              >
                {shot.label}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {collapsed ? (
        <div className="mt-10 flex justify-center">
          <Button variant="outline" size="lg" onClick={() => setExpanded(true)}>
            Show all {SCREENSHOTS.length} screenshots
          </Button>
        </div>
      ) : null}
    </div>
  )
}
