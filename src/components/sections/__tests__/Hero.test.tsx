import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import { Hero } from '../Hero'
import { profile, heroCopy } from '@/data/profile'

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}))

describe('Hero', () => {
  it('renders name, headline and sub-tagline from profile data', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(profile.name)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(profile.heroHeadline)
    expect(screen.getByText(profile.heroSubTagline)).toBeInTheDocument()
  })

  it('renders Download CV link', () => {
    render(<Hero />)
    expect(screen.getByText(/download cv/i)).toBeInTheDocument()
  })

  it('renders primary contact CTA and chat link', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: heroCopy.primaryCta })).toHaveAttribute('href', '#contact')
    expect(screen.getByRole('link', { name: heroCopy.chatCta })).toHaveAttribute('href', '/assistant')
  })
})
