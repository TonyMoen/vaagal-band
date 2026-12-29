import { RELEASE_PARTY_TICKETS_URL } from '@/lib/links'
import cover240 from '@/assets/bann-gass-cover-240.webp'
import cover360 from '@/assets/bann-gass-cover-360.webp'
import cover480 from '@/assets/bann-gass-cover-480.webp'
import cover640 from '@/assets/bann-gass-cover-640.webp'
import type { Release } from '@/types/sanity'

export interface Album {
  title: string
  /** Release day in Norway (YYYY-MM-DD). Streaming services open it at midnight. */
  releaseDate: string
  /** Midnight on release day in Norway, as a timestamp */
  releaseAt: number
  /** From this day the hero shows the latest release from Sanity again */
  heroUntil: string
  /** Spotify pre-save or Countdown Page. While empty the hero asks people to follow Vågal on Spotify. */
  presaveUrl: string
  /** The album on Spotify, for «Lytt nå» from release day. While empty the button opens the artist page. */
  spotifyUrl: string
  /** The release party the same evening */
  party: { place: string; ticketUrl: string }
  /** The approved cover in web sizes, made from the 3000 px delivery file (utgivelser/cover-bann-gass/industri-2 in the band folder) */
  cover: { src: string; srcSet: string }
}

/**
 * The debut album. Until release day the homepage hero counts down to it in
 * place of the latest single. From release day it says the album is out, until
 * the album is out in Sanity (the usual release feature then shows it with its
 * cover) or until heroUntil.
 */
export const ALBUM: Album = {
  title: 'Bånn Gass',
  releaseDate: '2027-01-15',
  // January is winter time in Norway, UTC+1
  releaseAt: Date.parse('2027-01-15T00:00:00+01:00'),
  heroUntil: '2027-03-01',
  presaveUrl: '',
  spotifyUrl: '',
  party: { place: 'Stasjonsgaarden i Sande', ticketUrl: RELEASE_PARTY_TICKETS_URL },
  cover: {
    src: cover480,
    srcSet: `${cover240} 240w, ${cover360} 360w, ${cover480} 480w, ${cover640} 640w`,
  },
}

/** True while the homepage hero promotes the album instead of the latest release */
export function albumInHero(
  today: string,
  latest: Pick<Release, 'releaseType' | 'releaseDate'> | null
): boolean {
  if (today >= ALBUM.heroUntil) return false
  const outInSanity =
    latest?.releaseType === 'album' && latest.releaseDate >= ALBUM.releaseDate && latest.releaseDate <= today
  return !outInSanity
}

/** Whole days left at any time on the given Norwegian date. The countdown shows this before its clock starts. */
export function daysLeftOn(today: string): number {
  const days = (Date.parse(`${ALBUM.releaseDate}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86_400_000
  return Math.max(0, days - 1)
}

/** Days, hours, minutes and seconds until the album is out, all 0 from then on */
export function timeLeft(now: number) {
  const s = Math.max(0, Math.floor((ALBUM.releaseAt - now) / 1000))
  return {
    days: Math.floor(s / 86_400),
    hours: Math.floor(s / 3_600) % 24,
    minutes: Math.floor(s / 60) % 60,
    seconds: s % 60,
  }
}
