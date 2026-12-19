"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { profile, navLinks } from "@/data/profile"


export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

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
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/assistant"
            className="text-sm px-3 py-1.5 rounded-md bg-[var(--accent)] text-[var(--accent-foreground)] hover:opacity-90 transition-colors"
          >
            Chat ↗
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[var(--muted)]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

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
          <Link
            href="/assistant"
            className="text-sm px-3 py-1.5 rounded-md bg-[var(--accent)] text-[var(--accent-foreground)] text-center"
            onClick={() => setMobileOpen(false)}
          >
            Chat ↗
          </Link>
        </div>
      )}
    </nav>
  )
}
