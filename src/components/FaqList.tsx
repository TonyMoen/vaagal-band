import { ChevronDown } from "lucide-react"
import type { Faq } from "@/lib/band"

/**
 * Questions and answers as native disclosure rows. The answers are in the HTML
 * whether a row is open or not, so search engines and AI crawlers read them all.
 */
export default function FaqList({
  items,
  id,
  openFirst = false,
}: {
  items: Faq[]
  id?: string
  /** Start with the first answer showing */
  openFirst?: boolean
}) {
  return (
    <div id={id} className="border-t border-[var(--color-border)]">
      {items.map((item, index) => (
        <details key={item.question} open={openFirst && index === 0} className="group border-b border-[var(--color-border)]">
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-[17px] font-semibold leading-snug focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown
              className="h-5 w-5 flex-none text-[var(--color-muted)] transition-transform group-open:rotate-180 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </summary>
          {typeof item.answer === "string" ? (
            <p className="pb-4 pr-9 text-[16px] leading-relaxed text-[var(--color-muted)]">{item.answer}</p>
          ) : (
            <ul className="grid gap-2 pb-5 pr-9 text-[16px] leading-snug text-[var(--color-muted)]">
              {item.answer.map((point) => (
                <li
                  key={point}
                  className="relative pl-5 before:absolute before:left-0 before:top-[7px] before:h-2 before:w-2 before:bg-[var(--color-accent-hover)]"
                >
                  {point}
                </li>
              ))}
            </ul>
          )}
        </details>
      ))}
    </div>
  )
}
