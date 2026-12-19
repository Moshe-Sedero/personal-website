import { buildLlmsTxt } from "@/lib/machine-readable"

export const dynamic = "force-static"

export function GET() {
  return new Response(buildLlmsTxt(), { headers: { "content-type": "text/plain; charset=utf-8" } })
}
