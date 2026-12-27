"use client"

import { useState, type ReactNode } from "react"
import { requestChat } from "@/lib/chat-events"
import s from "./sentence.module.css"

type Topic = "satellites" | "cars" | "ai" | "fail" | "talk"

// The whole site is one sentence. Every underlined word unfolds in place and
// repaints the room. Nothing is said twice, nothing is below the fold.
const more: Record<Topic, ReactNode> = {
  satellites: <>(ten years at IAI, flying communications satellites where a wrong command can&apos;t be taken back)</>,
  cars: <>(at GM, a synthetic data pipeline from PoC to production: 5,000+ training datasets, 90% on time)</>,
  ai: <>(cloud and applied AI, built end to end, this page included)</>,
  fail: <>(so: risks named early, one owner per decision, and a rollback for everything except orbit)</>,
  talk: (
    <>
      (<a href="mailto:sedero.moshe@gmail.com">by email</a>, on{" "}
      <a href="https://linkedin.com/in/moshe-sedero" target="_blank" rel="noopener noreferrer">LinkedIn</a>, or{" "}
      <button type="button" onClick={() => { if (!requestChat()) window.location.href = "/assistant" }}>with my AI</button>)
    </>
  ),
}

export function Sentence() {
  const [open, setOpen] = useState<Topic | null>(null)

  const word = (t: Topic, label: string, after = "") => {
    const isOpen = open === t
    return (
      <>
        <button
          type="button"
          className={s.word}
          aria-expanded={isOpen}
          onClick={() => setOpen(isOpen ? null : t)}
        >
          {label}
        </button>
        {isOpen && <span className={s.more}> {more[t]}</span>}
        {after && <>{"\u2060"}{after}</>}
      </>
    )
  }

  return (
    <main className={s.root} data-mood={open ?? "none"}>
      <div className={s.shape} aria-hidden />
      <h1 className={s.text}>
        I&apos;m Moshe. I run programs for {word("satellites", "satellites", ",")} {word("cars", "self-driving cars")} and{" "}
        {word("ai", "AI", ":")} things that {word("fail", "can't fail", ".")} {word("talk", "Let's talk", ".")}
      </h1>
      <p className={s.hint}>Press any underlined word</p>
    </main>
  )
}
