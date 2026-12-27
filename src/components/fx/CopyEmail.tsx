"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

export function CopyEmail({ email, label, copiedLabel, className }: { email: string; label: string; copiedLabel: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button type="button" onClick={copy} className={className}>
      <span className="font-mono">{email}</span>
      <span className="inline-flex items-center gap-1.5 text-[var(--accent)]" aria-live="polite">
        {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
        {copied ? copiedLabel : label}
      </span>
    </button>
  )
}
