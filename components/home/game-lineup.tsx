'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  Activity,
  ArrowUpRight,
  Bird,
  Clock,
  Dumbbell,
  Flame,
  Hand,
  Music,
  Swords,
  Target,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Competitions from '@/components/competitions/Competitions'

export interface HomeGame {
  id?: string | number
  game_id: string
  title: string
  description: string | null
  icon: string | null
  difficulty: string | null
  duration: string | null
  calories: string | null
  players: string | null
  link: string | null
  isLocked: boolean | null
}

type ViewMode = 'games' | 'competitions'
type Difficulty = 'Easy' | 'Medium' | 'Hard'
type DifficultyFilter = 'All' | Difficulty

const DIFFICULTIES: Difficulty[] = ['Easy', 'Medium', 'Hard']
const DIFFICULTY_LEVEL: Record<Difficulty, number> = { Easy: 1, Medium: 2, Hard: 3 }
const FILTERS: DifficultyFilter[] = ['All', ...DIFFICULTIES]

const GAME_ICONS: Record<string, LucideIcon> = {
  Hand,
  Target,
  Swords,
  Music,
  Dumbbell,
  Bird,
  Activity,
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

function normaliseDifficulty(value: string | null): Difficulty | null {
  if (!value) return null
  const lowered = value.trim().toLowerCase()
  if (lowered === 'easy') return 'Easy'
  if (lowered === 'medium') return 'Medium'
  if (lowered === 'hard') return 'Hard'
  return null
}

function DifficultyMeter({ difficulty }: { difficulty: Difficulty | null }) {
  const level = difficulty ? DIFFICULTY_LEVEL[difficulty] : 0

  return (
    <span className="flex items-center gap-2">
      <span aria-hidden="true" className="flex items-end gap-[3px]">
        {[0, 1, 2].map((bar) => (
          <span
            key={bar}
            className={`w-1 ${bar === 2 ? 'h-4' : bar === 1 ? 'h-3' : 'h-2'} ${
              bar < level ? 'bg-accent' : 'bg-border'
            }`}
          />
        ))}
      </span>
      <span className="label-mono text-muted-foreground">{difficulty ?? 'Unrated'}</span>
    </span>
  )
}

function GameTile({ game, index }: { game: HomeGame; index: number }) {
  const Icon = (game.icon && GAME_ICONS[game.icon]) || Activity
  const difficulty = normaliseDifficulty(game.difficulty)
  const locked = Boolean(game.isLocked)

  const metadata = [
    { icon: Clock, label: 'Duration', value: game.duration },
    { icon: Flame, label: 'Calories', value: game.calories },
    { icon: Users, label: 'Players', value: game.players },
  ]

  return (
    <article className="group flex w-full flex-col bg-background p-6 transition-colors hover:bg-card">
      <div className="flex items-start justify-between gap-4">
        <span className="label-mono text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
        <DifficultyMeter difficulty={difficulty} />
      </div>

      <div className="mt-6 flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center border border-border text-primary transition-colors group-hover:border-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <h3 className="font-serif text-xl font-bold uppercase leading-tight tracking-tight text-balance">
          {game.title}
        </h3>
      </div>

      <p className="mb-6 mt-3 text-sm leading-relaxed text-muted-foreground">{game.description}</p>

      <div className="mt-auto grid grid-cols-3 gap-2 border-t border-border pt-4">
        {metadata.map(({ icon: MetaIcon, label, value }) => (
          <span
            key={label}
            className="flex items-center gap-1.5 truncate font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
            title={value ?? undefined}
          >
            <MetaIcon className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">
              <span className="sr-only">{label}: </span>
              {value || '—'}
            </span>
          </span>
        ))}
      </div>

      <div className="mt-5">
        {locked ? (
          <span className="label-mono flex h-11 items-center justify-center border border-border text-muted-foreground">
            Coming soon
          </span>
        ) : (
          <Link
            href={game.link || '/games'}
            className={`label-mono flex h-11 items-center justify-between border border-border px-4 text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground ${focusRing}`}
          >
            Play now
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  )
}

export function GameLineup({ games }: { games: HomeGame[] }) {
  const [view, setView] = useState<ViewMode>('games')
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('All')

  const counts = useMemo(() => {
    const tally: Record<DifficultyFilter, number> = { All: games.length, Easy: 0, Medium: 0, Hard: 0 }
    for (const game of games) {
      const normalised = normaliseDifficulty(game.difficulty)
      if (normalised) tally[normalised] += 1
    }
    return tally
  }, [games])

  const visibleGames = useMemo(() => {
    if (difficulty === 'All') return games
    return games.filter((game) => normaliseDifficulty(game.difficulty) === difficulty)
  }, [games, difficulty])

  const tabClass = (active: boolean) =>
    `label-mono px-4 py-2 transition-colors ${focusRing} ${
      active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
    }`

  return (
    <section id="games" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-mono text-primary">02 / Lineup</p>
            <h2 className="mt-4 font-serif text-4xl font-bold uppercase leading-[0.95] tracking-[-0.03em] md:text-5xl">
              Pick your game.
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
              Every game runs on the same tracking rig. Change the movement, change the game.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lineup view"
            className="inline-flex w-fit border border-border bg-card p-1"
          >
            <button
              type="button"
              role="tab"
              id="tab-games"
              aria-selected={view === 'games'}
              aria-controls="panel-games"
              onClick={() => setView('games')}
              className={tabClass(view === 'games')}
            >
              Games
            </button>
            <button
              type="button"
              role="tab"
              id="tab-competitions"
              aria-selected={view === 'competitions'}
              aria-controls="panel-competitions"
              onClick={() => setView('competitions')}
              className={tabClass(view === 'competitions')}
            >
              Competitions
            </button>
          </div>
        </div>

        {view === 'games' ? (
          <div role="tabpanel" id="panel-games" aria-labelledby="tab-games" className="mt-10">
            {games.length > 0 ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="label-mono mr-2 text-muted-foreground">Difficulty</span>
                  {FILTERS.map((filter) => {
                    const active = difficulty === filter
                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setDifficulty(filter)}
                        aria-pressed={active}
                        className={`label-mono border px-3 py-1.5 transition-colors ${focusRing} ${
                          active
                            ? 'border-foreground bg-foreground text-background'
                            : 'border-border text-muted-foreground hover:border-foreground/60 hover:text-foreground'
                        }`}
                      >
                        {filter} <span className="opacity-60">{counts[filter]}</span>
                      </button>
                    )
                  })}
                </div>

                {visibleGames.length > 0 ? (
                  <ul className="mt-6 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
                    {visibleGames.map((game, index) => (
                      <li key={game.game_id} className="flex border-b border-r border-border">
                        <GameTile game={game} index={index} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-6 border border-border p-8 text-sm text-muted-foreground">
                    No {difficulty.toLowerCase()} games in the lineup yet.{' '}
                    <button
                      type="button"
                      onClick={() => setDifficulty('All')}
                      className={`text-foreground underline underline-offset-4 ${focusRing}`}
                    >
                      Show all games
                    </button>
                  </p>
                )}
              </>
            ) : (
              <div className="border border-border p-10 text-center sm:p-14">
                <p className="label-mono text-muted-foreground">Lineup / 00</p>
                <p className="mt-3 font-serif text-2xl font-bold uppercase tracking-tight">
                  No games on the board yet
                </p>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  New motion games show up here as soon as they go live. The games page has everything
                  that is playable right now.
                </p>
                <Button asChild variant="outline" className="mt-6 border-border bg-transparent hover:bg-card hover:text-foreground">
                  <Link href="/games">
                    Open games page
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div role="tabpanel" id="panel-competitions" aria-labelledby="tab-competitions" className="mt-10">
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Competitions run on Solana. Connect a wallet to enter an open bracket, play the match, and
              the prize pool goes to the winner.
            </p>
            <div className="mt-6 rounded-lg bg-foreground p-2 text-background md:p-3">
              <Competitions />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
