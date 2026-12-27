"use client"

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"
import s from "./ascent.module.css"

// One screen, no page scroll. The wheel, a swipe, the throttle or the launch
// button all drive a single altitude value (0 to 1) that paints the scene.
const chapters = [
  { at: 0, alt: "Launch pad", title: "Moshe Sedero", body: "Technical program manager for systems that can't fail. Aerospace engineer by training." },
  { at: 0.27, alt: "Stage one", title: "Ten years flying satellites", body: "IAI. Engineering authority for satellites, where a wrong command can't be taken back." },
  { at: 0.52, alt: "Separation", title: "Let go of one, light the next", body: "2021. Left satellites for self-driving cars at GM, and took a data pipeline from PoC to production." },
  { at: 0.77, alt: "Orbit", title: "Now: applied AI", body: "Cloud and AI, built end to end." },
  { at: 1, alt: "Open channel", title: "Do you copy?", body: "" },
]

// Fixed pseudo-random stars, so server and client agree.
const scatter = (i: number) => {
  const h = Math.imul((i + 1) ^ 0x5bd1e995, 0x27d4eb2d)
  return (((h ^ (h >>> 15)) >>> 0) % 10000) / 100
}
const stars = Array.from({ length: 110 }, (_, i) => ({
  x: scatter(i),
  y: scatter(i + 500),
  r: 1 + ((i * 31) % 3) * 0.7,
}))

const clamp = (n: number) => Math.min(1, Math.max(0, n))

export function Ascent() {
  const [p, setP] = useState(0)
  const [auto, setAuto] = useState(false)
  const root = useRef<HTMLElement>(null)
  const touchY = useRef(0)

  const nudge = useCallback((d: number) => {
    setAuto(false)
    setP((v) => clamp(v + d))
  }, [])

  useEffect(() => {
    const el = root.current
    if (!el) return
    const wheel = (e: WheelEvent) => { e.preventDefault(); nudge(e.deltaY / 4200) }
    const start = (e: TouchEvent) => { touchY.current = e.touches[0].clientY }
    const move = (e: TouchEvent) => {
      if ((e.target as HTMLElement).closest("input")) return
      e.preventDefault()
      const y = e.touches[0].clientY
      nudge((touchY.current - y) / 1300)
      touchY.current = y
    }
    el.addEventListener("wheel", wheel, { passive: false })
    el.addEventListener("touchstart", start, { passive: true })
    el.addEventListener("touchmove", move, { passive: false })
    return () => {
      el.removeEventListener("wheel", wheel)
      el.removeEventListener("touchstart", start)
      el.removeEventListener("touchmove", move)
    }
  }, [nudge])

  useEffect(() => {
    if (!auto) return
    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = now - last
      last = now
      setP((v) => clamp(v + dt / 15000))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [auto])

  const index = chapters.reduce((best, c, i) => (Math.abs(c.at - p) < Math.abs(chapters[best].at - p) ? i : best), 0)
  const chapter = chapters[index]
  const separated = p > 0.46

  return (
    <main ref={root} className={s.root} style={{ "--p": p } as CSSProperties} data-flying={p > 0.01 && p < 0.99} data-separated={separated} data-dark={p > 0.16}>
      <div className={s.dawn} aria-hidden />
      <div className={s.day} aria-hidden />
      <div className={s.dusk} aria-hidden />
      <div className={s.space} aria-hidden>
        {stars.map((st, i) => <i key={i} style={{ left: `${st.x}%`, top: `${st.y}%`, width: st.r, height: st.r }} />)}
      </div>
      <div className={s.planet} aria-hidden />
      <div className={s.clouds} aria-hidden><i /><i /><i /><i /></div>
      <div className={s.ground} aria-hidden />

      <svg viewBox="0 0 120 420" className={s.rocket} aria-hidden>
        <g className={s.upper}>
          <path className={s.flame2} d="M46 214 Q60 290 74 214 Z" />
          <path d="M60 4 C82 34 86 66 86 96 V206 H34 V96 C34 66 38 34 60 4Z" fill="#fbf7ee" />
          <path d="M60 4 C82 34 86 66 86 96 V206 H60Z" fill="#ddd6c8" />
          <circle cx="60" cy="98" r="13" fill="#14233f" />
          <circle cx="60" cy="98" r="8" fill="#7fd0ff" />
          <rect x="34" y="146" width="52" height="12" fill="#e4432d" />
        </g>
        <g className={s.lower}>
          <path className={s.flame} d="M38 356 Q60 470 82 356 Z" />
          <rect x="34" y="210" width="52" height="142" fill="#fbf7ee" />
          <rect x="60" y="210" width="26" height="142" fill="#ddd6c8" />
          <path d="M34 290 L8 360 H34Z M86 290 L112 360 H86Z" fill="#e4432d" />
          <path d="M44 352 H76 L82 366 H38Z" fill="#14233f" />
        </g>
      </svg>

      <section key={index} className={s.copy} aria-live="polite">
        <p className={s.alt}>{chapter.alt}</p>
        {index === 0 ? <h1>{chapter.title}</h1> : <h2>{chapter.title}</h2>}
        {chapter.body && <p>{chapter.body}</p>}
        {index === 0 && <button type="button" onClick={() => setAuto(true)}>Launch</button>}
        {index === chapters.length - 1 && <a href="mailto:sedero.moshe@gmail.com">Answer by email</a>}
      </section>

      <label className={s.throttle}>
        <output>{Math.round(p * p * 400)}<small> km</small></output>
        <input
          type="range" min={0} max={1000} value={Math.round(p * 1000)}
          onChange={(e) => { setAuto(false); setP(Number(e.target.value) / 1000) }}
          aria-label="Altitude" aria-valuetext={`${Math.round(p * p * 400)} kilometers, ${chapter.alt}`}
        />
      </label>
    </main>
  )
}
