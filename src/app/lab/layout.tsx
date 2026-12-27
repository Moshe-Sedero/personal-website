import type { Metadata } from "next"
import { IBM_Plex_Mono, IBM_Plex_Sans, Space_Grotesk, VT323 } from "next/font/google"
import { LabLink } from "./LabLink"

// Design lab: concept mockups on their own branch. Not linked from the site, not indexed.
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex-sans" })
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-mono" })
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-grotesk" })
const vt = VT323({ subsets: ["latin"], weight: "400", variable: "--font-vt" })

export const metadata: Metadata = {
  title: "Design lab - Moshe Sedero",
  robots: { index: false, follow: false },
}

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${plexSans.variable} ${plexMono.variable} ${grotesk.variable} ${vt.variable}`}>
      {children}
      <LabLink />
    </div>
  )
}
