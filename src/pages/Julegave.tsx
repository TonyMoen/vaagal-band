import { useEffect, useState, type CSSProperties } from "react"
import { Link } from "react-router-dom"
import { ArrowDown, Check, Clock, ExternalLink, Share2, Ticket } from "lucide-react"
import SEO from "@/components/SEO"
import JsonLd from "@/components/JsonLd"
import ServiceIcon from "@/components/ServiceIcon"
import { useHero } from "@/hooks/useHero"
import { useToday } from "@/hooks/useToday"
import { useBandMembers } from "@/hooks/useBandMembers"
import { SITE_URL, memberSentence } from "@/lib/band"
import { FACEBOOK_URL, INSTAGRAM_URL, SPOTIFY_ARTIST_URL } from "@/lib/links"
import { heroPanelSrc, heroPanels } from "@/lib/photos"
import { imageSrcSet } from "@/lib/sanity/image"
import { breadcrumbNode, graph, photoNode } from "@/lib/schema"
import { osloToday } from "@/lib/songs"
import {
  GIFT_CONCERTS,
  JULAFTEN,
  JULEGAVE_OG_IMAGE,
  JULEGAVE_PATH,
  addressLine,
  concertFacts,
  currentPrice,
  dayParts,
  daysUntil,
  giftConcertNode,
  isEarlyBirdOn,
  sellerName,
  stubHighlight,
  upcomingGiftConcerts,
  type GiftConcert,
} from "@/lib/julegave"
import type { HeroPanel } from "@/types/sanity"
import "@/styles/julegave.css"

/** Ticket sellers and event pages open in a new tab. noopener only, so the seller still sees the visit came from vaagalband.no. */
const NEW_TAB = { target: "_blank", rel: "noopener" } as const

/**
 * /julegave: every upcoming Vågal concert as a Christmas present. Each concert is
 * a ticket with its date, place, price and one button to the ticket seller.
 * The facts live in src/lib/julegave.ts; the Christmas look in src/styles/julegave.css.
 *
 * Everything that depends on the date is safe to prebuild: the countdown is
 * counted in the visitor's browser, and the Early Bird box and the concerts
 * follow useToday() (the build date first, then the real date).
 */
export default function Julegave() {
  const today = useToday()
  const { data: hero } = useHero()
  const panels = heroPanels(hero)
  const concerts = upcomingGiftConcerts(today)

  return (
    <>
      <SEO
        title="Julegave: gi bort en Vågal-konsert"
        rawTitle
        description="Gi bort en kveld med bygderock og norsk country. Her er alle Vågal-konsertene, med dato, sted, pris og hvor du kjøper billett."
        url={JULEGAVE_PATH}
        image={JULEGAVE_OG_IMAGE}
      />
      <JsonLd
        data={graph(
          ...concerts.map((concert) => giftConcertNode(concert, today)),
          ...panels.map((panel) => photoNode(panel, heroPanelSrc(panel), panel.alt)),
          breadcrumbNode([
            { name: "Hjem", path: "/" },
            { name: "Julegave", path: JULEGAVE_PATH },
          ])
        )}
      />

      <div className="pb-16 md:pb-24">
        <GiftHero panels={panels} />
        <EarlyBird today={today} />

        <section
          id="konserter"
          aria-labelledby="konserter-tittel"
          className="container-page scroll-mt-20 pt-10 md:pt-14 lg:scroll-mt-24"
        >
          <h2 id="konserter-tittel" className="section-title">
            Alle konsertene
          </h2>
          <p className="mt-2 max-w-2xl text-[15.5px] text-[var(--color-muted)]">
            Dato, sted og pris på ett sted. Billettselgeren åpnes i en ny fane.
          </p>
          {concerts.length > 0 ? (
            <ol className="mt-6 grid gap-4 md:gap-5">
              {concerts.map((concert) => (
                <li key={concert.id}>
                  <ConcertTicket concert={concert} today={today} />
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-6 text-[16px]">
              Disse konsertene er spilt.{" "}
              <Link to="/konserter" className="font-semibold text-[var(--color-accent-hover)] hover:underline">
                Se de neste konsertene
              </Link>
            </p>
          )}
        </section>

        <AboutAndFollow />
      </div>
    </>
  )
}

/**
 * The hero is itself a ticket: the four band photos on top with a little snow
 * and a gift tag, then the perforation, then the offer.
 */
function GiftHero({ panels }: { panels: HeroPanel[] }) {
  return (
    <section aria-labelledby="julegave-tittel" className="container-page pt-4 md:pt-8">
      <div className="jg-ticket">
        <div className="relative m-2 h-[clamp(164px,25svh,210px)] bg-black md:m-3 md:h-[260px] lg:h-[300px]">
          {panels.length > 0 && (
            <div className="absolute inset-0 flex gap-[2px]">
              {panels.map((panel) => (
                <PhotoPanel key={panel._key} panel={panel} />
              ))}
            </div>
          )}
          <div className="jg-snow" aria-hidden="true" />
          <Countdown />
          <span className="jg-tag" aria-hidden="true">
            God jul
          </span>
        </div>

        <div className="jg-perf grid grid-cols-1 gap-4 px-5 pb-6 pt-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-end md:gap-10 md:px-8 md:pb-9 md:pt-8 lg:px-10 lg:pb-10 lg:pt-9">
          <span className="jg-notch jg-notch--start" aria-hidden="true" />
          <span className="jg-notch jg-notch--end" aria-hidden="true" />
          <div className="min-w-0">
            <p className="kicker">Julegavetips</p>
            <h1
              id="julegave-tittel"
              className="mt-2 font-condensed text-[clamp(40px,12vw,56px)] font-bold uppercase leading-[0.92] text-[var(--color-text)] md:text-[60px] lg:text-[80px]"
            >
              Gi bort en kveld med <span className="text-[var(--color-accent-hover)]">Vågal</span>
            </h1>
          </div>
          <div className="min-w-0">
            <p className="text-[16.5px] leading-relaxed text-[var(--color-text)]/85 md:text-lg">
              Bygderock og norsk country, live. Her er alle konsertene vi har spikret. Velg en kveld, kjøp billetten og
              legg den under treet.
            </p>
            <a href="#konserter" className="btn mt-5 w-full md:w-auto md:px-7">
              Se konsertene
              <ArrowDown className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * One band photo in the hero. Phones and tablets get a slim crop around the
 * hotspot from the image CDN, wide screens the square original.
 */
function PhotoPanel({ panel }: { panel: HeroPanel }) {
  const focus = {
    "--x": `${(panel.hotspot?.x ?? 0.5) * 100}%`,
    "--y": `${(panel.hotspot?.y ?? 0.45) * 100}%`,
  } as CSSProperties

  return (
    <picture className="h-full min-w-0 flex-1">
      <source media="(max-width: 767px)" srcSet={imageSrcSet(panel, [120, 180, 270], { ratio: 2.25 })} sizes="25vw" />
      <source
        media="(max-width: 1023px)"
        srcSet={imageSrcSet(panel, [180, 270, 360, 540], { ratio: 1.5 })}
        sizes="25vw"
      />
      <img
        src={heroPanelSrc(panel)}
        srcSet={imageSrcSet(panel, [300, 600, 900])}
        sizes="(min-width: 1200px) 284px, 25vw"
        alt={panel.alt || ""}
        width={600}
        height={600}
        style={focus}
        className="h-full w-full bg-black object-cover [object-position:var(--x)_var(--y)]"
        fetchPriority="high"
      />
    </picture>
  )
}

/**
 * "10 dager til jul" on the photos. Counted in the visitor's browser after the
 * page has loaded, so the prebuilt HTML never carries a number that has gone
 * stale. Gone after julaften.
 */
function Countdown() {
  const [days, setDays] = useState<number | null>(null)

  useEffect(() => {
    setDays(daysUntil(JULAFTEN, osloToday()))
  }, [])

  if (days === null || days < 0) return null

  return (
    <p className="absolute left-3 top-3 z-[3] flex h-8 items-center gap-1.5 bg-[var(--color-bg)] px-2.5 font-condensed text-[14px] font-semibold uppercase leading-none tracking-[0.14em] text-[var(--color-text)] md:left-4 md:top-4 md:h-[38px] md:px-3.5 md:text-[17px]">
      {days === 0 ? (
        "Det er julaften"
      ) : (
        <>
          <span className="text-[var(--color-accent-hover)]">{days}</span>
          {days === 1 ? "dag til jul" : "dager til jul"}
        </>
      )}
    </p>
  )
}

/** Eidsfossfestivalen's Early Bird ends 31.12: the one real deadline on the page */
function EarlyBird({ today }: { today: string }) {
  const festival = GIFT_CONCERTS.find((concert) => isEarlyBirdOn(concert, today) && concert.date >= today)
  if (!festival?.ticketUrl) return null
  const price = currentPrice(festival, today)

  return (
    <section aria-labelledby="early-bird-tittel" className="container-page mt-4 md:mt-6">
      <div className="grid grid-cols-1 gap-4 border border-l-[3px] border-[var(--color-border)] border-l-[var(--color-accent)] bg-[var(--color-surface)] p-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8 md:p-6">
        <div className="min-w-0">
          <p className="kicker">Early Bird til og med 31. desember</p>
          <h2
            id="early-bird-tittel"
            className="mt-1.5 font-condensed text-[26px] font-bold uppercase leading-none text-[var(--color-text)] [text-wrap:balance] md:text-[30px]"
          >
            {festival.title} med D.D.E. og Plumbo
          </h2>
          <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-[var(--color-muted)]">
            Vi spiller {dayParts(festival.date).full}. Early Bird-billettene{" "}
            {price ? `koster fra ${price} kr` : "har rabattert pris"}, og det finnes et begrenset antall. Etter 31.
            desember går prisene opp, og festivalen har vært utsolgt to år på rad.
          </p>
        </div>
        <a
          href={festival.ticketUrl}
          {...NEW_TAB}
          className="btn w-full md:w-auto md:px-7"
          aria-label={`Kjøp Early Bird til ${festival.title} hos ${sellerName(festival)} (åpnes i ny fane)`}
        >
          <Ticket className="h-[18px] w-[18px]" aria-hidden="true" />
          Kjøp Early Bird
        </a>
      </div>
    </section>
  )
}

/**
 * Line breaks for card titles: "Eidsfossfestivalen" may break as "Eidsfoss-festivalen"
 * on a narrow phone instead of overflowing, and a «quoted title» never breaks inside.
 */
const titleForDisplay = (title: string) =>
  title
    .replace(/(\p{L})(festivalen)/u, "$1­$2")
    .replace(/«[^»]+»/g, (quoted) => quoted.replace(/ /g, " "))

/**
 * One concert as a ticket: calendar date, what and where, the ticket fields,
 * and a tear-off stub with the price and the button. The stub sits under the
 * details on phones and to the right of them from 768 px.
 */
function ConcertTicket({ concert, today }: { concert: GiftConcert; today: string }) {
  const titleId = `${concert.id}-tittel`
  const facts = concertFacts(concert)
  const highlight = stubHighlight(concert, today)

  return (
    <article
      id={concert.id}
      aria-labelledby={titleId}
      className="jg-ticket scroll-mt-20 md:grid md:grid-cols-[minmax(0,1fr)_248px] lg:scroll-mt-24 lg:grid-cols-[minmax(0,1fr)_280px]"
    >
      <div className="grid grid-cols-[60px_minmax(0,1fr)] gap-4 p-4 pb-6 md:grid-cols-[84px_minmax(0,1fr)] md:gap-6 md:p-6 lg:p-7">
        <CalendarDate date={concert.date} />
        <div className="min-w-0">
          <p className="kicker">{concert.kicker}</p>
          <h3
            id={titleId}
            className="mt-1 font-condensed text-[clamp(26px,7.6vw,30px)] font-bold uppercase leading-[0.95] text-[var(--color-text)] [text-wrap:balance] md:text-[36px]"
          >
            {titleForDisplay(concert.title)}
          </h3>
          <p className="mt-2 text-[15px] leading-snug">
            {concert.venue !== concert.title && (
              <span className="block font-semibold text-[var(--color-text)]">{concert.venue}</span>
            )}
            <span className="block text-[var(--color-muted)]">{addressLine(concert)}</span>
          </p>
          {concert.text && (
            <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-[var(--color-text)]/85 [text-wrap:pretty]">
              {concert.text}
            </p>
          )}
          {facts.length > 0 && (
            <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {facts.map(([label, value]) => (
                <div key={label} className="min-w-0">
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
                    {label}
                  </dt>
                  <dd className="mt-1 font-condensed text-[21px] font-bold leading-none text-[var(--color-text)]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      <div className="jg-stub grid content-center gap-3 px-4 pb-4 pt-6 md:px-6 md:py-6">
        <span className="jg-notch jg-notch--start" aria-hidden="true" />
        <span className="jg-notch jg-notch--end" aria-hidden="true" />
        {highlight && (
          <p className="flex items-baseline justify-between gap-3 md:block">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
              {highlight.label}
            </span>
            <span className="font-condensed text-[28px] font-bold leading-none text-[var(--color-text)] md:mt-1.5 md:block md:text-[32px]">
              {highlight.value}
            </span>
          </p>
        )}
        <TicketAction concert={concert} />
      </div>
    </article>
  )
}

/** A tear-off calendar sheet: weekday on the orange strip, the day big, the month under it */
function CalendarDate({ date }: { date: string }) {
  const parts = dayParts(date)
  return (
    <time dateTime={date} className="flex flex-col self-start text-center">
      <span className="sr-only">{parts.full}</span>
      <span
        aria-hidden="true"
        className="bg-[var(--color-accent)] py-1 pl-[0.16em] font-condensed text-[13px] font-bold uppercase leading-none tracking-[0.16em] text-[#0A0A0A] md:py-1.5 md:text-[15px]"
      >
        {parts.weekdayShort}
      </span>
      <span
        aria-hidden="true"
        className="border-x border-[var(--color-tertiary)] bg-[var(--color-bg)] pt-2 font-condensed text-[34px] font-bold leading-none text-[var(--color-text)] md:text-[46px]"
      >
        {parts.day}
      </span>
      <span
        aria-hidden="true"
        className="border-x border-b border-[var(--color-tertiary)] bg-[var(--color-bg)] pb-2 pl-[0.14em] pt-1 text-[12px] font-semibold uppercase leading-none tracking-[0.14em] text-[var(--color-muted)] md:text-[13px]"
      >
        {parts.monthShort}
      </span>
    </time>
  )
}

/** The stub's action: buy, see the event page, or "billettinfo kommer snart" until a link is added */
function TicketAction({ concert }: { concert: GiftConcert }) {
  const where = `${concert.title}, ${concert.town}, ${dayParts(concert.date).full}`

  if (concert.ticketUrl) {
    const seller = sellerName(concert)
    return (
      <>
        <a
          href={concert.ticketUrl}
          {...NEW_TAB}
          className="btn w-full"
          aria-label={`Kjøp billett til ${where}, hos ${seller} (åpnes i ny fane)`}
        >
          <Ticket className="h-[18px] w-[18px]" aria-hidden="true" />
          Kjøp billett
        </a>
        <p className="text-[13.5px] leading-snug text-[var(--color-muted)]">
          Billetter hos {seller}.{concert.ticketNote ? ` ${concert.ticketNote}` : ""}
        </p>
      </>
    )
  }

  if (concert.infoUrl) {
    return (
      <>
        <a
          href={concert.infoUrl}
          {...NEW_TAB}
          className="btn-outline w-full"
          aria-label={`Se på Facebook: ${where} (åpnes i ny fane)`}
        >
          Se på Facebook
          <ExternalLink className="h-[17px] w-[17px]" aria-hidden="true" />
        </a>
        <p className="text-[13.5px] leading-snug text-[var(--color-muted)]">Følg arrangementet for tid og billetter.</p>
      </>
    )
  }

  return (
    <>
      <p className="flex min-h-[48px] items-center justify-center gap-2 border border-dashed border-[#4A4A4A] px-4 text-center font-semibold text-[var(--color-text)]/85">
        <Clock className="h-[18px] w-[18px] flex-none text-[var(--color-accent-hover)]" aria-hidden="true" />
        Billettinfo kommer snart
      </p>
      <a
        href={FACEBOOK_URL}
        {...NEW_TAB}
        className="inline-flex min-h-[44px] items-center justify-center text-[14.5px] font-semibold text-[var(--color-accent-hover)] hover:underline"
        aria-label="Følg oss for billettinfo på Facebook (åpnes i ny fane)"
      >
        Følg oss for billettinfo
      </a>
    </>
  )
}

/** Who Vågal is, for whoever buys the present without knowing us, and where to hear about new dates */
function AboutAndFollow() {
  const { data: members } = useBandMembers()
  const lineup = members?.length
    ? memberSentence(members)
    : "Marius Presthaug (vokal), Torstein Vala (gitar), Tony Portås (bass) og Truls Vennman (trommer)"

  return (
    <section aria-labelledby="hor-tittel" className="container-page pt-12 md:pt-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10">
        <div className="min-w-0">
          <h2 id="hor-tittel" className="section-title">
            Hør oss før du gir oss bort
          </h2>
          <p className="mt-4 max-w-3xl text-[16.5px] leading-relaxed md:text-lg">
            Vågal er et av Norges mest populære nye bygdeband, fra Notodden i Telemark. Vi spiller bygderock og norsk
            country med egne låter, som «Rådebank», «I baksetet i min Chevrolet», «Bygdegutt», «Dølahest»,
            «Hjortejakt» og «Bergtatt».
          </p>
          <p className="mt-3 max-w-3xl text-[15.5px] leading-relaxed text-[var(--color-muted)]">I bandet: {lineup}.</p>
          <div className="mt-5 grid grid-cols-1 gap-2.5 md:flex md:gap-3">
            <a
              href={SPOTIFY_ARTIST_URL}
              {...NEW_TAB}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-none bg-[#1DB954] px-5 font-semibold text-[#0A0A0A] transition-colors hover:bg-[#1ed760] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-hover)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] md:px-7"
              aria-label="Hør Vågal på Spotify (åpnes i ny fane)"
            >
              <ServiceIcon name="spotify" size={20} />
              Hør Vågal på Spotify
            </a>
            <Link to="/bandet" className="btn-outline md:px-7">
              Møt bandet
            </Link>
          </div>
        </div>

        <aside
          aria-labelledby="beskjed-tittel"
          className="min-w-0 self-start border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
        >
          <h2 id="beskjed-tittel" className="font-condensed text-[26px] font-bold uppercase leading-none">
            Få beskjed først
          </h2>
          <p className="mt-2 text-[15.5px] text-[var(--color-muted)]">Følg oss for billettslipp og nye datoer.</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <a
              href={FACEBOOK_URL}
              {...NEW_TAB}
              className="btn-outline px-3"
              aria-label="Følg oss på Facebook (åpnes i ny fane)"
            >
              Facebook
            </a>
            <a
              href={INSTAGRAM_URL}
              {...NEW_TAB}
              className="btn-outline px-3"
              aria-label="Følg oss på Instagram (åpnes i ny fane)"
            >
              Instagram
            </a>
            <ShareButton />
          </div>
          <Link
            to="/konserter"
            className="mt-3 inline-flex min-h-[44px] items-center text-[15px] font-semibold text-[var(--color-accent-hover)] hover:underline"
          >
            Alle konserter &rarr;
          </Link>
        </aside>
      </div>
    </section>
  )
}

/** Opens the phone's share sheet; on a computer it copies the address instead */
function ShareButton() {
  const [copied, setCopied] = useState(false)
  const url = `${SITE_URL}${JULEGAVE_PATH}`

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Julegavetips: gi bort en kveld med Vågal", url })
      } catch {
        // The share sheet was closed
      }
      return
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt("Kopier lenken:", url)
    }
  }

  return (
    <button type="button" onClick={share} className="btn-outline col-span-2 px-3">
      {copied ? (
        <Check className="h-[18px] w-[18px]" aria-hidden="true" />
      ) : (
        <Share2 className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? "Lenken er kopiert" : "Del julegavetipset"}</span>
    </button>
  )
}
