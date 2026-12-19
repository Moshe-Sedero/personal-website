import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import { MotionProvider } from "@/components/MotionProvider"
import { SpotlightTracker } from "@/components/SpotlightTracker"
import { ViewTransitions } from "@/components/ViewTransitions"
import { CommandPalette } from "@/components/CommandPalette"
import { ChatDrawer } from "@/components/chat/ChatDrawer"
import { buildCommandItems } from "@/lib/command-items"
import { profile, siteUrl, seo } from "@/data/profile"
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
  title: seo.title,
  description: seo.description,
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: "website",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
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
        <ViewTransitions>
          <MotionProvider>{children}</MotionProvider>
          <CommandPalette items={buildCommandItems()} />
          <ChatDrawer />
        </ViewTransitions>
        <SpotlightTracker />
        <Analytics />
      </body>
    </html>
  )
}
