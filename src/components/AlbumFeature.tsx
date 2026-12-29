import { Link } from 'react-router-dom'
import { Play, Ticket } from 'lucide-react'
import { useNow } from '@/hooks/useNow'
import { useToday } from '@/hooks/useToday'
import { ALBUM, daysLeftOn, timeLeft } from '@/lib/album'
import { SPOTIFY_ARTIST_URL } from '@/lib/links'
import { osloToday } from '@/lib/songs'
import ServiceIcon from './ServiceIcon'

/** «fredag 15. januar» */
const RELEASE_DAY = new Intl.DateTimeFormat('nb-NO', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: 'Europe/Oslo',
}).format(new Date(`${ALBUM.releaseDate}T12:00:00Z`))

const UNITS = [
  { key: 'days', label: 'dager', spoken: 'dager' },
  { key: 'hours', label: 'timer', spoken: 'timer' },
  { key: 'minutes', label: 'min', spoken: 'minutter' },
  { key: 'seconds', label: 'sek', spoken: 'sekunder' },
] as const

type Unit = (typeof UNITS)[number]['key']

/** A gunmetal plate with one sharp notch in the top edge, like the steel plate on the album cover */
const PLATE =
  'flex min-w-0 flex-col items-center justify-center bg-[linear-gradient(180deg,#2b2b2b,#161616)] px-1 pt-1 text-center [clip-path:polygon(0_0,calc(72%_-_5px)_0,72%_6px,calc(72%_+_5px)_0,100%_0,100%_100%,0_100%)]'

/**
 * Text on the left, the album on the right from 768 px, about as tall as the
 * text. The empty first row takes any height the album has left over, so the
 * text stays at the bottom. --sq is the size of the cover from 768 px.
 */
const GRID =
  "grid grid-cols-1 [grid-template-areas:'kicker'_'title'_'album'_'meta'_'actions'] md:grid-cols-[minmax(0,1fr)_auto] md:grid-rows-[1fr_auto_auto_auto_auto] md:gap-x-8 md:[--sq:168px] md:[grid-template-areas:'._album'_'kicker_album'_'title_album'_'meta_album'_'actions_album'] lg:gap-x-12 lg:[--sq:200px] xl:[--sq:236px]"

/** The cover and the countdown are two squares of the same size, small on a phone held sideways */
const SQUARES =
  'mt-4 grid max-w-[440px] grid-cols-2 gap-2.5 [grid-area:album] max-md:landscape:max-w-[250px] md:mt-0 md:max-w-none md:grid-cols-[repeat(2,var(--sq))] md:self-end lg:gap-3'

/** From release day the countdown is gone and the cover stands alone, the same size */
const COVER_ONLY =
  'mt-4 w-[calc(50%_-_5px)] max-w-[215px] [grid-area:album] max-md:landscape:max-w-[120px] md:mt-0 md:w-[var(--sq)] md:max-w-none md:self-end'

/** The cover's width on screen (--sq, or half the width on phones), for picking a file from srcSet */
const COVER_SIZES =
  '(min-width: 1280px) 236px, (min-width: 1024px) 200px, (min-width: 768px) 168px, (min-width: 472px) 215px, calc(50vw - 21px)'

/** The outlined action on the poster, the same as «Alle tjenester» on a release */
const OUTLINE =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-none border border-white/40 bg-black/40 px-4 font-semibold text-[var(--color-text)] transition-colors hover:border-[var(--color-accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-hover)] md:px-5 lg:px-7'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * The debut album in the hero, in place of the latest single: the cover and a
 * countdown to release day, with tickets to the release party, then «ute nå»
 * with a link to listen. Docked at the bottom of the poster like the release
 * it replaces.
 */
export default function AlbumFeature() {
  const today = useToday()
  const now = useNow()
  // Until the clock starts the date decides, so the prebuilt HTML matches the first render
  const out = now === null ? today >= ALBUM.releaseDate : now >= ALBUM.releaseAt
  const partyTonight = out && (now === null ? today : osloToday()) === ALBUM.releaseDate

  const left = now === null ? null : timeLeft(now)
  const shown: Record<Unit, string> = {
    days: String(left ? left.days : daysLeftOn(today)),
    hours: left ? pad(left.hours) : '--',
    minutes: left ? pad(left.minutes) : '--',
    seconds: left ? pad(left.seconds) : '--',
  }

  const party = `Slippfest på ${ALBUM.party.place}`
  const meta = !out ? `${party} samme kveld.` : partyTonight ? `${party} i kveld.` : null

  const tickets = (className: string) => (
    <a
      href={ALBUM.party.ticketUrl}
      target="_blank"
      rel="noopener"
      aria-label={`Kjøp billett til slippfesten på ${ALBUM.party.place} (åpnes i ny fane)`}
      className={className}
    >
      <Ticket className="h-[18px] w-[18px]" aria-hidden="true" />
      Kjøp billett
    </a>
  )

  return (
    <div className="container-page w-full pb-6 md:pb-9 lg:pb-11">
      <div className={GRID}>
        <p className="kicker min-w-0 text-[var(--color-text)] [grid-area:kicker]">
          Debutalbum · {out ? 'ute nå' : RELEASE_DAY}
        </p>

        {/* On phones the cover is the title: the big one as well would push the text up over the band photos */}
        <h2 className="mt-2.5 min-w-0 break-words font-condensed font-bold uppercase leading-[0.9] text-[var(--color-accent)] [grid-area:title] max-md:sr-only md:text-[clamp(56px,7.4vw,76px)] lg:text-[clamp(80px,8.4vw,104px)]">
          {ALBUM.title}
        </h2>

        <div className={out ? COVER_ONLY : SQUARES}>
          <img
            src={ALBUM.cover.src}
            srcSet={ALBUM.cover.srcSet}
            sizes={COVER_SIZES}
            alt={`${ALBUM.title} cover`}
            width={640}
            height={640}
            className="aspect-square w-full border border-white/15 object-cover"
          />
          {!out && (
            <div role="timer" className="grid grid-cols-2 grid-rows-2 gap-2 lg:gap-2.5">
              {UNITS.map((unit) => (
                <div key={unit.key} className={PLATE}>
                  <span className="block font-condensed text-[clamp(32px,10.5vw,48px)] font-bold leading-none tabular-nums text-[var(--color-text)] max-md:landscape:text-[26px] md:text-[40px] lg:text-[54px] xl:text-[60px]">
                    {shown[unit.key]}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1 block font-condensed text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)] min-[360px]:text-xs max-md:landscape:mt-0.5 max-md:landscape:text-[10px] lg:mt-1.5 lg:text-sm"
                  >
                    {unit.label}
                  </span>
                  <span className="sr-only">{unit.spoken}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {meta && (
          <p className="mt-3.5 min-w-0 text-[15px] leading-snug text-white/85 [grid-area:meta] md:text-base">
            {meta}
          </p>
        )}

        <div className="mt-4 grid max-w-[440px] grid-cols-2 gap-2.5 [grid-area:actions] md:flex md:max-w-none md:flex-wrap md:gap-3">
          {out ? (
            <>
              <a
                href={ALBUM.spotifyUrl || SPOTIFY_ARTIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Lytt nå: ${ALBUM.title} på Spotify (åpnes i ny fane)`}
                className="btn px-4 md:px-5 lg:px-7"
              >
                <Play className="h-[18px] w-[18px] fill-current" aria-hidden="true" />
                Lytt nå
              </a>
              {partyTonight ? (
                tickets(OUTLINE)
              ) : (
                <Link to="/diskografi" className={OUTLINE}>
                  Alle utgivelser
                </Link>
              )}
            </>
          ) : ALBUM.presaveUrl ? (
            <>
              <a
                href={ALBUM.presaveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Pre-save ${ALBUM.title} på Spotify (åpnes i ny fane)`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-none bg-[#1DB954] px-4 font-semibold text-[#0A0A0A] transition-colors hover:bg-[#1ed760] md:px-5 lg:px-7"
              >
                <ServiceIcon name="spotify" size={20} />
                Pre-save
              </a>
              {tickets(OUTLINE)}
            </>
          ) : (
            <>
              {tickets('btn px-4 md:px-5 lg:px-7')}
              <a
                href={SPOTIFY_ARTIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Følg oss på Spotify (åpnes i ny fane)"
                className={OUTLINE}
              >
                <ServiceIcon name="spotify" size={20} className="text-[#1DB954]" />
                Følg oss
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
