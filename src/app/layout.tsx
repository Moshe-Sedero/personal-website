import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import { MotionProvider } from "@/components/MotionProvider"
import { profile, siteUrl } from "@/data/profile"
import "./globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  sameAs: [profile.linkedin, profile.github],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Moshe Sedero - Engineering Leader & Technical Project Manager",
  description:
    "Engineering leader with 14 years of experience - technical project delivery at General Motors R&D center, and space systems engineering at Israel Aerospace Industries.",
  openGraph: {
    title: "Moshe Sedero - Engineering Leader & Technical Project Manager",
    description:
      "Engineering Leader | Technical Project Manager | Autonomous Vehicles & Aerospace Systems | Simulation & Synthetic Data",
    type: "website",
    url: siteUrl,
  },
  twitter: {
    card: "summary",
    title: "Moshe Sedero - Engineering Leader & Technical Project Manager",
    description: "Engineering Leader | Technical Project Manager | Autonomous Vehicles & Aerospace Systems | Simulation & Synthetic Data",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[var(--accent)] focus:text-[var(--accent-foreground)]"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  )
}
