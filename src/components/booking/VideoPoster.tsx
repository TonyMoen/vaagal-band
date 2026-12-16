import { useState } from "react"
import YoutubeWidget from "@/components/YoutubeWidget"
import { VIDEO } from "@/lib/bookingPage"
import poster from "@/assets/booking/video-1280.webp"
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
      <img src={poster} alt="" width={1280} height={600} loading="lazy" />
      <span className={s.play}>
        <span className={s.playIcon}>
          <PlayIcon size={28} />
        </span>
        {VIDEO.title}
      </span>
    </button>
  )
}
