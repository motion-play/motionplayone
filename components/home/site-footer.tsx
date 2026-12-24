import Link from 'next/link'
import { Activity } from 'lucide-react'

const PLAY_LINKS = [
  { href: '/games', label: 'Games' },
  { href: '/competitions', label: 'Competitions' },
  { href: '/leaderboard', label: 'Leaderboard' },
  { href: '/#how-it-works', label: 'How it works' },
]

const PLATFORM_LINKS = [
  { href: '/auth/login', label: 'Log in' },
  { href: '/auth/sign-up', label: 'Sign up' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
]

const focusRing =
  'rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className={`inline-flex items-center gap-2.5 ${focusRing}`}>
              <span className="flex size-8 items-center justify-center rounded-[6px] bg-primary text-primary-foreground">
                <Activity className="size-[18px]" aria-hidden="true" />
              </span>
              <span className="font-serif text-lg font-bold tracking-tight">MotionPlay</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Turn your webcam into a motion controller. Browser games powered by on-device pose
              detection, with Solana competitions on top.
            </p>
          </div>

          <nav aria-label="Play">
            <h2 className="label-mono text-muted-foreground">Play</h2>
            <ul className="mt-4 space-y-2.5">
              {PLAY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-sm text-foreground/85 transition-colors hover:text-foreground ${focusRing}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Platform">
            <h2 className="label-mono text-muted-foreground">Platform</h2>
            <ul className="mt-4 space-y-2.5">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-sm text-foreground/85 transition-colors hover:text-foreground ${focusRing}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label-mono text-muted-foreground">© {year} MotionPlay — Built by Justin</p>
          <p className="label-mono text-muted-foreground">Made for browsers with a camera</p>
        </div>
      </div>
    </footer>
  )
}
