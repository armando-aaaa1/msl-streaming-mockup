import { useEffect, useMemo, useState } from 'react'
import { MATCHUPS } from '../data'
import { tickClock } from '../lib'
import type { Matchup } from '../types'

export function useLiveBoard(extra: Matchup[] = []) {
  const [clocks, setClocks] = useState<Record<string, string>>(() =>
    Object.fromEntries(MATCHUPS.map((matchup) => [matchup.id, matchup.clock])),
  )

  useEffect(() => {
    const id = window.setInterval(() => {
      setClocks((current) => {
        const next = { ...current }
        for (const matchup of MATCHUPS) {
          if (matchup.status !== 'LIVE') continue
          const clock = next[matchup.id] ?? matchup.clock
          next[matchup.id] = tickClock(clock, matchup.sport, matchup.status)
        }
        return next
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  const matchups = useMemo(() => {
    const source = [...MATCHUPS, ...extra]
    return source.map((matchup) => {
      if (matchup.status !== 'LIVE') return matchup
      const clock = clocks[matchup.id] ?? matchup.clock
      return {
        ...matchup,
        clock,
        ticker: matchup.ticker.includes(matchup.clock)
          ? matchup.ticker.replace(matchup.clock, clock)
          : matchup.ticker,
      }
    })
  }, [clocks, extra])

  return { matchups }
}
