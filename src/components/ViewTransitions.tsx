"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createContext, useCallback, useContext, useEffect, useRef, type ComponentProps, type MouseEvent } from "react"

// Same-document View Transitions for client-side navigation, using the browser API directly
// (no experimental React). Elements that share a `view-transition-name` on both pages morph
// into each other. Unsupported browsers and reduced-motion users get a normal navigation.

type Start = (href: string) => void
const TransitionContext = createContext<Start | null>(null)

export function ViewTransitions({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const pending = useRef<(() => void) | null>(null)

  // The new page has committed once the pathname changes: let the transition capture it.
  useEffect(() => {
    pending.current?.()
    pending.current = null
  }, [pathname])

  const start = useCallback<Start>(
    (href) => {
      const target = new URL(href, window.location.href)
      const canAnimate =
        typeof document.startViewTransition === "function" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        target.pathname !== window.location.pathname
      if (!canAnimate) {
        router.push(href)
        return
      }
      document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            pending.current = resolve
            setTimeout(resolve, 2500) // never leave the page frozen if navigation stalls
            router.push(href)
          })
      )
    },
    [router]
  )

  return <TransitionContext.Provider value={start}>{children}</TransitionContext.Provider>
}

export function TransitionLink({ href, onClick, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const start = useContext(TransitionContext)
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || !start) return
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || props.target === "_blank") return
    e.preventDefault()
    start(href)
  }
  return <Link href={href} onClick={handleClick} {...props} />
}
