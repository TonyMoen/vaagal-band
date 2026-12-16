import { useEffect, useRef, useState } from "react"
import type { FormEvent } from "react"
import { useToday } from "@/hooks/useToday"
import { BAND } from "@/lib/band"
import { mailtoLink, problemWith, readRequest, sendRequest } from "./bookingRequest"
import type { BookingRequest } from "./bookingRequest"
import s from "./booking.module.css"

const EVENINGS = ["Festival", "Bygdefest", "Pub eller klubb", "Firmafest eller julebord", "Bryllup eller privat fest", "Annet"]
const SOUND = ["Ja", "Nei", "Vet ikke"]

/** Field name → what is wrong with it */
type Problems = Record<string, string>

type Status = { step: "idle" | "sending" | "sent" } | { step: "failed"; request: BookingRequest }

/**
 * "Send dato, få pris". The organiser's date, place and contact go to the band's own e-mail.
 * The fields keep their own values, so anything typed before the page's code has loaded stays.
 */
export default function BookingForm() {
  const today = useToday()
  const [ready, setReady] = useState(false)
  const [problems, setProblems] = useState<Problems>({})
  const [status, setStatus] = useState<Status>({ step: "idle" })
  const receipt = useRef<HTMLDivElement>(null)

  useEffect(() => setReady(true), [])

  useEffect(() => {
    if (status.step === "sent" || status.step === "failed") receipt.current?.scrollIntoView({ block: "nearest" })
  }, [status])

  /** After a failed try, a field's message goes away as soon as it is right */
  const recheck = (event: FormEvent<HTMLFormElement>) => {
    const field = event.target as HTMLInputElement | HTMLSelectElement
    if (problems[field.name]) setProblems({ ...problems, [field.name]: problemWith(field) })
  }

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status.step === "sending") return

    const form = event.currentTarget
    const required = [...form.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[required]")]
    const wrong = required.filter((field) => problemWith(field))
    setProblems(Object.fromEntries(wrong.map((field) => [field.name, problemWith(field)])))
    if (wrong.length) {
      setStatus({ step: "idle" })
      wrong[0].focus()
      return
    }

    const request = readRequest(form)
    setStatus({ step: "sending" })
    try {
      await sendRequest(request)
      form.reset()
      setStatus({ step: "sent" })
    } catch (error) {
      console.error("Booking request was not sent:", error)
      setStatus({ step: "failed", request })
    }
  }

  /** What every required field needs, plus its message when something is wrong */
  const required = (name: string) => ({
    id: `booking-${name}`,
    name,
    required: true,
    "aria-invalid": problems[name] ? true : undefined,
    "aria-describedby": problems[name] ? `booking-${name}-problem` : undefined,
  })
  const problem = (name: string) =>
    problems[name] && (
      <p id={`booking-${name}-problem`} className={s.problem}>
        {problems[name]}
      </p>
    )

  return (
    <form className={s.form} onSubmit={send} onChange={recheck} noValidate aria-labelledby="send-dato">
      <div className={s.pair}>
        <div>
          <label htmlFor="booking-date">Dato</label>
          <input type="date" min={today} max={`${Number(today.slice(0, 4)) + 5}-12-31`} {...required("date")} />
          {problem("date")}
        </div>
        <div>
          <label htmlFor="booking-place">Sted</label>
          <input type="text" autoComplete="off" placeholder="Samfunnshus, bygd" {...required("place")} />
          {problem("place")}
        </div>
      </div>

      <div className={s.pair}>
        <div>
          <label htmlFor="booking-type">Hva slags kveld?</label>
          <select defaultValue="" {...required("type")}>
            <option value="">Velg</option>
            {EVENINGS.map((evening) => (
              <option key={evening}>{evening}</option>
            ))}
          </select>
          {problem("type")}
        </div>
        <div>
          <label htmlFor="booking-guests">
            Hvor mange kommer? <span className={s.optional}>(valgfritt)</span>
          </label>
          <input id="booking-guests" name="guests" type="text" inputMode="numeric" autoComplete="off" placeholder="Omtrent" />
        </div>
      </div>

      <fieldset>
        <legend>Har dere lydanlegg?</legend>
        <div className={s.choices}>
          {SOUND.map((answer) => (
            <label key={answer}>
              <input type="radio" name="sound" value={answer} />
              {answer}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={s.pair}>
        <div>
          <label htmlFor="booking-name">Navn</label>
          <input type="text" autoComplete="name" {...required("name")} />
          {problem("name")}
        </div>
        <div>
          <label htmlFor="booking-contact">Telefon eller e-post</label>
          <input type="text" autoComplete="email" autoCapitalize="none" spellCheck={false} {...required("contact")} />
          {problem("contact")}
        </div>
      </div>

      {/* Off until the code that sends the form is in place, so a quick press never loses what they wrote */}
      <button type="submit" className="btn" disabled={!ready} aria-disabled={status.step === "sending"}>
        {status.step === "sending" ? "Sender …" : "Send forespørsel"}
      </button>

      <div ref={receipt} role="status" className={s.receipt}>
        {status.step === "sent" && <p>Takk! Vi svarer så fort vi kan.</p>}
        {status.step === "failed" && (
          <p>
            Forespørselen ble ikke sendt. Prøv igjen, eller{" "}
            <a href={mailtoLink(status.request)}>send den på e-post til {BAND.email}</a>. Alt du skrev er med.
          </p>
        )}
      </div>
    </form>
  )
}
