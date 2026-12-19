import { describe, it, expect } from 'vitest'
import { buildCvMarkdown, buildJsonResume, buildLlmsTxt } from '../machine-readable'

describe('machine-readable views', () => {
  it('builds a markdown CV from the data files', () => {
    const md = buildCvMarkdown()
    expect(md).toContain('# Moshe Sedero')
    expect(md).toContain('General Motors')
    expect(md).toContain('## Presentations')
  })

  it('builds a JSON Resume with dated work entries', () => {
    const r = buildJsonResume()
    expect(r.basics.name).toBe('Moshe Sedero')
    expect(r.work.length).toBeGreaterThan(3)
    const tpm = r.work.find((w) => w.position === 'Technical Project Manager')
    expect(tpm?.startDate).toBe('2024')
    expect(r.work[0].endDate).toBeUndefined()
  })

  it('links the views from llms.txt', () => {
    const txt = buildLlmsTxt()
    expect(txt).toContain('/cv.md')
    expect(txt).toContain('/resume.json')
  })
})
