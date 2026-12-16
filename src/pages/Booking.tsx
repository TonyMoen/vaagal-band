import { Helmet } from "react-helmet-async"
import { Phone } from "lucide-react"
import posterFont from "@fontsource/big-shoulders-display/files/big-shoulders-display-latin-900-normal.woff2?url"
import SEO from "../components/SEO"
import JsonLd from "../components/JsonLd"
import FaqList from "../components/FaqList"
import ServiceIcon from "../components/ServiceIcon"
import BookingForm from "../components/booking/BookingForm"
import EventText from "../components/booking/EventText"
import ShortcutBar from "../components/booking/ShortcutBar"
import VideoPoster from "../components/booking/VideoPoster"
import { PlayIcon } from "../components/booking/icons"
import s from "../components/booking/booking.module.css"
import { useBandMembers } from "@/hooks/useBandMembers"
import { useToday } from "@/hooks/useToday"
import { BAND, BOOKING_FAQ, SITE_URL } from "@/lib/band"
import {
  ALBUM_RELEASE_DATE,
  BOOKED_HEADING,
  FILES,
  MONTHLY_LISTENERS,
  NUMBERS,
  PUBS,
  TOP_SONGS,
  VIDEO,
  bookedGigs,
  playedGigs,
} from "@/lib/bookingPage"
import type { Gig } from "@/lib/bookingPage"
import { SPOTIFY_ARTIST_URL } from "@/lib/links"
import { bandNode, breadcrumbNode, faqNode, graph, photoNode } from "@/lib/schema"
import { cn } from "@/lib/utils"
import hero1440 from "@/assets/booking/hero-1440.webp"
import hero2000 from "@/assets/booking/hero-2000.webp"
import hero3000 from "@/assets/booking/hero-3000.webp"
import heroPhone640 from "@/assets/booking/hero-phone-640.webp"
import heroPhone1000 from "@/assets/booking/hero-phone-1000.webp"
import heroPhone1400 from "@/assets/booking/hero-phone-1400.webp"
import heroPhone2100 from "@/assets/booking/hero-phone-2100.webp"
import band1440 from "@/assets/booking/band-1440.webp"
import band2600 from "@/assets/booking/band-2600.webp"
import band3840 from "@/assets/booking/band-3840.webp"
import bandPhone640 from "@/assets/booking/band-phone-640.webp"
import bandPhone1200 from "@/assets/booking/band-phone-1200.webp"
import bandPhone1600 from "@/assets/booking/band-phone-1600.webp"
import barn720 from "@/assets/booking/barn-720.webp"
import barn1400 from "@/assets/booking/barn-1400.webp"
import hall1400 from "@/assets/booking/hall-1400.webp"
import hall2200 from "@/assets/booking/hall-2200.webp"
import hallPhone640 from "@/assets/booking/hall-phone-640.webp"
import hallPhone1100 from "@/assets/booking/hall-phone-1100.webp"
import hallPhone1500 from "@/assets/booking/hall-phone-1500.webp"
import album480 from "@/assets/booking/album-480.webp"
import album1000 from "@/assets/booking/album-1000.webp"
import album1300 from "@/assets/booking/album-1300.webp"
import press1 from "@/assets/booking/press-1.webp"
import press2 from "@/assets/booking/press-2.webp"
import press3 from "@/assets/booking/press-3.webp"

/** Every stage and press photo on the page. Named in the structured data, never on the page itself. */
const PHOTO_CREDIT = { credit: "Stine Heimsvik / Heimsvik foto" }

const PHONE = "(max-width: 767px)"

const PRESS_PHOTOS = [
  { src: press1, height: 325, alt: "Pressebilde: de fire i Vågal på rad" },
  { src: press2, height: 331, alt: "Pressebilde: Vågal foran en låve" },
  { src: press3, height: 306, alt: "Pressebilde: Vågal på scenen" },
]

/**
 * Booking page for organisers: festivals, bygdefester, pubs, company parties and weddings.
 * It sells the band first, then holds everything they need: what it takes, a form for
 * date and price, and the files for the poster and the stage.
 * The numbers, songs, gigs and files are in lib/bookingPage.ts, the questions in lib/band.ts.
 */
export default function Booking() {
  const today = useToday()
  const { data: members } = useBandMembers()
  const albumIsOut = today >= ALBUM_RELEASE_DATE
  const booked = bookedGigs(today)

  return (
    <div className={s.page}>
      <SEO
        title="Book Vågal: populært band til fest, bygdefest og festival"
        rawTitle
        description="Book Vågal, et populært norsk bygdeband fra Notodden: bygderock og norsk country med allsang, 2 × 45 minutter, over hele Norge. Band til festival, bygdefest, firmafest, julebord og bryllup."
        image="/og-booking.jpg"
        url="/booking"
      />
      <Helmet>
        <link rel="preload" href={posterFont} as="font" type="font/woff2" crossOrigin="anonymous" />
      </Helmet>
      <JsonLd
        data={graph(
          bandNode({ members: members ?? [] }),
          faqNode(BOOKING_FAQ),
          breadcrumbNode([
            { name: "Hjem", path: "/" },
            { name: "Booking", path: "/booking" },
          ]),
          photoNode(PHOTO_CREDIT, SITE_URL + hero2000, "Vågal på Skotselv Bygdefestival"),
          photoNode(PHOTO_CREDIT, SITE_URL + band2600, "Hele Vågal på scenen på Skotselv Bygdefestival"),
          photoNode(PHOTO_CREDIT, SITE_URL + hall2200, "Vågal foran publikum på Skotselv Bygdefestival")
        )}
      />

      <section id="topp" className={s.hero}>
        <picture>
          <source
            media="(max-width: 1023px)"
            srcSet={`${heroPhone640} 640w, ${heroPhone1000} 1000w, ${heroPhone1400} 1400w, ${heroPhone2100} 2100w`}
            sizes="100vw"
            width={1000}
            height={1347}
          />
          <img
            src={hero2000}
            srcSet={`${hero1440} 1440w, ${hero2000} 2000w, ${hero3000} 3000w`}
            sizes="(min-width: 1500px) 1500px, 100vw"
            alt="Vågal på scenen på Skotselv Bygdefestival"
            width={2000}
            height={1249}
            fetchPriority="high"
          />
        </picture>
        <div className={cn("container-page", s.heroText)}>
          <h1>
            <span className={s.hook}>
              Bygdeband som <br className={s.phoneBreak} />
              skaper <br className={s.wideBreak} />
              bra liv <br className={s.phoneBreak} />
              og god stemning!{" "}
            </span>
            <span className={s.book}>Book Vågal.</span>
          </h1>
          <p>
            Bygderock og norsk country fra Notodden, med egne låter folk synger med på. Mangler dere lydanlegg, ordner
            vi det. Vi spiller over hele Norge.
          </p>
        </div>
      </section>

      <section className={s.numbers} aria-label="Vågal i tall">
        <div className="container-page">
          <ul>
            <li className={s.listeners}>
              <strong>{MONTHLY_LISTENERS}</strong>
              <div>
                <p>månedlige lyttere</p>
                <a href={SPOTIFY_ARTIST_URL} target="_blank" rel="noopener noreferrer">
                  <ServiceIcon name="spotify" size={20} className={s.spotify} />
                  Åpne i Spotify
                </a>
              </div>
            </li>
            {NUMBERS.map(({ value, text }) => (
              <li key={value}>
                <strong>{value}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <p className={s.google}>
            Googler du <b>«populære bygdeband»</b>, kommer vi opp som forslag sammen med Rotlaus, Vassendgutane,
            Crashville og Plumbo.
          </p>
        </div>
      </section>

      <section className={cn(s.section, s.band)} aria-labelledby="hor-oss">
        <div className="container-page">
          <h2 id="hor-oss" className={s.title}>
            Hør oss først
          </h2>
          <div className={s.listen}>
            <div>
              <VideoPoster />
              <p className={s.note}>{VIDEO.note}</p>
            </div>
            <div className={s.songs}>
              <h3>
                <ServiceIcon name="spotify" size={24} className={s.spotify} />
                Mest spilt på Spotify
              </h3>
              <ol>
                {TOP_SONGS.map(({ title, plays, url, note }) => (
                  <li key={title}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      <PlayIcon size={18} />
                      <span>
                        {title}
                        {note && !albumIsOut && <small>{note}</small>}
                      </span>
                      <span className={s.plays}>{plays}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <a href={SPOTIFY_ARTIST_URL} target="_blank" rel="noopener noreferrer" className="btn">
                <ServiceIcon name="spotify" size={22} />
                Åpne Vågal i Spotify
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={s.album} aria-labelledby="albumet">
        <div className={s.albumPhoto}>
          <picture>
            <source
              media={PHONE}
              srcSet={`${bandPhone640} 640w, ${bandPhone1200} 1200w, ${bandPhone1600} 1600w`}
              sizes="100vw"
              width={1200}
              height={900}
            />
            <img
              src={band2600}
              srcSet={`${band1440} 1440w, ${band2600} 2600w, ${band3840} 3840w`}
              sizes="100vw"
              alt="Hele Vågal på scenen: gitar, vokal, trommer og bass"
              width={2600}
              height={1031}
              loading="lazy"
            />
          </picture>
        </div>
        <div className={cn("container-page", s.albumText)}>
          <div>
            <h2 id="albumet">
              <span>Nytt album </span>
              <span className={s.when}>{albumIsOut ? "ute nå" : "15. januar"}</span>
            </h2>
            <p>
              «Bånn Gass» {albumIsOut ? "kom" : "er ute"} 15. januar 2027, og 3 til 4 nye låter kommer før høsten. Book
              oss i 2027, så får dere et band folk hører nytt fra mens dere selger billetter.
            </p>
          </div>
          <img
            className={s.cover}
            src={album1000}
            srcSet={`${album480} 480w, ${album1000} 1000w, ${album1300} 1300w`}
            sizes="(min-width: 1200px) 432px, (min-width: 768px) 36vw, 100vw"
            alt="Coveret til albumet «Bånn Gass»"
            width={1000}
            height={1000}
            loading="lazy"
          />
        </div>
      </section>

      <section className={s.section} aria-labelledby="slik-ser-det-ut">
        <div className="container-page">
          <h2 id="slik-ser-det-ut" className={s.title}>
            Slik ser det ut når Vågal spiller
          </h2>
          <p className={s.lead}>
            Vi får høre fra både arrangører og publikum at vi er meget gode på å skape allsang og liv.
          </p>
          <div className={s.nights}>
            <figure className={s.barn}>
              <img
                src={barn1400}
                srcSet={`${barn720} 720w, ${barn1400} 1400w`}
                sizes="(min-width: 1200px) 430px, (min-width: 768px) 36vw, 100vw"
                alt="Fullt hus på Hustveitlåven: publikum foran scenen, under lysslynger i taket"
                width={1400}
                height={1680}
                loading="lazy"
              />
              <figcaption>
                <b>Hustveitlåven, Notodden</b>
                <span className={s.soldOut}>Utsolgt</span>
                <span>9. mai 2026</span>
              </figcaption>
              <blockquote className={s.paper}>
                <p>«Full fest på Hustveitlåven»</p>
                <a
                  href="https://www.telen.no/full-fest-pa-hustveitlaven-se-hvem-som-var-der/g/5-75-925700"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Telen, 10. mai 2026
                </a>
              </blockquote>
            </figure>
            <figure className={s.hall}>
              <picture>
                <source
                  media={PHONE}
                  srcSet={`${hallPhone640} 640w, ${hallPhone1100} 1100w, ${hallPhone1500} 1500w`}
                  sizes="100vw"
                  width={1100}
                  height={902}
                />
                <img
                  src={hall2200}
                  srcSet={`${hall1400} 1400w, ${hall2200} 2200w`}
                  sizes="(min-width: 1200px) 930px, 62vw"
                  alt="Vågal sett bakfra på scenen i Skotselv flerbrukshall, med gnister og publikum foran"
                  width={2200}
                  height={1372}
                  loading="lazy"
                />
              </picture>
              <figcaption>
                <b>Skotselv Bygdefestival</b>
                <span className={s.soldOut}>Utsolgt</span>
                <span>24. oktober 2026, 800 i hallen</span>
              </figcaption>
              <blockquote className={s.paper}>
                <p>«Samlet bygda til fest»</p>
                <a
                  href="https://www.eikerbladet.no/samlet-bygda-til-fest-se-hvem-som-tok-turen/g/80-58-3246"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Eikerbladet, 25. oktober 2026
                </a>
              </blockquote>
            </figure>
          </div>
        </div>
      </section>

      <section className={cn(s.section, s.flush)}>
        <div className={cn("container-page", s.gigs)}>
          <div>
            <h2 className={s.title}>Her har vi spilt</h2>
            <GigList gigs={playedGigs(today)} />
            <p>{PUBS}</p>
          </div>
          {booked.length > 0 && (
            <div>
              <h2 className={s.title}>{BOOKED_HEADING}</h2>
              <GigList gigs={booked} />
            </div>
          )}
        </div>
      </section>

      <section className={cn(s.section, s.flush)} aria-labelledby="sporsmal">
        <div className="container-page">
          <h2 id="sporsmal" className={s.title}>
            Spørsmål fra arrangører
          </h2>
          <div className={s.questions}>
            <FaqList items={BOOKING_FAQ} openFirst />
          </div>
        </div>
      </section>

      <section id="send" className={cn(s.section, s.flush, s.request)} aria-labelledby="send-dato">
        <div className="container-page">
          <h2 id="send-dato" className={s.title}>
            Send dato, få pris
          </h2>
          <div className={s.requestColumns}>
            <div>
              <ol className={s.steps}>
                <li>
                  <div>
                    <b>Send dato og sted</b>
                    Prisen kommer an på dato, sted og reisevei.
                  </div>
                </li>
                <li>
                  <div>
                    <b>Få svar og pris</b>
                    Vi bekrefter at alle fire kan den kvelden.
                  </div>
                </li>
                <li>
                  <div>
                    <b>Hent rider og bilder</b>
                    Teknisk rider, stageplot, logo, pressebilder og tekst til arrangementet ligger klart på denne siden.
                  </div>
                </li>
              </ol>
              <div className={s.call}>
                <p>Heller ta det på telefon? {BAND.booking.agency} svarer for oss.</p>
                <a href={BAND.booking.phoneHref} className={cn("btn", s.quiet)}>
                  <Phone size={19} aria-hidden="true" />
                  Ring {BAND.booking.phoneLabel}
                </a>
                <a href={`mailto:${BAND.booking.email}`} className={cn("btn", s.quiet)}>
                  {BAND.booking.email}
                </a>
              </div>
            </div>
            <div className={s.plate}>
              <BookingForm />
            </div>
          </div>
        </div>
      </section>

      <section id="filer" className={cn(s.section, s.band)} aria-labelledby="filene">
        <div className="container-page">
          <h2 id="filene" className={s.title}>
            Har dere booket? Filene ligger her
          </h2>
          <div className={s.fileColumns}>
            <ul className={s.files}>
              {FILES.map(({ name, detail, href }) => (
                <li key={name}>
                  <div>
                    <b>{name}</b>
                    <small>{detail}</small>
                  </div>
                  <a href={href} download className={cn("btn", s.quiet)} aria-label={`Last ned ${name.toLowerCase()}`}>
                    Last ned
                  </a>
                </li>
              ))}
              <li>
                <div>
                  <b>Pressebilder</b>
                  <small>Hele bandet, i full størrelse</small>
                </div>
                <div className={s.press}>
                  {PRESS_PHOTOS.map(({ src, height, alt }, index) => (
                    <a
                      key={src}
                      href={`/filer/vaagal-pressebilde-${index + 1}.jpg`}
                      download
                      aria-label={`Last ned pressebilde ${index + 1}`}
                    >
                      <img src={src} alt={alt} width={480} height={height} loading="lazy" />
                      <span>Last ned</span>
                    </a>
                  ))}
                </div>
              </li>
            </ul>
            <EventText />
          </div>
        </div>
      </section>

      <ShortcutBar />
    </div>
  )
}

/** Date, name, place and whether it sold out */
function GigList({ gigs }: { gigs: Gig[] }) {
  return (
    <ul>
      {gigs.map(({ date, name, place, soldOut }) => (
        <li key={date}>
          <time dateTime={date}>{date.split("-").reverse().join(".")}</time>
          <b>
            {name}
            <small>{place}</small>
          </b>
          {soldOut && <span className={s.soldOut}>Utsolgt</span>}
        </li>
      ))}
    </ul>
  )
}
