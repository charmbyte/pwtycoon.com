import {
  COMMUNITY_LINKS,
  PRICE,
  SCREENSHOTS,
  STEAM_URL,
  SYSTEM_REQUIREMENTS,
  TRAILER,
} from '@/data/site'

/** Must match public/CNAME. The apex domain redirects here. */
export const SITE_ORIGIN = 'https://www.pwtycoon.com'

const SITE_NAME = 'Pro Wrestling Tycoon'

export type PageMeta = {
  title: string
  description: string
  /** Left out of search results and the sitemap. */
  noindex?: boolean
}

export const PAGES: Record<string, PageMeta> = {
  '/': {
    title: 'Pro Wrestling Tycoon | Wrestling Booking & Management Sim',
    description:
      'Book the shows, sign the talent, and keep the company standing in Pro Wrestling Tycoon, a wrestling booking and management sim for Windows. Out now on Steam.',
  },
  '/privacy': {
    title: 'Privacy Policy | Pro Wrestling Tycoon',
    description:
      'How CharmByte, LLC handles visitor data on pwtycoon.com, the official Pro Wrestling Tycoon website.',
  },
  '/terms': {
    title: 'Terms of Service | Pro Wrestling Tycoon',
    description:
      'The terms for using pwtycoon.com, the official Pro Wrestling Tycoon website, operated by CharmByte, LLC.',
  },
}

export const NOT_FOUND_META: PageMeta = {
  title: 'Page not found | Pro Wrestling Tycoon',
  description: 'This page does not exist.',
  noindex: true,
}

export function getPageMeta(pathname: string): PageMeta {
  return PAGES[pathname.replace(/\/+$/, '') || '/'] ?? NOT_FOUND_META
}

export function getCanonicalUrl(pathname: string) {
  return SITE_ORIGIN + (pathname.replace(/\/+$/, '') || '/')
}

/** Structured data for the home page. Keep it to facts shown on the page. */
export function getStructuredData() {
  const organizationId = `${SITE_ORIGIN}/#organization`
  const links: string[] = COMMUNITY_LINKS.map((link) => link.href)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        url: `${SITE_ORIGIN}/`,
        name: SITE_NAME,
        alternateName: ['PWTycoon', 'pwtycoon.com'],
        inLanguage: 'en',
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: 'CharmByte, LLC',
        url: `${SITE_ORIGIN}/`,
        logo: `${SITE_ORIGIN}/brand/logo.png`,
        sameAs: links.filter((link) => link.includes('/charmbyte')),
      },
      {
        '@type': ['VideoGame', 'SoftwareApplication'],
        '@id': `${SITE_ORIGIN}/#game`,
        name: SITE_NAME,
        url: `${SITE_ORIGIN}/`,
        description: PAGES['/'].description,
        image: `${SITE_ORIGIN}/art/og.jpg`,
        screenshot: SCREENSHOTS.slice(0, 9).map(
          (shot) => `${SITE_ORIGIN}/screenshots/${shot.id}.webp`,
        ),
        trailer: { '@id': `${SITE_ORIGIN}/#trailer` },
        genre: ['Simulation', 'Sports', 'Strategy'],
        applicationCategory: 'GameApplication',
        gamePlatform: 'PC',
        operatingSystem: 'Windows 10',
        playMode: 'SinglePlayer',
        inLanguage: ['en', 'fr', 'de', 'es-ES', 'ja', 'pt-BR'],
        datePublished: '2026-10-28',
        processorRequirements: requirement('Processor'),
        memoryRequirements: requirement('Memory'),
        storageRequirements: requirement('Storage'),
        author: { '@id': organizationId },
        publisher: { '@id': organizationId },
        sameAs: [
          STEAM_URL,
          ...links.filter((link) => !link.includes('/charmbyte')),
        ],
        offers: {
          '@type': 'Offer',
          price: PRICE.replace('$', ''),
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: STEAM_URL,
        },
      },
      {
        '@type': 'VideoObject',
        '@id': `${SITE_ORIGIN}/#trailer`,
        name: TRAILER.name,
        description: TRAILER.description,
        thumbnailUrl: SITE_ORIGIN + TRAILER.poster,
        contentUrl: SITE_ORIGIN + TRAILER.src,
        uploadDate: TRAILER.uploadDate,
        duration: TRAILER.duration,
        publisher: { '@id': organizationId },
      },
    ],
  }
}

function requirement(label: string) {
  return SYSTEM_REQUIREMENTS.find((item) => item.label === label)?.value
}
