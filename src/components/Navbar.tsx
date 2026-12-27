"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, Search, X } from "lucide-react"
import { profile, navLinks, navCopy } from "@/data/profile"
import { ChatLink } from "@/components/chat/ChatLink"
import { requestPalette } from "@/lib/chat-events"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [shortcut, setShortcut] = useState("Ctrl K")
  const [activeId, setActiveId] = useState<string | null>(null)
  const pathname = usePathname()

  // On the home page, mark the nav link of the section in the middle of the screen.
  useEffect(() => {
    if (pathname !== "/") return
    const ids = navLinks.map((l) => l.href.split("#")[1]).filter(Boolean)
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActiveId(e.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [pathname])

  // Shown after mount so the server and client render the same text first.
  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut("⌘K")
  }, [])

  const chatClass = "text-sm px-3 py-1.5 rounded-md bg-[var(--accent)] text-[var(--accent-foreground)] hover:opacity-90 transition-colors"

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="group inline-flex items-center gap-2.5 font-semibold text-[var(--foreground)]">
          <span
            aria-hidden
            className="grid place-items-center w-8 h-8 rounded-lg border border-[var(--accent-60)] font-mono text-xs font-bold text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-foreground)] transition-colors"
          >
            {profile.monogram}
          </span>
          {profile.name}
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const active = link.href.endsWith(`#${activeId}`)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "location" : undefined}
                className={`relative text-sm transition-colors hover:text-[var(--foreground)] ${active ? "text-[var(--foreground)]" : "text-[var(--muted)]"}`}
              >
                {link.label}
                <span
                  aria-hidden
                  className={`absolute left-1/2 -bottom-2 w-1 h-1 -translate-x-1/2 rounded-full bg-[var(--accent)] transition-opacity ${active ? "opacity-100" : "opacity-0"}`}
                />
              </Link>
            )
          })}
          <button
            type="button"
            onClick={requestPalette}
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            aria-label={navCopy.search}
            title={navCopy.search}
          >
            <Search size={15} aria-hidden />
            <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded border border-[var(--border)]">{shortcut}</kbd>
          </button>
          <ChatLink className={chatClass}>{navCopy.chat}</ChatLink>
        </div>

        {/* Mobile buttons */}
        <div className="md:hidden flex items-center gap-4 text-[var(--muted)]">
          <button type="button" onClick={requestPalette} aria-label={navCopy.search}>
            <Search size={19} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={navCopy.menu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      <span aria-hidden className="scroll-progress" />

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--background)] px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <ChatLink className={`${chatClass} text-center`} onOpen={() => setMobileOpen(false)}>
            {navCopy.chat}
          </ChatLink>
        </div>
      )}
    </nav>
  )
}
