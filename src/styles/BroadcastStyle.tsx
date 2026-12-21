import { useCallback, useEffect, useMemo, useState } from 'react'
import { BroadcastModal } from '../components/BroadcastModal'
import { FormatCard } from '../components/FormatCard'
import { FormatModal } from '../components/FormatModal'
import { Hero } from '../components/Hero'
import { HorizontalRow } from '../components/HorizontalRow'
import { MatchupCard } from '../components/MatchupCard'
import { Navbar } from '../components/Navbar'
import { PickModal } from '../components/PickModal'
import { SportCard } from '../components/SportCard'
import { Ticker } from '../components/Ticker'
import { WhatIfBuilder } from '../components/WhatIfBuilder'
import { FORMATS, HERO_IDS, MATCHUPS, SPORT_SHOWCASE } from '../data'
import { useLiveBoard } from '../hooks/useLiveBoard'
import { resultToMatchup } from '../lib'
import type { Matchup, NavSection, PollState, SportFilter, WhatIfResult } from '../types'

function initialPolls(): Record<string, PollState> {
  return Object.fromEntries(
    MATCHUPS.map((matchup) => [
      matchup.id,
      {
        a: matchup.pollA,
        b: matchup.pollB,
        votesA: matchup.pollA,
        votesB: matchup.pollB,
      },
    ]),
  )
}

export function BroadcastStyle() {
  const [sport, setSport] = useState<SportFilter>('All Sports')
  const [heroId, setHeroId] = useState<string>(HERO_IDS[0])
  const [menuOpen, setMenuOpen] = useState(false)
  const [broadcastId, setBroadcastId] = useState<string | null>(null)
  const [pickId, setPickId] = useState<string | null>(null)
  const [formatId, setFormatId] = useState<string | null>(null)
  const [customMatchups, setCustomMatchups] = useState<Matchup[]>([])
  const [polls, setPolls] = useState<Record<string, PollState>>(initialPolls)

  const { matchups } = useLiveBoard(customMatchups)

  useEffect(() => {
    const id = window.setInterval(() => {
      setPolls((current) => {
        const next = { ...current }
        for (const key of Object.keys(next)) {
          const poll = next[key]
          const bumpA = Math.random() > 0.5 ? 1 : 0
          const bumpB = bumpA ? 0 : 1
          next[key] = {
            ...poll,
            votesA: poll.votesA + bumpA,
            votesB: poll.votesB + bumpB,
          }
        }
        return next
      })
    }, 4000)
    return () => window.clearInterval(id)
  }, [])

  const visibleMatchups = useMemo(
    () => (sport === 'All Sports' ? matchups.filter((item) => MATCHUPS.some((base) => base.id === item.id)) : matchups.filter((item) => item.sport === sport && MATCHUPS.some((base) => base.id === item.id))),
    [matchups, sport],
  )

  const visibleSports = useMemo(
    () => (sport === 'All Sports' ? SPORT_SHOWCASE : SPORT_SHOWCASE.filter((item) => item.sport === sport)),
    [sport],
  )

  const heroes = useMemo(
    () => HERO_IDS.map((id) => matchups.find((item) => item.id === id)).filter((item): item is Matchup => Boolean(item)),
    [matchups],
  )

  const hero = matchups.find((item) => item.id === heroId) ?? heroes[0] ?? matchups[0]

  const findMatchup = useCallback(
    (id: string | null) => (id ? matchups.find((item) => item.id === id) : undefined),
    [matchups],
  )

  const broadcast = findMatchup(broadcastId)
  const pick = findMatchup(pickId)
  const format = FORMATS.find((item) => item.id === formatId)

  const ensurePoll = (matchup: Matchup) => {
    setPolls((current) => {
      if (current[matchup.id]) return current
      return {
        ...current,
        [matchup.id]: {
          a: matchup.pollA,
          b: matchup.pollB,
          votesA: matchup.pollA,
          votesB: matchup.pollB,
        },
      }
    })
  }

  const vote = (id: string, side: 'a' | 'b') => {
    setPolls((current) => {
      const poll = current[id]
      if (!poll || poll.voted) return current
      return {
        ...current,
        [id]: {
          ...poll,
          voted: side,
          votesA: poll.votesA + (side === 'a' ? 6 : 0),
          votesB: poll.votesB + (side === 'b' ? 6 : 0),
        },
      }
    })
  }

  const openBroadcast = (id: string) => {
    const matchup = findMatchup(id)
    if (matchup) ensurePoll(matchup)
    setPickId(null)
    setBroadcastId(id)
  }

  const openPick = (id: string) => {
    const matchup = findMatchup(id)
    if (matchup) ensurePoll(matchup)
    setPickId(id)
  }

  const onNav = (section: NavSection) => {
    const target = section === 'home' ? 'home' : section
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const launchWhatIf = (result: WhatIfResult) => {
    const matchup = resultToMatchup(result)
    setCustomMatchups((current) => {
      if (current.some((item) => item.id === matchup.id)) return current
      return [...current, matchup]
    })
    ensurePoll(matchup)
    setBroadcastId(matchup.id)
  }

  if (!hero) return null

  return (
    <div className="broadcast-shell min-h-screen pb-28 text-white">
      <Ticker matchups={matchups.filter((item) => MATCHUPS.some((base) => base.id === item.id))} onSelect={openBroadcast} />
      <Navbar
        sport={sport}
        onSport={(next) => {
          setSport(next)
          if (next === 'All Sports') return
          const current = matchups.find((item) => item.id === heroId)
          if (current?.sport === next) return
          const featured = matchups.find((item) => item.sport === next)
          if (featured) setHeroId(featured.id)
        }}
        onNav={onNav}
        menuOpen={menuOpen}
        onMenu={setMenuOpen}
      />

      <Hero
        matchup={hero}
        heroes={heroes}
        onWatch={() => openBroadcast(hero.id)}
        onPick={() => openPick(hero.id)}
        onSelectHero={setHeroId}
      />

      <div id="live">
        <HorizontalRow
          title="Live & Upcoming Marquee Face-Offs"
          subtitle="Cross-era cards with live scores, clocks, and a packed room."
        >
          {visibleMatchups.map((matchup) => (
            <MatchupCard key={matchup.id} matchup={matchup} onOpen={openBroadcast} />
          ))}
        </HorizontalRow>
      </div>

      <div id="leagues">
        <HorizontalRow
          title="League Formats & Tournaments"
          subtitle="How MSL turns any-era talent into a season, a bracket, and a weekly card."
        >
          {FORMATS.map((item) => (
            <FormatCard key={item.id} format={item} onOpen={setFormatId} />
          ))}
        </HorizontalRow>
      </div>

      <HorizontalRow
        title="Across the Matrix"
        subtitle="Basketball is launch wedge #1. The platform spans every major global sport."
      >
        {visibleSports.map((item) => (
          <SportCard key={item.sport} item={item} onSelect={() => setSport(item.sport)} />
        ))}
      </HorizontalRow>

      <WhatIfBuilder onLaunch={launchWhatIf} />

      <footer className="border-t border-white/10 px-4 py-8 md:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="msl-wordmark text-[32px] text-white">MSL.</p>
          <p className="text-sm text-[#93a8c2]">Where Legends Are Reborn.</p>
        </div>
      </footer>

      {broadcast && polls[broadcast.id] ? (
        <BroadcastModal
          matchup={broadcast}
          poll={polls[broadcast.id]}
          onVote={(side) => vote(broadcast.id, side)}
          onClose={() => setBroadcastId(null)}
        />
      ) : null}

      {pick && polls[pick.id] ? (
        <PickModal
          matchup={pick}
          poll={polls[pick.id]}
          onVote={(side) => vote(pick.id, side)}
          onClose={() => setPickId(null)}
          onWatch={() => openBroadcast(pick.id)}
        />
      ) : null}

      {format ? (
        <FormatModal
          format={format}
          onClose={() => setFormatId(null)}
          onFilter={() => {
            if (format.ctaSport) setSport(format.ctaSport)
            setFormatId(null)
            document.getElementById('live')?.scrollIntoView({ behavior: 'smooth' })
          }}
        />
      ) : null}
    </div>
  )
}
