import { describe, it, expect } from 'vitest'
import { caseStudies, publishedCaseStudies } from '@/data/case-studies'
import { siteProject } from '@/data/projects'
import { buildSystemPrompt } from '../system-prompt'

describe('case studies', () => {
  it('have unique, URL-safe slugs', () => {
    const slugs = caseStudies.map((c) => c.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9-]+$/)
  })

  it('use no em-dashes', () => {
    expect(JSON.stringify(caseStudies)).not.toContain('\u2014')
  })

  it('link from the site project to a published case study', () => {
    expect(publishedCaseStudies.some((c) => c.slug === siteProject.caseStudySlug)).toBe(true)
  })

  it('reach the assistant', () => {
    expect(buildSystemPrompt()).toContain(publishedCaseStudies[0].title)
  })
})
