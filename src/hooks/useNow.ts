import { useEffect, useState } from 'react'

/**
 * The time now, updated just after every whole second. Null on the first
 * render, so the prebuilt HTML and the first render in the browser match; the
 * clock starts right after.
 */
export function useNow(): number | null {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    let timer = 0
    const tick = () => {
      const t = Date.now()
      setNow(t)
      timer = window.setTimeout(tick, 1000 - (t % 1000) + 10)
    }
    tick()
    return () => window.clearTimeout(timer)
  }, [])
  return now
}
