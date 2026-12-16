import { useState } from "react"
import YoutubeWidget from "@/components/YoutubeWidget"
import { VIDEO } from "@/lib/bookingPage"
import poster960 from "@/assets/booking/video-960.webp"
import poster1600 from "@/assets/booking/video-1600.webp"
import { PlayIcon } from "./icons"
import s from "./booking.module.css"

/** The music video behind a still from it. The YouTube player loads when someone presses play. */
export default function VideoPoster() {
  const [playing, setPlaying] = useState(false)

  if (playing) return <YoutubeWidget url={VIDEO.url} title={VIDEO.title} autoplay />

  return (
    <button
      type="button"
      className={s.video}
      onClick={() => setPlaying(true)}
      aria-label={`Spill musikkvideoen ${VIDEO.title}`}
    >
      <img
        src={poster1600}
        srcSet={`${poster960} 960w, ${poster1600} 1600w`}
        sizes="(min-width: 1200px) 635px, (min-width: 1024px) 55vw, 100vw"
        alt=""
        width={1600}
        height={900}
        loading="lazy"
      />
      <span className={s.play}>
        <span className={s.playIcon}>
          <PlayIcon size={28} />
        </span>
        {VIDEO.title}
      </span>
    </button>
  )
}
