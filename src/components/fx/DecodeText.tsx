"use client"

import { useEffect, useState } from "react"

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>#"

// Resolves from random glyphs, left to right, like a telemetry readout locking on.
export function DecodeText({ text, duration = 900 }: { text: string; duration?: number }) {
  const [out, setOut] = useState(text)

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const locked = Math.floor(t * text.length)
      setOut(
        text
          .split("")
          .map((c, i) => (i < locked || c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      )
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [text, duration])

  return (
    <>
      <span aria-hidden>{out}</span>
      <span className="sr-only">{text}</span>
    </>
  )
}
