import { useEffect, useRef, useState } from "react"
import { EVENT_TEXT } from "@/lib/bookingPage"
import s from "./booking.module.css"

/** Marks the text and copies it the old way, for in-app browsers that refuse the clipboard. */
function copyMarked(element: HTMLElement): boolean {
  window.getSelection()?.selectAllChildren(element)
  return document.execCommand("copy")
}

/** Ready-made text for the Facebook event, with a button that copies it. */
export default function EventText() {
  const text = useRef<HTMLParagraphElement>(null)
  const [answer, setAnswer] = useState("")

  useEffect(() => {
    if (!answer) return
    const timer = setTimeout(() => setAnswer(""), 2500)
    return () => clearTimeout(timer)
  }, [answer])

  const copy = async () => {
    let copied = true
    try {
      await navigator.clipboard.writeText(EVENT_TEXT)
    } catch {
      copied = text.current ? copyMarked(text.current) : false
    }
    setAnswer(copied ? "Kopiert" : "Merk teksten og kopier")
  }

  return (
    <div className={s.eventText}>
      <h3>Tekst til arrangementet</h3>
      <p ref={text}>{EVENT_TEXT}</p>
      <button type="button" className="btn" onClick={copy} aria-live="polite">
        {answer || "Kopier teksten"}
      </button>
    </div>
  )
}
