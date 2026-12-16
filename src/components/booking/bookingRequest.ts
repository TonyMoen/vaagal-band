import { BAND } from '@/lib/band'
import { formatDato } from '@/lib/songs'

/** A filled-in booking form as the e-mail the band gets */
export interface BookingRequest {
  subject: string
  message: string
  name: string
  /** Empty when they left a phone number. Otherwise the band can press "Svar". */
  email: string
}

type Field = HTMLInputElement | HTMLSelectElement

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const isPhone = (value: string) => /^[+\d\s().-]+$/.test(value) && value.replace(/\D/g, '').length >= 8

/** What is wrong with a field, in words that say how to fix it. Empty when it is fine. */
export function problemWith(field: Field): string {
  const value = field.value.trim()
  switch (field.name) {
    case 'date':
      if (field.validity.rangeUnderflow) return 'Den datoen har vært. Velg en ny.'
      if (field.validity.rangeOverflow) return 'Sjekk årstallet.'
      return value ? '' : 'Velg en dato.'
    case 'place':
      return value ? '' : 'Skriv hvor det er.'
    case 'type':
      return value ? '' : 'Velg hva slags kveld det er.'
    case 'name':
      return value ? '' : 'Skriv navnet ditt.'
    case 'contact':
      if (EMAIL.test(value) || isPhone(value)) return ''
      return value ? 'Sjekk nummeret eller e-postadressen.' : 'Skriv telefon eller e-post, så vi kan svare.'
    default:
      return ''
  }
}

export function readRequest(form: HTMLFormElement): BookingRequest {
  const answers = new FormData(form)
  const read = (name: string) => String(answers.get(name) ?? '').trim()
  const date = read('date')
  const contact = read('contact')
  const lines = [
    ['Dato', formatDato(date)],
    ['Sted', read('place')],
    ['Hva slags kveld', read('type')],
    ['Hvor mange', read('guests')],
    ['Har lydanlegg', read('sound')],
    ['Navn', read('name')],
    ['Kontakt', contact],
  ]
  return {
    subject: `Booking: ${date.split('-').reverse().join('.')}, ${read('place')} (${read('type')})`,
    message: lines
      .filter(([, answer]) => answer)
      .map(([label, answer]) => `${label}: ${answer}`)
      .join('\n'),
    name: read('name'),
    email: EMAIL.test(contact) ? contact : '',
  }
}

/** Sends the request to the band's e-mail through Web3Forms, like the contact form. Throws when it does not go through. */
export async function sendRequest({ subject, message, name, email }: BookingRequest): Promise<void> {
  const body = new FormData()
  body.append('access_key', import.meta.env.VITE_WEB3FORMS_KEY)
  body.append('from_name', 'Bookingsiden på vaagalband.no')
  body.append('subject', subject)
  body.append('name', name)
  if (email) body.append('email', email)
  body.append('message', message)

  const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body })
  if (!response.ok) throw new Error(`Web3Forms answered ${response.status}`)
  const answer: { success?: boolean; message?: string } = await response.json()
  if (!answer.success) throw new Error(answer.message || 'Web3Forms said no')
}

/** The same request as an e-mail they can send themselves. The form service blocks some visitors (VPNs, strict privacy settings). */
export function mailtoLink({ subject, message }: BookingRequest): string {
  const body = encodeURIComponent(message.replace(/\n/g, '\r\n'))
  return `mailto:${BAND.email}?subject=${encodeURIComponent(subject)}&body=${body}`
}
