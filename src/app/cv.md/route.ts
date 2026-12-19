import { buildCvMarkdown } from "@/lib/machine-readable"

export const dynamic = "force-static"

export function GET() {
  return new Response(buildCvMarkdown(), { headers: { "content-type": "text/markdown; charset=utf-8" } })
}
