'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Activity, ArrowUpRight, Menu, X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

const NAV_LINKS = [
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/games', label: 'Games' },
  { href: '/leaderboard', label: 'Leaderboard' },
]

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

export function SiteHeader({ userEmail }: { userEmail: string | null }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const handleSignOut = async () => {
    try {
      await createClient().auth.signOut()
    } catch (error) {
      console.error('Sign out failed', error)
    }
    setOpen(false)
    router.push('/')
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <Link href="/" className={`flex items-center gap-2.5 rounded-sm ${focusRing}`}>
          <span className="flex size-8 items-center justify-center rounded-[6px] bg-primary text-primary-foreground">
            <Activity className="size-[18px]" aria-hidden="true" />
          </span>
          <span className="font-serif text-lg font-bold tracking-tight">MotionPlay</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`label-mono rounded-sm py-1 text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          {userEmail ? (
            <>
              <span className="hidden max-w-[180px] truncate text-sm text-muted-foreground lg:inline">
                {userEmail}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className={`label-mono border border-border px-4 py-2 text-foreground transition-colors hover:border-foreground ${focusRing}`}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className={`text-sm text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
              >
                Log in
              </Link>
              <Link
                href="/auth/sign-up"
                className={`label-mono inline-flex h-9 items-center gap-1.5 bg-primary px-4 text-primary-foreground transition-colors hover:bg-primary/90 ${focusRing}`}
              >
                Sign up
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`inline-flex size-10 items-center justify-center border border-border text-foreground md:hidden ${focusRing}`}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-border bg-background md:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col px-5 py-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`label-mono border-b border-border py-4 text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
              >
                {link.label}
              </Link>
            ))}

            <div className="flex items-center gap-3 py-4">
              {userEmail ? (
                <>
                  <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">{userEmail}</span>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className={`label-mono border border-border px-4 py-2 text-foreground ${focusRing}`}
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    onClick={() => setOpen(false)}
                    className={`label-mono inline-flex h-10 flex-1 items-center justify-center border border-border text-foreground ${focusRing}`}
                  >
                    Log in
                  </Link>
                  <Link
                    href="/auth/sign-up"
                    onClick={() => setOpen(false)}
                    className={`label-mono inline-flex h-10 flex-1 items-center justify-center gap-1.5 bg-primary text-primary-foreground ${focusRing}`}
                  >
                    Sign up
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
