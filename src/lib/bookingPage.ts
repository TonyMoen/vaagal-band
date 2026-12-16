/**
 * What the booking page says: numbers, songs, gigs, press and files. Change them here.
 * The questions are in BOOKING_FAQ (band.ts), because llms.txt and the structured data use them too.
 */

/** The day «Bånn Gass» comes out. The page says "15. januar" until then and "ute nå" from that day. */
export const ALBUM_RELEASE_DATE = '2027-01-15'

export const MONTHLY_LISTENERS = '40 000+'

export const NUMBERS = [
  { value: 'Nr. 1', text: 'på Spotify topp 50 med «Rådebank»' },
  { value: 'Nr. 7', text: 'på Spotify topp 50 med «I\u00a0baksetet i min Chevrolet»' },
  { value: '2,3 mill.', text: 'avspillinger på Spotify, bare på de fem mest spilte låtene' },
  { value: 'Utsolgt', text: 'på Hustveitlåven og Skotselv Bygdefestival i\u00a02026' },
]

export interface TopSong {
  title: string
  /** Spotify plays, rounded down to the nearest thousand (16 Dec 2026) */
  plays: string
  url: string
  /** Shown under the title until the album is out */
  note?: string
}

export const TOP_SONGS: TopSong[] = [
  { title: 'Rådebank', plays: '1 107 000', url: 'https://open.spotify.com/album/3M3HGg6IZWMAyuhslsMkYs' },
  { title: 'I baksetet i min Chevrolet', plays: '892 000', url: 'https://open.spotify.com/track/6s33RXuE67uGVirZkdpzmr' },
  { title: 'Dølahest', plays: '184 000', url: 'https://open.spotify.com/track/4WzVg68enQTGxzFmGBUQ5F' },
  { title: 'Hjortejakt', plays: '150 000', url: 'https://open.spotify.com/track/37NFHSBxJoHawUduSYdo4y' },
  {
    title: 'Bergtatt',
    plays: '24 000',
    url: 'https://open.spotify.com/track/0uT6q1ZGNZySjrYXwEGEx3',
    note: 'Nyeste låt, ute 30. oktober 2026',
  },
]

export const VIDEO = {
  title: 'Øst til vest',
  url: 'https://www.youtube.com/watch?v=5RKw6rMlKwg',
  note: 'Klippet fra konserter og bilturer i 2025.',
}

export interface Gig {
  /** YYYY-MM-DD */
  date: string
  name: string
  place: string
  soldOut?: boolean
}

/** A gig moves from "Booket" to "Her har vi spilt" by itself the day after. */
const GIGS: Gig[] = [
  { date: '2027-08-07', name: 'Hyggefestivalen', place: 'Sande' },
  { date: '2027-06-26', name: 'Eidsfossfestivalen', place: 'Eidsfoss' },
  { date: '2026-10-24', name: 'Skotselv Bygdefestival', place: 'Øvre Eiker', soldOut: true },
  { date: '2026-06-19', name: 'Kamerinafestivalen', place: 'Hovin, Tinn' },
  { date: '2026-06-13', name: 'Nannestadfestivalen', place: 'Nannestad' },
  { date: '2026-05-09', name: 'Hustveitlåven', place: 'Notodden', soldOut: true },
  { date: '2026-04-17', name: 'Solfesten', place: 'Rjukan' },
  { date: '2025-06-14', name: 'Slåttefestivalen', place: 'Hjartdal' },
  { date: '2025-06-07', name: 'Sommerbust', place: 'Kristiansand' },
]

/** Heading over the coming gigs in GIGS */
export const BOOKED_HEADING = 'Booket sommeren 2027'

export const PUBS =
  'Og på puber som Bellman på Notodden, Gamle Norge på Kongsberg, Banken i Lillesand og Olsen på Hjørnet i Mjøndalen.'

/** Newest first */
export function playedGigs(today: string): Gig[] {
  return GIGS.filter((gig) => gig.date < today).sort((a, b) => b.date.localeCompare(a.date))
}

/** Soonest first */
export function bookedGigs(today: string): Gig[] {
  return GIGS.filter((gig) => gig.date >= today).sort((a, b) => a.date.localeCompare(b.date))
}

/**
 * Files in public/filer, open to everyone. The riders are made with tools/lag-rider.py in the band folder
 * (Desktop/Vågal). One file each, because the booking agency adds them to its contracts one by one.
 */
export const TECH_FILES = [
  { name: 'Teknisk rider', detail: 'PDF, 1 side', href: '/filer/vaagal-teknisk-rider.pdf' },
  { name: 'Inputliste', detail: 'PDF, 16 kanaler', href: '/filer/vaagal-inputliste.pdf' },
  { name: 'Stageplot', detail: 'PDF, hvem som står hvor', href: '/filer/vaagal-stageplot.pdf' },
]

export const FILES = [...TECH_FILES, { name: 'Logo', detail: 'PNG', href: '/filer/vaagal-logo.png' }]

/** Only on /arrangor: the band agrees on food and drinks from place to place, so it is not on the booking page. */
export const HOSPITALITY_RIDER = '/filer/vaagal-hospitality-rider.pdf'

/** Text the organiser copies into the Facebook event, with the gaps to fill in */
export const EVENT_TEXT = `Vågal og [arrangør] inviterer til en skikkelig bygdefest [dato]. Hold av datoen!

Vi lover høy energi, sceneshow og kjente slagere som «Rådebank» og «I baksetet i min Chevrolet».

Sted: [sted]
Dørene åpner: [tid]
Aldersgrense: [aldersgrense]
Billetter: [lenke]`
