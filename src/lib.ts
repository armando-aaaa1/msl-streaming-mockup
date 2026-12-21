import { SPORT_IMAGES, WHAT_IF_SIDES } from './data'
import type { Matchup, Sport, StatLine, WhatIfResult } from './types'

export function pollPercents(votesA: number, votesB: number, fallbackA: number, fallbackB: number) {
  const total = votesA + votesB
  if (!total) return { a: fallbackA.toFixed(1), b: fallbackB.toFixed(1), widthA: fallbackA, widthB: fallbackB }
  const a = (votesA / total) * 100
  const b = 100 - a
  return { a: a.toFixed(1), b: b.toFixed(1), widthA: a, widthB: b }
}

export function hashString(input: string): number {
  let hash = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

export function tickClock(clock: string, sport: Sport, status: Matchup['status']): string {
  if (status !== 'LIVE') return clock

  const quarter = clock.match(/^(Q[1-4]|P[1-3]|OT)\s+(\d+):(\d{2})$/)
  if (quarter) {
    let minutes = Number(quarter[2])
    let seconds = Number(quarter[3])
    if (minutes === 0 && seconds === 0) return clock
    if (seconds === 0) {
      minutes -= 1
      seconds = 59
    } else {
      seconds -= 1
    }
    return `${quarter[1]} ${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const soccer = clock.match(/^(\d+)'$/)
  if (soccer && sport === 'Soccer') {
    return clock
  }

  return clock
}

function sportStats(sport: Sport, seed: number, sideA: string, sideB: string): StatLine[] {
  const n = (offset: number, min: number, max: number) =>
    String(min + ((seed + offset) % (max - min + 1)))

  switch (sport) {
    case 'Basketball':
      return [
        { label: 'Proj. points', a: n(1, 102, 124), b: n(2, 100, 122) },
        { label: 'Pace', a: n(3, 94, 104), b: n(4, 96, 108) },
        { label: 'Half-court rating', a: n(5, 108, 122), b: n(6, 107, 121) },
        { label: 'Rim pressure', a: `${n(7, 28, 46)}%`, b: `${n(8, 26, 44)}%` },
      ]
    case 'Soccer':
      return [
        { label: 'Proj. xG', a: (1.1 + ((seed + 1) % 14) / 10).toFixed(2), b: (1.0 + ((seed + 3) % 14) / 10).toFixed(2) },
        { label: 'Press success', a: `${n(4, 28, 46)}%`, b: `${n(5, 27, 45)}%` },
        { label: 'Final third entries', a: n(6, 38, 62), b: n(7, 36, 60) },
        { label: 'Set piece threat', a: n(8, 6, 10), b: n(9, 6, 10) },
      ]
    case 'Football':
      return [
        { label: 'Proj. points', a: n(1, 17, 34), b: n(2, 16, 33) },
        { label: 'EPA / play', a: (0.08 + ((seed + 2) % 18) / 100).toFixed(2), b: (0.07 + ((seed + 4) % 18) / 100).toFixed(2) },
        { label: 'Success rate', a: `${n(5, 42, 56)}%`, b: `${n(6, 41, 55)}%` },
        { label: 'Explosive plays', a: n(7, 4, 9), b: n(8, 4, 9) },
      ]
    case 'F1 Racing':
      return [
        { label: 'Race pace', a: `+0.0${n(1, 0, 8)}s`, b: `+0.0${n(2, 0, 9)}s` },
        { label: 'Quali delta', a: `${(Number(n(3, 1, 9)) / 100).toFixed(2)}s`, b: `${(Number(n(4, 1, 9)) / 100).toFixed(2)}s` },
        { label: 'Tire deg', a: `${n(5, 2, 8)}/10`, b: `${n(6, 2, 8)}/10` },
        { label: 'Overtake window', a: `${n(7, 18, 44)}%`, b: `${n(8, 18, 44)}%` },
      ]
    case 'Hockey':
      return [
        { label: 'Proj. goals', a: n(1, 2, 5), b: n(2, 2, 5) },
        { label: 'Shot share', a: `${n(3, 46, 58)}%`, b: `${n(4, 42, 54)}%` },
        { label: 'Rush chances', a: n(5, 6, 14), b: n(6, 6, 14) },
        { label: 'Faceoff edge', a: `${n(7, 47, 58)}%`, b: `${n(8, 42, 53)}%` },
      ]
    case 'Baseball':
      return [
        { label: 'Proj. runs', a: n(1, 3, 7), b: n(2, 3, 7) },
        { label: 'wOBA', a: (0.32 + ((seed + 2) % 12) / 100).toFixed(3), b: (0.31 + ((seed + 4) % 12) / 100).toFixed(3) },
        { label: 'HR threat', a: n(5, 1, 3), b: n(6, 1, 3) },
        { label: 'Bullpen edge', a: `${n(7, 4, 9)}/10`, b: `${n(8, 4, 9)}/10` },
      ]
    case 'Boxing':
      return [
        { label: 'Win path', a: sideA.includes('Ali') ? 'Range and jab' : 'Pressure', b: sideB.includes('Tyson') ? 'Inside power' : 'Craft' },
        { label: 'Round win %', a: `${n(3, 46, 62)}%`, b: `${n(4, 38, 54)}%` },
        { label: 'KO threat', a: `${n(5, 18, 42)}%`, b: `${n(6, 28, 62)}%` },
        { label: 'Late rounds', a: `${n(7, 5, 9)}/10`, b: `${n(8, 4, 8)}/10` },
      ]
    case 'MMA':
      return [
        { label: 'Win path', a: 'Chain wrestling', b: 'Range and scramble' },
        { label: 'TD success', a: `${n(3, 38, 62)}%`, b: `${n(4, 28, 52)}%` },
        { label: 'Strike diff', a: n(5, 8, 28), b: n(6, 10, 30) },
        { label: 'Cardio', a: `${n(7, 7, 10)}/10`, b: `${n(8, 7, 10)}/10` },
      ]
  }
}

export function simulateMatchup(
  sport: Sport,
  sideAId: string,
  sideBId: string,
  venueId: string,
  venueLabel: string,
): WhatIfResult {
  const sides = WHAT_IF_SIDES[sport]
  const sideA = sides.find((side) => side.id === sideAId)?.label ?? sideAId
  const sideB = sides.find((side) => side.id === sideBId)?.label ?? sideBId
  const seed = hashString(`${sport}|${sideAId}|${sideBId}|${venueId}`)
  let oddsA = 38 + (seed % 25)
  if (oddsA === 50) oddsA = 51
  const oddsB = 100 - oddsA
  const favorite = oddsA >= oddsB ? sideA : sideB
  const stats = sportStats(sport, seed, sideA, sideB)

  return {
    sport,
    sideA,
    sideB,
    venue: venueLabel,
    image: SPORT_IMAGES[sport],
    oddsA,
    oddsB,
    favorite,
    narrative: `${favorite} grades out in front under ${venueLabel}. The Matrix model leans on era-adjusted pace, finishing equity, and how this ruleset rewards the primary weapon.`,
    stats,
  }
}

export function resultToMatchup(result: WhatIfResult): Matchup {
  return {
    id: `whatif-${hashString(`${result.sport}|${result.sideA}|${result.sideB}|${result.venue}`)}`,
    sport: result.sport,
    title: `${result.sideA} vs. ${result.sideB}`,
    shortTitle: `${result.sideA} vs. ${result.sideB}`,
    sideA: result.sideA,
    sideB: result.sideB,
    sideAShort: result.sideA,
    sideBShort: result.sideB,
    image: result.image,
    status: 'LIVE',
    scoreA: result.sport === 'F1 Racing' ? 'P1' : '0',
    scoreB: result.sport === 'F1 Racing' ? 'P2' : '0',
    clock: result.sport === 'F1 Racing' ? 'Lap 1/78' : result.sport === 'Soccer' ? "1'" : 'Opening tip',
    viewers: 'Simulated broadcast',
    hype: result.narrative,
    venue: result.venue,
    ticker: `${result.sideA} vs ${result.sideB}`,
    stats: result.stats,
    pollA: result.oddsA,
    pollB: result.oddsB,
  }
}
