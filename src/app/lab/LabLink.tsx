"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function LabLink() {
  if (usePathname() === "/lab") return null
  return (
    <Link href="/lab" className="fixed top-3 right-3 z-[70] rounded-full bg-black text-white text-xs font-semibold px-3 py-2">
      All concepts
    </Link>
  )
}
