import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { TRAILER } from '@/data/site'

export function TrailerPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  return (
    <div className="relative overflow-hidden rounded-lg border border-line bg-paper">
      {/* preload="none": nothing but the poster downloads until someone plays it. */}
      <video
        ref={videoRef}
        controls
        playsInline
        preload="none"
        poster={TRAILER.poster}
        width={1920}
        height={1080}
        aria-label={TRAILER.name}
        onPlay={() => setStarted(true)}
        className="block aspect-video h-auto w-full"
      >
        <source
          media="(max-width: 800px)"
          src={TRAILER.mobileSrc}
          type="video/mp4"
        />
        <source src={TRAILER.src} type="video/mp4" />
        <a href={TRAILER.src}>Download the trailer</a>
      </video>
      {started ? null : (
        <button
          type="button"
          onClick={() => {
            const video = videoRef.current
            video?.focus()
            // Rejects if the browser can't start it; the controls still work.
            video?.play().catch(() => {})
          }}
          aria-label="Play trailer"
          className="group absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cyan-500 text-black shadow-lg transition-colors hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white sm:size-20"
        >
          <Play className="ml-1 size-7 fill-current sm:size-9" aria-hidden />
        </button>
      )}
    </div>
  )
}
