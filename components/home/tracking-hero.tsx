import Link from 'next/link'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TrackingStage } from '@/components/home/skeleton-rig'

const stats = [
  { value: '17', suffix: '', label: 'Keypoints tracked' },
  { value: '30', suffix: 'fps', label: 'Pose inference' },
  { value: '0', suffix: '', label: 'Installs needed' },
]

export function TrackingHero({ signedIn }: { signedIn: boolean }) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className="hud-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16">
        <div>
          <p className="label-mono inline-flex items-center gap-2 border border-border bg-card px-3 py-1.5 text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary animate-blink" aria-hidden="true" />
            Webcam motion capture
          </p>

          <h1 className="mt-7 font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-balance">
            Your body
            <br />
            is the
            <br />
            <span className="text-primary">controller.</span>
          </h1>

          <p className="mt-7 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            MotionPlay turns your webcam into a motion sensor. Stand in frame, move, and every punch,
            wave, jump and squat drives the game as you go — no hardware, no downloads.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-md px-6 font-serif text-sm font-bold uppercase tracking-[0.14em]"
            >
              <Link href={signedIn ? '/games' : '/auth/login'}>
                {signedIn ? 'Pick a game' : 'Start playing'}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-md border-border bg-transparent px-6 font-serif text-sm font-bold uppercase tracking-[0.14em] hover:bg-card hover:text-foreground"
            >
              <Link href="#how-it-works">
                How it works
                <ArrowDown aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 border-t border-border">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col-reverse gap-1 pt-4 ${index > 0 ? 'border-l border-border pl-4' : ''}`}
              >
                <dt className="label-mono text-muted-foreground">{stat.label}</dt>
                <dd className="font-serif text-3xl font-bold tracking-tight">
                  {stat.value}
                  {stat.suffix ? (
                    <span className="ml-1 text-sm font-medium text-muted-foreground">{stat.suffix}</span>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 max-w-md text-xs leading-relaxed text-muted-foreground">
            Pose detection runs locally in the browser with TensorFlow.js. Nothing to install.
          </p>
        </div>

        <div className="mx-auto w-full max-w-[440px] lg:mx-0 lg:justify-self-end">
          <TrackingStage />
        </div>
      </div>
    </section>
  )
}
