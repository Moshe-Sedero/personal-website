"use client"

import { useState } from "react"
import s from "./transit.module.css"

type Line = "orbit" | "road" | "ai" | "people"

// 45-degree geometry only, like a real network map.
const lines: Record<Line, { name: string; note: string; d: string }> = {
  orbit: { name: "Orbit line", note: "2011 - 2021", d: "M90 600 V430 L250 270 H530 L640 380" },
  road: { name: "Road line", note: "2021 - 2025", d: "M640 380 L720 460 H980 L1070 370" },
  ai: { name: "AI line", note: "2025 - now", d: "M1070 370 L1170 270 V130" },
  people: { name: "People loop", note: "every year", d: "M330 270 V190 L400 120 H800 L880 200 V460 V540 L820 600 H400 L330 530 Z" },
}

interface Station {
  id: string
  x: number
  y: number
  label: string[]
  dx: number
  dy: number
  anchor?: "start" | "middle" | "end"
  line: Line
  hub?: boolean
  detail: string
}

const stations: Station[] = [
  { id: "technion", x: 90, y: 600, label: ["Technion"], dx: 24, dy: 6, line: "orbit", detail: "B.Sc. in Aerospace Engineering. All journeys start here." },
  { id: "testing", x: 170, y: 350, label: ["Acceptance", "Testing"], dx: 22, dy: 14, line: "orbit", detail: "Led the software acceptance testing team: procedures, traceability, defects." },
  { id: "maneuver", x: 330, y: 270, label: ["Orbital", "Management"], dx: 24, dy: 34, line: "orbit", hub: true, detail: "Built an in-house maneuver planning capability from scratch. Change here for the People loop." },
  { id: "onorbit", x: 490, y: 270, label: ["On-Orbit", "Operations"], dx: 0, dy: -44, anchor: "middle", line: "orbit", detail: "Engineering authority for communications satellites in orbit. Trained 100+ operators." },
  { id: "handover", x: 640, y: 380, label: ["2021 Handover"], dx: 30, dy: 0, line: "road", hub: true, detail: "The big interchange: from satellites to autonomous vehicles, IAI to GM." },
  { id: "simops", x: 790, y: 460, label: ["Sim Ops"], dx: 0, dy: 42, anchor: "middle", line: "road", detail: "Led a 5-person simulation operations team and its move to a cloud platform." },
  { id: "pipeline", x: 880, y: 460, label: ["Data", "Pipeline"], dx: 22, dy: 34, line: "road", hub: true, detail: "Synthetic data from PoC to production: 5,000+ training datasets for three sites." },
  { id: "central", x: 1070, y: 370, label: ["2025", "Cloud + AI"], dx: 28, dy: 8, line: "ai", hub: true, detail: "Change here for cloud foundations and AI-assisted engineering." },
  { id: "now", x: 1170, y: 130, label: ["You are here"], dx: -26, dy: 6, anchor: "end", line: "ai", detail: "This map, and an AI you can interview about every stop on it." },
  { id: "talk", x: 600, y: 600, label: ["Let's talk"], dx: 0, dy: 44, anchor: "middle", line: "people", detail: "Doors open on both sides: sedero.moshe@gmail.com" },
]

export function TransitMap() {
  const [active, setActive] = useState("handover")
  const [focusLine, setFocusLine] = useState<Line | null>(null)
  const current = stations.find((st) => st.id === active)!

  return (
    <main className={s.root}>
      <header className={s.head}>
        <h1>Moshe Sedero</h1>
        <p>Technical program manager. Network map, all lines in service.</p>
      </header>

      <div className={s.mapWrap}>
        <svg viewBox="30 70 1230 590" className={s.map} role="group" aria-label="Career drawn as a metro map">
          <path d="M-200 520 C180 470 240 620 470 520 S760 330 1600 600" className={s.river} />
          {(Object.keys(lines) as Line[]).reverse().map((k) => (
            <g key={k} className={`${s.line} ${s[k]}`} data-off={focusLine !== null && focusLine !== k}>
              <path d={lines[k].d} pathLength={1} className={s.track} />
              <circle r="6" className={s.train}>
                <animateMotion dur={k === "people" ? "26s" : "13s"} repeatCount="indefinite" path={lines[k].d} keyPoints={k === "people" ? "0;1" : "0;1;0"} keyTimes={k === "people" ? "0;1" : "0;0.5;1"} calcMode="linear" />
              </circle>
            </g>
          ))}
          {stations.map((st) => (
            <g
              key={st.id}
              role="button"
              tabIndex={0}
              aria-pressed={active === st.id}
              aria-label={st.label.join(" ")}
              className={`${s.station} ${s[st.line]}`}
              data-active={active === st.id}
              onClick={() => setActive(st.id)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(st.id) } }}
            >
              <circle cx={st.x} cy={st.y} r="34" className={s.hit} />
              <circle cx={st.x} cy={st.y} r={st.hub ? 17 : 11} className={s.dot} />
              <text x={st.x + st.dx} y={st.y + st.dy} textAnchor={st.anchor ?? "start"}>
                {st.label.map((l, i) => <tspan key={l} x={st.x + st.dx} dy={i ? 23 : 0}>{l}</tspan>)}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <footer className={s.panel}>
        <div className={`${s.sign} ${s[current.line]}`} aria-live="polite">
          <strong>{current.label.join(" ")}</strong>
          <span>{current.detail}</span>
        </div>
        <ul className={s.key}>
          {(Object.keys(lines) as Line[]).map((k) => (
            <li key={k}>
              <button type="button" className={s[k]} aria-pressed={focusLine === k} onClick={() => setFocusLine(focusLine === k ? null : k)}>
                <i aria-hidden />{lines[k].name}<small>{lines[k].note}</small>
              </button>
            </li>
          ))}
        </ul>
      </footer>
    </main>
  )
}
