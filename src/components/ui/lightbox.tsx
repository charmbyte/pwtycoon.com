import * as DialogPrimitive from '@radix-ui/react-dialog'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Screenshot } from '@/data/site'

const controlClasses =
  'flex size-11 shrink-0 items-center justify-center rounded-md border border-line bg-paper/80 text-ink transition-colors hover:border-cyan-500 hover:text-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function Lightbox({
  shots,
  currentId,
  onChange,
}: {
  shots: Screenshot[]
  currentId: string | null
  onChange: (id: string | null) => void
}) {
  const index = shots.findIndex((shot) => shot.id === currentId)
  const shot = shots[index]

  const step = (offset: number) =>
    onChange(shots[(index + offset + shots.length) % shots.length].id)

  return (
    <DialogPrimitive.Root
      open={Boolean(shot)}
      onOpenChange={(open) => {
        if (!open) onChange(null)
      }}
    >
      {shot ? (
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/90" />
          <DialogPrimitive.Content
            aria-describedby={undefined}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-3 focus:outline-none sm:p-6"
            onClick={(event) => {
              if (event.target === event.currentTarget) onChange(null)
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft') step(-1)
              if (event.key === 'ArrowRight') step(1)
            }}
          >
            <img
              key={shot.id}
              src={`/screenshots/${shot.id}.webp`}
              alt={shot.label}
              width={1920}
              height={1080}
              className="h-auto max-h-[calc(100dvh-8rem)] w-auto max-w-full rounded-lg border border-line object-contain"
            />
            <div className="flex w-full max-w-3xl items-center gap-3">
              <button
                type="button"
                className={controlClasses}
                onClick={() => step(-1)}
                aria-label="Previous screenshot"
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <div className="min-w-0 flex-1 text-center">
                <DialogPrimitive.Title className="font-display text-base font-semibold text-ink sm:text-lg">
                  {shot.label}
                </DialogPrimitive.Title>
                <p className="text-sm text-muted">
                  {index + 1} of {shots.length}
                </p>
              </div>
              <button
                type="button"
                className={controlClasses}
                onClick={() => step(1)}
                aria-label="Next screenshot"
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>
              <DialogPrimitive.Close
                className={controlClasses}
                aria-label="Close"
              >
                <X className="size-5" aria-hidden />
              </DialogPrimitive.Close>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      ) : null}
    </DialogPrimitive.Root>
  )
}
