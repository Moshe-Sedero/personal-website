import { renderOgImage, ogSize } from "@/lib/og-image"
import { profile, seo } from "@/data/profile"

export const alt = seo.title
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return renderOgImage({ eyebrow: seo.ogEyebrow, headline: profile.heroHeadline })
}
