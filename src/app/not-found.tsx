import Link from "next/link"
import { notFoundCopy } from "@/data/profile"

export default function NotFound() {
  return (
    <main id="main" className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center">
      <p className="font-mono text-sm text-[var(--accent)]">404</p>
      <h1 className="text-3xl sm:text-4xl font-bold">{notFoundCopy.title}</h1>
      <p className="text-[var(--muted)] max-w-md">{notFoundCopy.body}</p>
      <Link
        href="/"
        className="px-6 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] font-medium hover:opacity-90 transition-opacity"
      >
        {notFoundCopy.cta}
      </Link>
    </main>
  )
}
