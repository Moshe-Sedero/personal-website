import { renderOgImage, ogSize } from "@/lib/og-image"
import { seo } from "@/data/profile"

export const alt = seo.assistantTitle
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return renderOgImage({ eyebrow: seo.assistantOgEyebrow, headline: seo.assistantOgHeadline })
}
