import { useEffect, useState } from "react"
import { Calendar, Phone } from "lucide-react"
import ServiceIcon from "@/components/ServiceIcon"
import { BAND } from "@/lib/band"
import { SPOTIFY_ARTIST_URL } from "@/lib/links"
import s from "./booking.module.css"

/** Where the bar would be in the way, or say the same thing twice */
const HIDE_OVER = "#topp, #send, footer"

/**
 * Call, listen or send a date, always one thumb away on a phone. It comes up when the
 * top of the page is scrolled past and steps aside for the form and the footer.
 */
export default function ShortcutBar() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const inView = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (isIntersecting) inView.add(target)
        else inView.delete(target)
      }
      setShown(inView.size === 0)
    })
    document.querySelectorAll(HIDE_OVER).forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className={s.shortcuts} data-shown={shown} aria-label="Snarveier">
      <a href={BAND.booking.phoneHref}>
        <Phone size={20} aria-hidden="true" />
        Ring
      </a>
      <a href={SPOTIFY_ARTIST_URL} target="_blank" rel="noopener noreferrer">
        <ServiceIcon name="spotify" size={20} className={s.spotify} />
        Spotify
      </a>
      <a href="#send" className={s.main}>
        <Calendar size={20} aria-hidden="true" />
        Send dato
      </a>
    </nav>
  )
}
