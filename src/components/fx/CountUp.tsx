"use client"

import { useEffect, useState } from "react"

// "5,000+" counts up from 0 on first render. The server renders the final
// value, screen readers get it straight away, and reduced motion skips the count.
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const [text, setText] = useState(value)

  useEffect(() => {
    const match = value.match(/^(\D*)([\d,]+)(.*)$/)
    if (!match || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const [, prefix, digits, suffix] = match
    const target = Number(digits.replace(/,/g, ""))
    const format = (n: number) => (digits.includes(",") ? Math.round(n).toLocaleString("en-US") : String(Math.round(n)))
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setText(prefix + format(target * (1 - Math.pow(1 - t, 4))) + suffix)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, duration])

  return (
    <>
      <span aria-hidden className="tabular-nums">{text}</span>
      <span className="sr-only">{value}</span>
    </>
  )
}
