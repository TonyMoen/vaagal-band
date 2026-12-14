/**
 * /julegave: Vågal's upcoming concerts, sold as Christmas presents. The page, its
 * JSON-LD and llms.txt all read this list, so they never disagree.
 *
 * Only confirmed dates go in. Facts checked 14.12.2026 against the ticket pages
 * linked below. No time, price or age limit is shown unless it is written here.
 */
import { BAND, SITE_URL } from '@/lib/band'
import { BAND_ID } from '@/lib/schema'
import { eventParts, isoWithOsloOffset, longDate, monthShort } from '@/lib/concerts'

export const JULEGAVE_PATH = '/julegave'

/** Share image: the four live photos on a ticket with the headline (public/og-julegave.jpg, 1200x630) */
export const JULEGAVE_OG_IMAGE = '/og-julegave.jpg'

/** The countdown in the hero runs to this day */
export const JULAFTEN = '2026-12-24'

/** Eidsfossfestivalen's Early Bird: «begrenset antall, senest t.o.m. 31. desember» (eidsfossmusikkforening.no) */
export const EARLY_BIRD_LAST_DAY = '2026-12-31'

export interface GiftConcert {
  /** Anchor on the page (/julegave#kafe-k) and @id in the structured data */
  id: string
  /** YYYY-MM-DD */
  date: string
  /** Small label above the title */
  kicker: string
  title: string
  /** One or two sentences under the address */
  text?: string
  venue: string
  street?: string
  postalCode?: string
  town: string
  /** "18:00". Leave out when it is not confirmed. */
  doors?: string
  start?: string
  ageLimit?: number
  /** NOK */
  price?: number
  /** The price is the cheapest ticket: shown as «fra 550 kr» */
  priceFrom?: boolean
  /** Last day the price holds (YYYY-MM-DD), such as the end of an Early Bird. Hidden after that day. */
  priceUntil?: string
  /** The public ticket link. Empty: the card says «Billettinfo kommer snart». */
  ticketUrl?: string
  /** Shown as «Billetter hos …». Defaults to the link's domain. */
  seller?: string
  /** Extra line under the ticket button */
  ticketNote?: string
  /** The ticket on sale, e.g. "Lørdagspass" */
  pass?: string
  /** Event page to show while there is no ticket link (the Facebook event) */
  infoUrl?: string
  support?: string
  organizer?: string
  festival?: { name: string; startDate: string; endDate: string }
  /** Highlights the Early Bird on this card until EARLY_BIRD_LAST_DAY */
  earlyBird?: boolean
  /** The seller's page said «på lager» when it was checked */
  inStock?: boolean
}

export const GIFT_CONCERTS: GiftConcert[] = [
  {
    // Underetasjen's own ticket page (14.12.2026): fredag 25.12.2026, start 20:00, 275 kr. No age limit given.
    id: 'underetasjen-gran',
    date: '2026-12-25',
    kicker: 'Konsert',
    title: '1. juledagsfest på Gran',
    text: 'Juledagskveld med bygderock og allsang. Start kvelden med shuffleboard eller dart før vi går på scenen.',
    venue: 'Underetasjen Bar & Scene',
    street: 'Storgata 28',
    postalCode: '2750',
    town: 'Gran',
    start: '20:00',
    price: 275,
    ticketUrl: 'https://www.underetasjen.no/produkt/1-juledagsfest-med-vagal/',
    seller: 'Underetasjen',
  },
  {
    id: 'slippfest-bann-gass',
    date: '2027-01-15',
    kicker: 'Albumslipp',
    title: 'Slippfest for «Bånn Gass»',
    text: 'Debutalbumet vårt kommer ut samme dag, og den kvelden feirer vi det sammen med dere.',
    venue: 'Stasjonsgaarden Kafe og Bar',
    street: 'Revåveien 2-4',
    postalCode: '3070',
    town: 'Sande i Vestfold',
    doors: '18:00',
    start: '23:00',
    ageLimit: 20,
    price: 325,
    // BILLETTLENKE: lim inn lenken her når billettsalget er offentlig, for eksempel ticketUrl: 'https://…'.
    // Kortet får da «Kjøp billett»-knappen. Tony 14.12.2026: lenken skal ikke deles ennå.
    ticketUrl: '',
  },
  {
    id: 'olsen-pa-hjornet',
    date: '2027-01-23',
    kicker: 'Konsert',
    title: 'Olsen på Hjørnet',
    venue: 'Olsen på Hjørnet',
    street: 'Stasjonsgata 2',
    postalCode: '3050',
    town: 'Mjøndalen',
    start: '21:00',
    ageLimit: 20,
    price: 250,
    support: 'Klausen & Eng',
    ticketUrl: 'https://tikkio.com/events/68079',
    seller: 'Tikkio',
    ticketNote: 'Servicegebyr 15 kr per billett, maks 30 kr per bestilling.',
    // The Facebook event, kept as sameAs in the structured data
    infoUrl: 'https://fb.me/e/7F7p7M0l1',
  },
  {
    id: 'kafe-k',
    date: '2027-04-03',
    kicker: 'Konsert',
    title: 'Kafé K',
    text: 'Bygderock med trøkk, stolthet og allsangfaktor.',
    venue: 'Kafé K',
    street: 'Storgata 174 C',
    postalCode: '3915',
    town: 'Porsgrunn',
    start: '21:00',
    price: 295,
    ticketUrl: 'https://kombinasjonbutikk.no/produkt/kafe-k-vagal-bygderock-med-trokk-stolthet-og-allsangfaktor/',
    seller: 'Kombinasjon',
  },
  {
    id: 'eidsfossfestivalen',
    date: '2027-06-26',
    kicker: 'Festival',
    title: 'Eidsfossfestivalen',
    text: 'Festivalen går 25. og 26. juni, og vi spiller lørdag. Også på plakaten: D.D.E., Plumbo, Dirty Deeds, Ole Gas og Roosterhouse.',
    venue: 'Eidsfoss Scene',
    town: 'Eidsfoss i Holmestrand',
    ageLimit: 18,
    // Fabnite: «fra 550 kr» plus service fee during the Early Bird (14.12.2026). Prices go up after 31.12, so it hides then.
    price: 550,
    priceFrom: true,
    priceUntil: EARLY_BIRD_LAST_DAY,
    ticketUrl: 'https://fabnite.com/no/events/eidsfossfestivalen-2027-festival-2027-06-25',
    seller: 'Fabnite',
    ticketNote: 'Velg lørdagspass eller helgepass. Serviceavgift kommer i tillegg.',
    festival: { name: 'Eidsfossfestivalen 2027', startDate: '2027-06-25', endDate: '2027-06-26' },
    earlyBird: true,
  },
  {
    id: 'hyggefestivalen',
    date: '2027-08-07',
    kicker: 'Festival',
    title: 'Hyggefestivalen',
    text: 'Festivalen går 6. og 7. august i Sande sentrum, og vi spiller lørdag.',
    venue: 'Gamle Haga skole',
    street: 'Skolegata 8',
    postalCode: '3070',
    town: 'Sande i Vestfold',
    ageLimit: 18,
    // Ticketmaster's Lørdagspass, the day we play: 990 kr including fees (checked 14.12.2026).
    // The festival's other tickets: https://www.ticketmaster.no/artist/hyggefestivalen-billetter/1308593
    price: 990,
    organizer: 'Seilet Events',
    ticketUrl: 'https://www.ticketmaster.no/event/940556604',
    seller: 'Ticketmaster',
    pass: 'Lørdagspass',
    ticketNote: 'Lørdagspasset gjelder dagen vi spiller. Festivalpass for begge dagene finnes også.',
    festival: { name: 'Hyggefestivalen 2027', startDate: '2027-08-06', endDate: '2027-08-07' },
  },
]

/** Concerts from today on (Norwegian date, YYYY-MM-DD), soonest first */
export function upcomingGiftConcerts(today: string): GiftConcert[] {
  return GIFT_CONCERTS.filter((concert) => concert.date >= today).sort((a, b) => a.date.localeCompare(b.date))
}

export function isEarlyBirdOn(concert: GiftConcert, today: string): boolean {
  return Boolean(concert.earlyBird && concert.ticketUrl) && today <= EARLY_BIRD_LAST_DAY
}

/** The price that holds today, or undefined when there is none or it has run out */
export function currentPrice(concert: GiftConcert, today: string): number | undefined {
  if (!concert.price) return undefined
  if (concert.priceUntil && today > concert.priceUntil) return undefined
  return concert.price
}

/** The big line on the ticket stub: «Pris 325 kr», «Early Bird fra 550 kr» or the pass to buy */
export function stubHighlight(concert: GiftConcert, today: string): { label: string; value: string } | null {
  const price = currentPrice(concert, today)
  if (price) {
    const label = isEarlyBirdOn(concert, today) ? 'Early Bird' : (concert.pass ?? 'Pris')
    return { label: concert.priceFrom ? `${label} fra` : label, value: `${price} kr` }
  }
  if (concert.pass) return { label: 'Billett', value: concert.pass }
  return null
}

/** Whole days from today to a date, both YYYY-MM-DD */
export function daysUntil(date: string, today: string): number {
  return Math.round((Date.parse(`${date}T12:00:00Z`) - Date.parse(`${today}T12:00:00Z`)) / 86_400_000)
}

const WEEKDAYS = ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag']

/** "fre", "15", "jan" for the calendar block, and "fredag 15. januar 2027" for screen readers */
export function dayParts(date: string) {
  const at = { datetime: `${date}T00:00:00` }
  const { day, weekday } = eventParts(at)
  return { weekdayShort: WEEKDAYS[weekday].slice(0, 3), day, monthShort: monthShort(at), full: `${WEEKDAYS[weekday]} ${longDate(at)}` }
}

/** "Revåveien 2-4, 3070 Sande i Vestfold" */
export function addressLine(concert: GiftConcert): string {
  const place = [concert.postalCode, concert.town].filter(Boolean).join(' ')
  return [concert.street, place].filter(Boolean).join(', ')
}

/** "Kombinasjon", or the ticket link's domain when no name is set */
export function sellerName(concert: GiftConcert): string {
  if (concert.seller) return concert.seller
  try {
    return new URL(concert.ticketUrl ?? '').hostname.replace(/^www\./, '')
  } catch {
    return 'billettselgeren'
  }
}

/** Ticket fields under the address: "Dører 18:00", "Aldersgrense 20 år" … */
export function concertFacts(concert: GiftConcert): Array<[string, string]> {
  const facts: Array<[string, string]> = []
  if (concert.doors) facts.push(['Dører', concert.doors])
  if (concert.start) facts.push([concert.doors ? 'Konsert' : 'Start', concert.start])
  if (concert.ageLimit) facts.push(['Aldersgrense', `${concert.ageLimit} år`])
  if (concert.support) facts.push(['Support', concert.support])
  if (concert.organizer) facts.push(['Arrangør', concert.organizer])
  return facts
}

/** A MusicEvent for the structured data. Offers only where a public ticket link exists. */
export function giftConcertNode(concert: GiftConcert, today: string): Record<string, unknown> {
  const url = `${SITE_URL}${JULEGAVE_PATH}#${concert.id}`
  const price = currentPrice(concert, today)
  const at = (time: string) => isoWithOsloOffset({ datetime: `${concert.date}T${time}:00` })
  return {
    '@type': 'MusicEvent',
    '@id': url,
    name: `Vågal: ${concert.title}`,
    description: concert.text ?? `Vågal spiller på ${concert.venue} i ${concert.town}.`,
    startDate: concert.start ? at(concert.start) : concert.date,
    ...(concert.doors ? { doorTime: at(concert.doors) } : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: concert.venue,
      address: {
        '@type': 'PostalAddress',
        ...(concert.street ? { streetAddress: concert.street } : {}),
        ...(concert.postalCode ? { postalCode: concert.postalCode } : {}),
        addressLocality: concert.town,
        addressCountry: 'NO',
      },
    },
    performer: [
      { '@type': 'MusicGroup', '@id': BAND_ID, name: BAND.name },
      ...(concert.support ? [{ '@type': 'PerformingGroup', name: concert.support }] : []),
    ],
    image: `${SITE_URL}${JULEGAVE_OG_IMAGE}`,
    url,
    ...(concert.infoUrl ? { sameAs: concert.infoUrl } : {}),
    // schema.org's own notation: "18-" means 18 and older
    ...(concert.ageLimit ? { typicalAgeRange: `${concert.ageLimit}-` } : {}),
    ...(concert.organizer ? { organizer: { '@type': 'Organization', name: concert.organizer } } : {}),
    ...(concert.festival
      ? {
          superEvent: {
            '@type': 'Festival',
            name: concert.festival.name,
            startDate: concert.festival.startDate,
            endDate: concert.festival.endDate,
          },
        }
      : {}),
    ...(concert.ticketUrl
      ? {
          offers: {
            // «Fra 550 kr» is the cheapest of several tickets: an AggregateOffer with lowPrice
            '@type': price && concert.priceFrom ? 'AggregateOffer' : 'Offer',
            url: concert.ticketUrl,
            ...(concert.pass ? { name: concert.pass } : {}),
            ...(price ? { [concert.priceFrom ? 'lowPrice' : 'price']: price, priceCurrency: 'NOK' } : {}),
            ...(price && concert.priceUntil ? { priceValidUntil: concert.priceUntil } : {}),
            ...(concert.inStock ? { availability: 'https://schema.org/InStock' } : {}),
          },
        }
      : {}),
  }
}

/** The "Julegave: konserter å gi bort" block in llms.txt */
export function giftConcertLlmsLines(today: string): string[] {
  const concerts = upcomingGiftConcerts(today)
  if (!concerts.length) return []
  return [
    '## Julegave: konserter å gi bort',
    '',
    ...concerts.map((concert) => {
      const where = concert.venue === concert.title ? concert.town : `${concert.venue}, ${concert.town}`
      const tickets = concert.ticketUrl ? `. Billetter: ${concert.ticketUrl}` : ''
      return `- ${dayParts(concert.date).full}: ${concert.title}, ${where}${tickets}`
    }),
    '',
  ]
}
