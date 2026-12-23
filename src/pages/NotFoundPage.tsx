import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">
        This page isn’t on the card
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
        The address may be wrong, or the page may have moved.
      </p>
      <div className="mt-8">
        <Button asChild variant="outline" size="lg">
          <Link to="/">Go to the home page</Link>
        </Button>
      </div>
    </div>
  )
}
