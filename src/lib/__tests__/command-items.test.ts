import { describe, expect, it } from "vitest"
import { buildCommandItems, filterCommandItems } from "@/lib/command-items"
import { publishedCaseStudies } from "@/data/case-studies"

describe("command menu items", () => {
  const items = buildCommandItems()

  it("has unique ids and a link for every item", () => {
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length)
    for (const item of items) expect(item.href).toMatch(/^(\/|https:|mailto:)/)
  })

  it("lists every published case study", () => {
    for (const study of publishedCaseStudies) {
      expect(items.some((i) => i.href === `/work/${study.slug}`)).toBe(true)
    }
  })

  it("matches every word, in any order, case-insensitively", () => {
    const hits = filterCommandItems(items, "cv PDF")
    expect(hits.map((i) => i.id)).toEqual(["cv-pdf"])
    expect(filterCommandItems(items, "")).toHaveLength(items.length)
    expect(filterCommandItems(items, "zzzz-no-match")).toHaveLength(0)
  })

  it("routes suggested questions through the chat", () => {
    const asks = items.filter((i) => i.question)
    expect(asks.length).toBeGreaterThan(0)
    for (const a of asks) expect(a.href).toContain("/assistant?q=")
  })
})
