import { createClient } from '@/lib/supabase/server'
import { SiteHeader } from '@/components/home/site-header'
import { TrackingHero } from '@/components/home/tracking-hero'
import { Ticker } from '@/components/home/ticker'
import { HowItWorks } from '@/components/home/how-it-works'
import { GameLineup, type HomeGame } from '@/components/home/game-lineup'
import { SiteFooter } from '@/components/home/site-footer'

async function loadHomeData() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return { userEmail: null, games: [] as HomeGame[] }
  }

  try {
    const supabase = await createClient()

    const [{ data: { user } }, { data: games, error }] = await Promise.all([
      supabase.auth.getUser(),
      supabase
        .from('gameslist')
        .select(
          `
      id,
      game_id,
      title,
      description,
      icon,
      difficulty,
      duration,
      calories,
      players,
      link,
      isLocked
    `
        )
        .order('created_at', { ascending: true }),
    ])

    if (error) {
      console.error('Error fetching games:', error)
    }

    return {
      userEmail: user?.email ?? null,
      games: (games as HomeGame[]) ?? [],
    }
  } catch (error) {
    console.error('Error loading home data:', error)
    return { userEmail: null, games: [] as HomeGame[] }
  }
}

export default async function Home() {
  const { userEmail, games } = await loadHomeData()

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main"
        className="label-mono sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-primary focus:px-4 focus:py-2.5 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <SiteHeader userEmail={userEmail} />

      <main id="main">
        <TrackingHero signedIn={Boolean(userEmail)} />
        <Ticker />
        <HowItWorks />
        <GameLineup games={games} />
      </main>

      <SiteFooter />
    </div>
  )
}
