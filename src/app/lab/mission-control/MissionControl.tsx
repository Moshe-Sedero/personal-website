"use client"

import { useEffect, useRef, useState } from "react"
import { requestChat, assistantHref } from "@/lib/chat-events"
import s from "./mc.module.css"

const MISSION_START = Date.UTC(2011, 0, 1)

const telemetry = [
  { ch: "CH-01", label: "EXPERIENCE", value: "14+", unit: "YRS" },
  { ch: "CH-02", label: "ML DATASETS", value: "5,000+", unit: "DLVD" },
  { ch: "CH-03", label: "OPERATORS TRAINED", value: "100+", unit: "IAI" },
  { ch: "CH-04", label: "ON-TIME DELIVERY", value: "90", unit: "%" },
  { ch: "CH-05", label: "SITES ENABLED", value: "3", unit: "GLOBAL" },
]

const events = [
  "2011  AOS   IAI SPACE DIVISION - SATELLITE OPERATIONS",
  "      NOM   ORBITAL MANAGEMENT LEAD",
  "2021  HND   HANDOVER - GM TECHNICAL CENTER ISRAEL",
  "2022  NOM   SIMULATION OPERATIONS TEAM LEADER",
  "2024  NOM   TECHNICAL PROJECT MANAGER",
  "2024  ACK   SYNTHETIC DATA PIPELINE - POC TO PRODUCTION",
  "2025  NEW   MISSION: CLOUD + APPLIED AI",
  "----  SYS   LINK MARGIN NOMINAL",
  "----  SYS   ALL STAKEHOLDERS ON LOOP",
  "----  SYS   AWAITING YOUR TRANSMISSION",
]

const stations = ["DELIVERY", "SCHEDULE", "RISK", "STAKEHOLDERS", "VENDORS", "AI"]

function pad(n: number, w = 2) {
  return String(n).padStart(w, "0")
}

function met(now: number) {
  const d = new Date(now)
  const start = new Date(MISSION_START)
  let y = d.getUTCFullYear() - start.getUTCFullYear()
  let m = d.getUTCMonth() - start.getUTCMonth()
  if (m < 0) { y--; m += 12 }
  const day = d.getUTCDate() - 1
  return `T+ ${pad(y)}Y ${pad(m)}M ${pad(day)}D ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`
}

function Spark({ seed }: { seed: number }) {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const v = 0.5 + 0.35 * Math.sin(i * 0.7 + seed) + 0.12 * Math.sin(i * 2.3 + seed * 3)
    return `${(i / 23) * 100},${(1 - v) * 24}`
  }).join(" ")
  return (
    <svg viewBox="0 0 100 24" preserveAspectRatio="none" className={s.spark} aria-hidden>
      <polyline points={pts} />
    </svg>
  )
}

function OrbitScope() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    const ctx = c.getContext("2d")
    if (!ctx) return
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    let frame = 0
    const blips = [
      { a: -2.3, r: 0.78, label: "IAI 2011" },
      { a: -0.5, r: 0.62, label: "GM 2021" },
      { a: 1.2, r: 0.9, label: "AI 2025" },
    ]
    const draw = (t: number) => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const w = c.clientWidth, h = c.clientHeight
      if (c.width !== w * dpr) { c.width = w * dpr; c.height = h * dpr }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.48
      const g = "57,255,122"
      ctx.strokeStyle = `rgba(${g},0.18)`
      ctx.lineWidth = 1
      for (let i = 1; i <= 4; i++) { ctx.beginPath(); ctx.arc(cx, cy, (R * i) / 4, 0, Math.PI * 2); ctx.stroke() }
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.stroke()
      }
      // Earth with latitude lines
      const er = R * 0.22
      ctx.fillStyle = `rgba(${g},0.08)`
      ctx.beginPath(); ctx.arc(cx, cy, er, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = `rgba(${g},0.5)`
      ctx.beginPath(); ctx.arc(cx, cy, er, 0, Math.PI * 2); ctx.stroke()
      for (let k = -2; k <= 2; k++) {
        ctx.beginPath(); ctx.ellipse(cx, cy + (k * er) / 3, er * Math.sqrt(1 - (k / 3) ** 2), er * 0.12, 0, 0, Math.PI * 2); ctx.stroke()
      }
      // Orbit and satellite
      const tt = reduce ? 0 : t / 1000
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.35)
      ctx.setLineDash([3, 5]); ctx.strokeStyle = `rgba(${g},0.6)`
      ctx.beginPath(); ctx.ellipse(0, 0, R * 0.62, R * 0.3, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([])
      const sa = tt * 0.6
      const sx = Math.cos(sa) * R * 0.62, sy = Math.sin(sa) * R * 0.3
      ctx.fillStyle = `rgb(${g})`; ctx.shadowColor = `rgb(${g})`; ctx.shadowBlur = 12
      ctx.fillRect(sx - 3, sy - 3, 6, 6); ctx.shadowBlur = 0
      ctx.restore()
      // Sweep
      const sw = tt * 1.1
      const grad = ctx.createConicGradient(sw, cx, cy)
      grad.addColorStop(0, `rgba(${g},0.35)`); grad.addColorStop(0.12, `rgba(${g},0)`); grad.addColorStop(1, `rgba(${g},0)`)
      ctx.fillStyle = grad
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()
      // Blips fade after the sweep passes
      ctx.font = "12px var(--font-plex-mono), monospace"
      for (const b of blips) {
        const diff = ((sw - b.a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2)
        const alpha = reduce ? 1 : Math.max(0.6, 1 - diff / 3)
        const bx = cx + Math.cos(b.a) * R * b.r, by = cy + Math.sin(b.a) * R * b.r
        ctx.fillStyle = `rgba(${g},${alpha})`
        ctx.beginPath(); ctx.arc(bx, by, 4, 0, Math.PI * 2); ctx.fill()
        ctx.fillText(b.label, bx + 9, by + 4)
      }
      if (!reduce) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [])
  return <canvas ref={ref} className={s.scope} aria-label="Orbit scope with three contacts: IAI 2011, GM 2021, AI 2025" />
}

export function MissionControl() {
  const [now, setNow] = useState<number | null>(null)
  const [log, setLog] = useState<string[]>([])
  const [poll, setPoll] = useState<("idle" | "standby" | "go")[]>(stations.map(() => "idle"))
  const [polling, setPolling] = useState(false)
  const [q, setQ] = useState("")
  const allGo = poll.every((p) => p === "go")

  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      if (i >= events.length) return clearInterval(id)
      const line = events[i++]
      setLog((l) => [...l, line])
    }, 900)
    return () => clearInterval(id)
  }, [])

  const runPoll = async () => {
    if (polling) return
    setPolling(true)
    setPoll(stations.map(() => "standby"))
    for (let i = 0; i < stations.length; i++) {
      await new Promise((r) => setTimeout(r, 550))
      setPoll((p) => p.map((v, j) => (j === i ? "go" : v)))
    }
    setPolling(false)
  }

  const transmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = q.trim()
    if (!text) return
    if (!requestChat(text)) window.location.href = assistantHref(text)
    setQ("")
  }

  return (
    <main className={s.root}>
      <div className={s.crt} aria-hidden />
      <header className={s.bar}>
        <span className={s.brand}>SEDERO-1 <em>MISSION CONTROL</em></span>
        <span className={s.met}>MET {now ? met(now) : "T+ --Y --M --D --:--:--"}</span>
        <span className={s.utc}>UTC {now ? new Date(now).toISOString().slice(0, 19).replace("T", " ") : "----"}</span>
      </header>

      <section className={s.grid}>
        <div className={`${s.panel} ${s.tele}`}>
          <h2 className={s.ph}>TELEMETRY <span className={s.live}>● LIVE</span></h2>
          <ul>
            {telemetry.map((t, i) => (
              <li key={t.ch} className={s.trow}>
                <span className={s.tch}>{t.ch}</span>
                <span className={s.tlabel}>{t.label}</span>
                <span className={s.tval}>{t.value}<small>{t.unit}</small></span>
                <Spark seed={i * 1.7} />
              </li>
            ))}
          </ul>
        </div>

        <div className={`${s.panel} ${s.center}`}>
          <h2 className={s.ph}>ORBIT SCOPE · CAREER CONTACTS</h2>
          <OrbitScope />
          <h1 className={s.headline}>
            TECHNICAL PROGRAM MANAGER<br />FOR SYSTEMS THAT <span>CAN&apos;T FAIL.</span>
          </h1>
        </div>

        <div className={`${s.panel} ${s.log}`}>
          <h2 className={s.ph}>EVENT LOG</h2>
          <ol aria-live="off">
            {log.map((line, i) => (
              <li key={i + line} className={line.includes("NEW") ? s.new : line.includes("SYS") ? s.sys : ""}>{line}</li>
            ))}
            <li className={s.cursor}>_</li>
          </ol>
        </div>

        <div className={`${s.panel} ${s.poll}`}>
          <div className={s.pollHead}>
            <h2 className={s.ph}>GO / NO-GO POLL · READY TO TALK?</h2>
            <button type="button" onClick={runPoll} disabled={polling} className={s.pollBtn}>
              {polling ? "POLLING..." : allGo ? "POLL AGAIN" : "POLL THE ROOM"}
            </button>
          </div>
          <ul className={s.stations}>
            {stations.map((st, i) => (
              <li key={st} className={`${s.station} ${s[poll[i]]}`}>
                <span>{st}</span>
                <b>{poll[i] === "go" ? "GO" : poll[i] === "standby" ? "STBY" : "----"}</b>
              </li>
            ))}
          </ul>
          {allGo && (
            <div className={s.allgo}>
              <strong>ALL STATIONS GO · OPEN COMMS</strong>
              <a href="mailto:sedero.moshe@gmail.com">TRANSMIT EMAIL</a>
            </div>
          )}
        </div>

        <form className={`${s.panel} ${s.cmd}`} onSubmit={transmit}>
          <label htmlFor="mc-q" className={s.prompt}>FLIGHT-AI &gt;</label>
          <input id="mc-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ask the flight AI anything about Moshe's missions" autoComplete="off" />
          <button type="submit">TX</button>
        </form>
      </section>
    </main>
  )
}
