import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import { Hero } from '../Hero'
import { profile } from '@/data/profile'

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}))

describe('Hero', () => {
  it('renders name and sub-tagline from profile data', () => {
    render(<Hero />)
    expect(screen.getByText(profile.name)).toBeInTheDocument()
    expect(screen.getByText(profile.heroSubTagline)).toBeInTheDocument()
  })

  it('renders Download CV link', () => {
    render(<Hero />)
    expect(screen.getByText(/download cv/i)).toBeInTheDocument()
  })

  it('renders Chat CTA', () => {
    render(<Hero />)
    expect(screen.getByText(/chat with my ai/i)).toBeInTheDocument()
  })
})
