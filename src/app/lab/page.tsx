import Link from "next/link"
import type { CSSProperties } from "react"
import s from "./lab.module.css"

const concepts = [
  { href: "/lab/sentence", name: "One Sentence", idea: "The entire site is a single sentence. Press a word and it unfolds; the room changes color with it.", bg: "#c8f560", ink: "#10180a" },
  { href: "/lab/transit", name: "Transit Map", idea: "A career as a metro network. Tap a station to read it.", bg: "#0a4bd6", ink: "#ffffff" },
  { href: "/lab/ascent", name: "Ascent", idea: "Launch the rocket. The story happens on the way up, on one screen.", bg: "#ff9a76", ink: "#14233f" },
  { href: "/lab/datasheet", name: "Datasheet", idea: "Moshe as an engineering part: pinout, ratings, revision history. One page.", bg: "#fdfdfb", ink: "#c8102e" },
  { href: "/lab/mission-control", name: "Mission Control", idea: "A working ground station. Poll the room, then open comms.", bg: "#04160a", ink: "#39ff7a" },
]

export default function Lab() {
  return (
    <main className={s.root}>
      <h1>Five ways to be Moshe Sedero</h1>
      <ul>
        {concepts.map((c) => (
          <li key={c.href} style={{ "--bg": c.bg, "--ink": c.ink } as CSSProperties}>
            <Link href={c.href}>
              <h2>{c.name}</h2>
              <p>{c.idea}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
