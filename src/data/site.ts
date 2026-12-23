export const STEAM_URL =
  'https://store.steampowered.com/app/5039120/Pro_Wrestling_Tycoon/'

export const STEAM_WORKSHOP_URL =
  'https://steamcommunity.com/app/5039120/workshop/'

export const STEAM_NEWS_URL = 'https://store.steampowered.com/news/app/5039120'

export const PRICE = '$14.99'

export const TRAILER = {
  name: 'Pro Wrestling Tycoon trailer',
  description:
    'A one-minute look at Pro Wrestling Tycoon: book the card, crown champions, fend off rival promotions, make payroll, and start a new universe in any year since 1970.',
  src: '/trailer/trailer-1080p.mp4',
  mobileSrc: '/trailer/trailer-720p.mp4',
  poster: '/trailer/poster.webp',
  /** ISO 8601 */
  duration: 'PT1M',
  uploadDate: '2026-12-22',
} as const

export const COMMUNITY_LINKS = [
  {
    label: 'Discord',
    href: 'https://discord.gg/khBvFdMqU',
    description: 'Join the Pro Wrestling Tycoon Discord',
  },
  {
    label: 'Reddit',
    href: 'https://www.reddit.com/r/PWTycoonGame',
    description: 'Visit the r/PWTycoonGame community',
  },
  {
    label: 'X',
    href: 'https://x.com/charmbyte',
    description: 'Follow CharmByte on X',
  },
  {
    label: 'Steam Hub',
    href: 'https://steamcommunity.com/app/5039120',
    description: 'Open the Steam community hub',
  },
] as const

export const HIGHLIGHTS = [
  'Single-player',
  'Shared saves for local play',
  'Steam Workshop',
  'Steam Cloud saves',
  '6 languages',
] as const

/* -------------------------------------------------------------------------- */
/* Screenshots                                                                */
/* -------------------------------------------------------------------------- */

export const SCREENSHOT_CATEGORIES = [
  'Booking',
  'Talent',
  'Stories & titles',
  'Business',
  'The world',
  'Creation tools',
] as const

export type ScreenshotCategory = (typeof SCREENSHOT_CATEGORIES)[number]

export type Screenshot = {
  /** File name in public/screenshots and public/screenshots/thumbs (.webp). */
  id: string
  label: string
  category: ScreenshotCategory
}

/** Same set as the Steam store page. The first nine show before "Show all". */
export const SCREENSHOTS: Screenshot[] = [
  { id: 'dashboard', label: 'Dashboard and pending decisions', category: 'Business' },
  { id: 'book-1', label: 'Booking a show, segment by segment', category: 'Booking' },
  { id: 'roster', label: 'The push board', category: 'Talent' },
  { id: 'show-segment', label: 'A title match result', category: 'Booking' },
  { id: 'world', label: 'World map and territories', category: 'The world' },
  { id: 'titles', label: 'Championships', category: 'Stories & titles' },
  { id: 'belt-designer', label: 'Belt designer', category: 'Creation tools' },
  { id: 'feuds', label: 'Active feuds', category: 'Stories & titles' },
  { id: 'news', label: 'The daily news', category: 'The world' },
  { id: 'main-menu', label: 'Main menu', category: 'The world' },
  { id: 'book-2', label: 'A full card, ready to run', category: 'Booking' },
  { id: 'match-editor', label: 'Match editor', category: 'Booking' },
  { id: 'card-1', label: 'Post-show review and revenue', category: 'Booking' },
  { id: 'card-2', label: 'Segment grades and a battle royal', category: 'Booking' },
  { id: 'show-recap', label: 'Show recap', category: 'Booking' },
  { id: 'calendar', label: 'Show calendar', category: 'Booking' },
  { id: 'creative', label: 'Creative board', category: 'Stories & titles' },
  { id: 'tournament', label: 'Tournament bracket', category: 'Stories & titles' },
  { id: 'title-history', label: 'Title history', category: 'Stories & titles' },
  { id: 'tag-teams', label: 'Tag teams', category: 'Stories & titles' },
  { id: 'backstage', label: 'Backstage atmosphere', category: 'Talent' },
  { id: 'profile', label: 'Wrestler profile', category: 'Talent' },
  { id: 'people', label: 'Everyone in the business', category: 'Talent' },
  { id: 'operations', label: 'Product and production settings', category: 'Business' },
  { id: 'merchandise', label: 'Merchandise sales by talent', category: 'Business' },
  { id: 'sponsors', label: 'Sponsor deals', category: 'Business' },
  { id: 'automation', label: 'Automation settings', category: 'Business' },
  { id: 'companies', label: 'Rival promotions', category: 'The world' },
  { id: 'company', label: 'Company profile', category: 'The world' },
  { id: 'rankings', label: 'Rankings', category: 'The world' },
  { id: 'news-outlet', label: 'News outlets and rumors', category: 'The world' },
  { id: 'portrait-editor', label: 'Portrait editor', category: 'Creation tools' },
  { id: 'mask-designer', label: 'Mask designer', category: 'Creation tools' },
  { id: 'modding', label: 'Modding menu', category: 'Creation tools' },
  { id: 'mod-editor', label: 'Mod editor', category: 'Creation tools' },
]

/* -------------------------------------------------------------------------- */
/* Features (adapted from the Steam store description)                        */
/* -------------------------------------------------------------------------- */

export type FeatureImage = {
  src: string
  width: number
  height: number
  alt: string
  /** Full screenshot opened when the image is clicked. */
  screenshotId: string
}

export type FeatureSection = {
  id: string
  title: string
  body: string[]
  image: FeatureImage
  points?: { title: string; description: string }[]
}

export const FEATURE_SECTIONS: FeatureSection[] = [
  {
    id: 'booking',
    title: 'Book the show',
    body: [
      'You build every card yourself, segment by segment. Pick the wrestlers, the gimmick, the finish, the referee and the road agent, and decide whether a title is on the line.',
      'Leave notes for the road agent about pace, risk, and who goes over, and the sim actually uses them. Just don’t expect the star with creative control to lie down for anybody.',
      'Don’t feel like booking every show by hand? Auto-book will fill a card from scratch or work around the segments you already wrote.',
    ],
    image: {
      src: '/features/booking.webp',
      width: 771,
      height: 433,
      alt: 'Televised segments on a card, with an opening singles match and a tag team match already booked',
      screenshotId: 'book-1',
    },
    points: [
      {
        title: 'House shows',
        description:
          'Fill the dates between TV. They make money, build chemistry, and let you try out a pairing before it gets near television.',
      },
      {
        title: 'TV tapings',
        description:
          'Shoot up to four episodes in one night and pay for the building once. Later episodes play to a tired crowd.',
      },
      {
        title: 'Touring',
        description:
          'Take the company out on the road for part of the year. Or stay home. Your call.',
      },
    ],
  },
  {
    id: 'locker-room',
    title: 'Run the locker room (or at least try)',
    body: [
      'Your roster lives on a push board, from the main event down to enhancement talent. Move someone up and the crowd notices. So does everyone they just passed.',
    ],
    image: {
      src: '/features/roster.webp',
      width: 1281,
      height: 713,
      alt: 'Main event tier of the push board, with faces on the left and heels on the right',
      screenshotId: 'roster',
    },
    points: [
      {
        title: 'Contracts',
        description:
          'Handshake, written, and lifetime deals. When a rival slides an offer in front of your star, match it, counter it, or call their bluff.',
      },
      {
        title: 'Promises',
        description:
          'A title shot, a better spot, a rival fired. Say yes and the clock starts. Break your word and it hurts more than a no.',
      },
      {
        title: 'Sit-downs',
        description:
          'Talk about attitude, weight, habits, rehab, or retirement. You can even talk a retired legend into one more run.',
      },
      {
        title: 'Discipline',
        description:
          'Failed drug tests, broken house rules, a story that leaked. Fine them, suspend them, send them to rehab, or let them go.',
      },
      {
        title: 'Gimmicks, masks, and catchphrases',
        description:
          'Characters go stale, so freshen them up. A mask builds prestige of its own and can end up more famous than the company.',
      },
      {
        title: 'Backstage politics',
        description:
          'Friends, rivals, mentors, and the ones who are miserable. Check before you put two of them in the same segment.',
      },
      {
        title: 'Developmental',
        description:
          'Farm promotions and dojos where your future main eventers learn the trade. Call them up when they’re ready.',
      },
      {
        title: 'The rest of the crew',
        description:
          'Announcers, commentators, managers, referees, road agents, and trainers. Plus a figurehead to be the face of the company.',
      },
    ],
  },
  {
    id: 'stories',
    title: 'Stories, titles, and the long game',
    body: [
      'Matches mean more when there’s a reason behind them. Start a feud and map out the next 90 days of TV: an angle here, a match there, the blowoff on the big show.',
      'Build tag teams and stables, and watch their chemistry grow. Create championships with their own rules and track every reign. Split the roster into brands.',
      'Keep an eye on the creative board to see who’s on fire, who’s ice cold, and who’s gone stale.',
    ],
    image: {
      src: '/features/stories.webp',
      width: 1281,
      height: 815,
      alt: 'Six active championships with their belts, current champions, reign lengths, and prestige grades',
      screenshotId: 'titles',
    },
  },
  {
    id: 'business',
    title: 'Somebody has to pay for all this',
    body: [
      'Booking is half the job. The other half is making payroll. Decide how much comedy, drama, realism, danger, and violence your show has, and what to spend on lighting, music, sets, and pyro.',
      'Set ticket prices, sell merch, land sponsors, rent buildings, and choose which backstage perks to pay for.',
      'The big prize is television. Pitch a network a single show or a whole slate of yearly specials, and haggle over the time slot, the length, and the split. When money’s tight, there’s always the bank.',
    ],
    image: {
      src: '/features/business.webp',
      width: 1282,
      height: 677,
      alt: 'Operations screen with sliders for comedy, danger, drama, realism, storytelling, and violence',
      screenshotId: 'operations',
    },
  },
  {
    id: 'world',
    title: 'The business doesn’t wait for you',
    body: [
      'Rival promotions hire, fire, book, protect their own stars, and try to poach yours. Ally with them, trade talent, go to war, or play dirty and hope it doesn’t end up in tomorrow’s paper.',
      'Every region has its own economy and its own idea of what good wrestling looks like. The US, Japan, Mexico, and the British Isles each move through their own eras, and what drew money in the territory days won’t necessarily draw in the TV era.',
      'Every New Year’s Day there’s a full awards ballot for the year you just ran, and a Hall of Fame that remembers careers long after they’re over.',
    ],
    image: {
      src: '/features/world.webp',
      width: 1281,
      height: 636,
      alt: 'World map colored by how strong each wrestling territory is',
      screenshotId: 'world',
    },
  },
]

export const PROMOTER_SKILLS = [
  'Creativity',
  'Diplomacy',
  'Leadership',
  'Marketing',
  'Motivating',
  'Negotiating',
  'Networking',
  'Persuasion',
] as const

export const WORLDS = [
  {
    title: 'Random universe',
    description:
      'The game builds an entire wrestling world for you, with companies, wrestlers, and a Hall of Fame already full of history. Start as far back as 1970.',
  },
  {
    title: 'Steam Workshop',
    description:
      'Grab worlds and picture packs other players have made, or share your own. They’re separate items, so subscribe to both if a world comes with portraits.',
  },
  {
    title: 'Build your own',
    description:
      'The mod editor covers companies, people, titles, shows, networks, venues, dojos, alliances, gimmicks, and the rules of the world.',
  },
  {
    title: 'Bring your old world',
    description:
      'Convert mods from other popular wrestling sims. Companies, workers, contracts, title histories, and feuds come across. Booked cards and image files stay behind.',
  },
] as const

/* -------------------------------------------------------------------------- */
/* Updates (from the released [Client] notes in the game's CHANGELOG.md)      */
/* -------------------------------------------------------------------------- */

export const UPDATES = [
  {
    version: '1.15',
    date: 'December 2026',
    title: 'Feud heat and brand booking',
    items: [
      'Feuds run from Ice Cold to Scorching, and cool down when your shows leave them out',
      'Auto-booking respects brands, and every default brand name has its own logo',
      'A Company Dojos page tracks trainees, graduation dates, and head trainers',
      'More than 150 new portrait looks and 80 new title belt parts',
      'Display cases for the Hall of Fame and yearly awards',
    ],
  },
  {
    version: '1.14',
    date: 'December 2026',
    title: 'Clique rivalries and discovery',
    items: [
      'Backstage cliques can split, merge, change leaders, and feud with each other',
      'Learn a worker’s skills and chemistry by watching them perform',
      'Zoom in on World map territories to see the regions inside them',
      'A crowd meter after every segment',
    ],
  },
  {
    version: '1.13',
    date: 'December 2026',
    title: 'Difficulty and talent marketing',
    items: [
      'Difficulty settings for each save',
      'Paid marketing campaigns for your wrestlers',
      'Mentors give their protégés lessons',
      'Prices follow historical inflation, and production upgrades unlock by year',
    ],
  },
] as const

/* -------------------------------------------------------------------------- */
/* Details (from the Steam store page)                                        */
/* -------------------------------------------------------------------------- */

export const GAME_DETAILS = [
  { label: 'Price', value: `${PRICE} USD` },
  { label: 'Released', value: 'October 28, 2026' },
  { label: 'Genre', value: 'Simulation, Sports, Strategy' },
  { label: 'Developer', value: 'CharmByte, LLC' },
  {
    label: 'Languages',
    value: 'English, French, German, Spanish, Japanese, Brazilian Portuguese',
  },
  {
    label: 'Steam features',
    value: 'Achievements, Workshop, Cloud, Family Sharing',
  },
] as const

export const SYSTEM_REQUIREMENTS = [
  { label: 'OS', value: 'Windows 10 (64-bit)' },
  { label: 'Processor', value: 'Dual-core 2.0 GHz' },
  { label: 'Memory', value: '4 GB RAM' },
  { label: 'Graphics', value: 'Integrated GPU with DirectX 11' },
  { label: 'Storage', value: '500 MB available space' },
] as const
