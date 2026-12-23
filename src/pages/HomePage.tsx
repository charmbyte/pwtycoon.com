import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { SteamCta } from '@/components/brand/SteamCta'
import { ScreenshotGallery } from '@/components/home/ScreenshotGallery'
import { Button } from '@/components/ui/button'
import { Lightbox } from '@/components/ui/lightbox'
import {
  COMMUNITY_LINKS,
  FEATURE_SECTIONS,
  GAME_DETAILS,
  HIGHLIGHTS,
  PRICE,
  PROMOTER_SKILLS,
  SCREENSHOTS,
  STEAM_NEWS_URL,
  STEAM_WORKSHOP_URL,
  SYSTEM_REQUIREMENTS,
  UPDATES,
  WORLDS,
  type FeatureImage,
  type FeatureSection,
} from '@/data/site'
import { cn } from '@/lib/utils'

const container = 'mx-auto max-w-6xl px-5 sm:px-8'

function SectionHeading({
  title,
  description,
}: {
  title: string
  description?: string
}) {
  return (
    <div>
      <h2 className="font-display text-3xl font-bold text-balance text-ink sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </div>
  )
}

function FeatureShot({
  image,
  onOpen,
}: {
  image: FeatureImage
  onOpen: (id: string) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(image.screenshotId)}
      className="block w-full overflow-hidden rounded-lg border border-line bg-paper transition-colors hover:border-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <img
        src={image.src}
        alt={`${image.alt}. Open full screenshot.`}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        className="h-auto w-full"
      />
    </button>
  )
}

function Feature({
  feature,
  reversed,
  onOpen,
}: {
  feature: FeatureSection
  reversed: boolean
  onOpen: (id: string) => void
}) {
  return (
    <section className="border-t border-line">
      <div className={cn(container, 'py-16 sm:py-24')}>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className={cn('lg:col-span-5', reversed && 'lg:order-2')}>
            <SectionHeading title={feature.title} />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              {feature.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <FeatureShot image={feature.image} onOpen={onOpen} />
          </div>
        </div>
        {feature.points ? (
          <dl
            className={cn(
              'mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2',
              feature.points.length % 4 === 0
                ? 'lg:grid-cols-4'
                : 'lg:grid-cols-3',
            )}
          >
            {feature.points.map((point) => (
              <div key={point.title}>
                <dt className="font-display text-lg font-semibold text-ink">
                  {point.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">
                  {point.description}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  )
}

function DetailList({
  items,
}: {
  items: readonly { label: string; value: string }[]
}) {
  return (
    <dl className="mt-5 divide-y divide-line border-y border-line">
      {items.map((item) => (
        <div key={item.label} className="flex gap-4 py-3 text-sm">
          <dt className="w-32 shrink-0 text-muted">{item.label}</dt>
          <dd className="text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function HomePage() {
  const [openShot, setOpenShot] = useState<string | null>(null)

  return (
    <div>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <picture>
          <source media="(max-width: 640px)" srcSet="/art/arena-mobile.webp" />
          <img
            src="/art/arena.webp"
            alt=""
            width={1920}
            height={824}
            fetchPriority="high"
            className="absolute inset-0 -z-10 size-full object-cover opacity-60"
          />
        </picture>
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-black/40 via-black/50 to-black" />
        <div
          className={cn(
            container,
            'flex flex-col items-center pt-14 pb-14 text-center sm:pt-20',
          )}
        >
          <img
            src="/brand/logo.webp"
            alt="Pro Wrestling Tycoon"
            width={640}
            height={531}
            className="animate-fade-up h-auto w-64 drop-shadow-[0_0_40px_rgb(6_182_212/0.35)] sm:w-80"
          />
          <h1 className="animate-fade-up-delay mt-8 font-display text-4xl font-bold text-balance text-ink sm:text-5xl md:text-6xl">
            You’re the one holding the pencil
          </h1>
          <p className="animate-fade-up-delay mt-5 max-w-2xl text-lg leading-relaxed text-balance text-neutral-300 sm:text-xl">
            Book the card, push the roster, chase television, and keep the
            company standing in a day-by-day wrestling promotion sim. Version
            1.0 is out now on Steam.
          </p>
          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center justify-center gap-4">
            <SteamCta size="xl" label={`Buy on Steam for ${PRICE}`} />
            <Button asChild variant="outline" size="xl">
              <a href="#features">See what you can do</a>
            </Button>
          </div>
          <ul className="animate-fade-up-delay-2 mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-neutral-300">
            <li>Windows</li>
            {HIGHLIGHTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Intro */}
      <section id="features" className="scroll-mt-20">
        <div className={cn(container, 'pb-16 sm:pb-24')}>
          <button
            type="button"
            onClick={() => setOpenShot('dashboard')}
            className="block w-full overflow-hidden rounded-lg border border-line transition-colors hover:border-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img
              src="/screenshots/dashboard.webp"
              srcSet="/screenshots/thumbs/dashboard.webp 800w, /screenshots/dashboard.webp 1920w"
              sizes="(min-width: 1152px) 1088px, 100vw"
              loading="lazy"
              alt="The dashboard, with a discipline decision waiting, today’s shows, upcoming shows, messages, and top news. Open full screenshot."
              width={1920}
              height={1080}
              className="h-auto w-full"
            />
          </button>
          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-14">
            <h2 className="font-display text-3xl font-bold text-balance text-ink sm:text-4xl">
              If you’ve ever thought “I would have booked that differently,”
              prove it
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-muted">
              <p>
                Pro Wrestling Tycoon is a wrestling booking and management sim
                that puts you in the promoter’s chair. You book the shows, sign the talent, cut the checks, and deal with
                whoever is knocking on the office door.
              </p>
              <p>
                Each day is a turn. Your cards run, the crowd reacts, and the
                numbers come back: the gate, the ratings, who got over, who got
                hurt, and how much money you just made or lost. Meanwhile, every
                other promotion in the world is doing the same.
              </p>
            </div>
          </div>
        </div>
      </section>

      {FEATURE_SECTIONS.map((feature, index) => (
        <Feature
          key={feature.id}
          feature={feature}
          reversed={index % 2 === 1}
          onOpen={setOpenShot}
        />
      ))}

      {/* Promoter and delegation */}
      <section className="border-t border-line">
        <div
          className={cn(
            container,
            'grid gap-14 py-16 sm:py-24 lg:grid-cols-2',
          )}
        >
          <div>
            <SectionHeading title="You’re part of the roster too" />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Build your own promoter with 300 skill points, and earn more by
                doing the job. Selling a network on your show and talking a
                wrestler out of walking are different skills.
              </p>
              <ul className="flex flex-wrap gap-2">
                {PROMOTER_SKILLS.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-line px-3 py-1.5 text-sm text-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
              <p>
                Want to share a world with friends? Add more players to the same
                save. Everyone takes their turn before the day moves on.
              </p>
            </div>
          </div>
          <div>
            <SectionHeading title="Hand off whatever you want" />
            <p className="mt-5 text-base leading-relaxed text-muted">
              Everything starts out in your hands. If you’d rather focus on
              booking, hand off any part of the company: roster moves,
              developmental, storylines, business, cards, and talent relations.
            </p>
            <div className="mt-6">
              <FeatureShot
                image={{
                  src: '/features/automation.webp',
                  width: 674,
                  height: 521,
                  alt: 'Automation switches for the roster, developmental, tag teams, stables, titles, shows, and feuds',
                  screenshotId: 'automation',
                }}
                onOpen={setOpenShot}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Worlds and modding */}
      <section
        id="worlds"
        className="scroll-mt-20 border-t border-line bg-secondary/50"
      >
        <div className={cn(container, 'py-16 sm:py-24')}>
          <SectionHeading
            title="Pick your world"
            description="Take over an existing promotion or start one from nothing, in a world you generate, download, build, or bring with you."
          />
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {WORLDS.map((world) => (
              <div key={world.title}>
                <dt className="font-display text-xl font-semibold text-ink">
                  {world.title}
                </dt>
                <dd className="mt-2 text-base leading-relaxed text-muted">
                  {world.description}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 grid items-start gap-5 lg:grid-cols-2">
            <FeatureShot
              image={{
                src: '/features/worlds.webp',
                width: 1024,
                height: 710,
                alt: 'Mod editor sections for setup, companies, people, alliances, networks, venues, dojos, and sponsors',
                screenshotId: 'mod-editor',
              }}
              onOpen={setOpenShot}
            />
            <FeatureShot
              image={{
                src: '/features/mask.webp',
                width: 896,
                height: 646,
                alt: 'Portrait editor with a blue and gold luchador mask',
                screenshotId: 'mask-designer',
              }}
              onOpen={setOpenShot}
            />
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">
            A built-in default universe is still in the works and isn’t included
            yet. Saves sync through Steam Cloud; mods and pictures stay on your
            machine. Pro Wrestling Tycoon is not affiliated with any other
            wrestling sim. Please only convert a database with its creators’
            permission, and credit them if you share the result.
          </p>
          <div className="mt-8">
            <Button asChild variant="outline" size="lg">
              <a
                href={STEAM_WORKSHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Browse the Steam Workshop
                <ExternalLink className="size-4" aria-hidden />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section id="screenshots" className="scroll-mt-20 border-t border-line">
        <div className={cn(container, 'py-16 sm:py-24')}>
          <SectionHeading title="Screenshots" />
          <div className="mt-8">
            <ScreenshotGallery onOpen={setOpenShot} />
          </div>
        </div>
      </section>

      {/* Updates */}
      <section
        id="updates"
        className="scroll-mt-20 border-t border-line bg-secondary/50"
      >
        <div className={cn(container, 'py-16 sm:py-24')}>
          <SectionHeading
            title="Recent updates"
            description="The game has kept growing since 1.0. Here’s what landed lately."
          />
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            {UPDATES.map((update) => (
              <article key={update.version}>
                <p className="text-sm text-muted">
                  Version {update.version}, {update.date}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-ink">
                  {update.title}
                </h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-cyan-500">
                  {update.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <Button asChild variant="outline" size="lg">
              <a href={STEAM_NEWS_URL} target="_blank" rel="noopener noreferrer">
                Read all update notes
                <ExternalLink className="size-4" aria-hidden />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Details */}
      <section id="details" className="scroll-mt-20 border-t border-line">
        <div
          className={cn(
            container,
            'grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-14',
          )}
        >
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">
              About the game
            </h2>
            <DetailList items={GAME_DETAILS} />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">
              Minimum system requirements
            </h2>
            <DetailList items={SYSTEM_REQUIREMENTS} />
            <p className="mt-4 text-sm text-muted">
              A macOS version is coming soon.
            </p>
          </div>
          <p className="max-w-3xl text-sm leading-relaxed text-muted lg:col-span-2">
            Mature content: this is a text-heavy management sim with staged
            violence, injuries, character deaths, and substance-related themes
            such as drug testing, rehab, and overdose. Mods and Workshop content
            may include stronger material than the base game.
          </p>
        </div>
      </section>

      {/* Community */}
      <section
        id="community"
        className="scroll-mt-20 border-t border-line bg-secondary/50"
      >
        <div className={cn(container, 'py-16 sm:py-24')}>
          <SectionHeading
            title="Join the community"
            description="Follow development, share feedback, and compare notes with other promoters."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COMMUNITY_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-lg border border-line bg-paper p-6 transition-colors hover:border-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex items-center justify-between font-display text-xl font-semibold text-ink group-hover:text-cyan-500">
                  {link.label}
                  <ExternalLink className="size-4 text-muted" aria-hidden />
                </span>
                <span className="mt-2 text-sm text-muted">
                  {link.description}
                  <span className="sr-only"> (opens in new tab)</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="relative isolate overflow-hidden border-t border-line">
        <img
          src="/art/champion.webp"
          alt=""
          width={1800}
          height={1099}
          loading="lazy"
          className="absolute inset-0 -z-10 size-full object-cover object-[70%_8%]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-black via-black/70 to-black/10" />
        <div className={cn(container, 'py-24 sm:py-32')}>
          <h2 className="font-display text-4xl font-bold text-ink sm:text-5xl">
            Your office is open
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-neutral-300">
            Who you sign, what you book, and how the crowd responds will decide
            what your company turns into.
          </p>
          <div className="mt-8">
            <SteamCta size="xl" label={`Buy on Steam for ${PRICE}`} />
          </div>
        </div>
      </section>

      <Lightbox
        shots={SCREENSHOTS}
        currentId={openShot}
        onChange={setOpenShot}
      />
    </div>
  )
}
