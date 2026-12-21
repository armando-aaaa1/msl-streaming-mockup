import { useMemo, useState } from 'react'
import { SPORTS, WHAT_IF_SIDES, WHAT_IF_VENUES, assetUrl } from '../data'
import { simulateMatchup } from '../lib'
import type { Sport, WhatIfResult } from '../types'

interface WhatIfBuilderProps {
  onLaunch: (result: WhatIfResult) => void
}

export function WhatIfBuilder({ onLaunch }: WhatIfBuilderProps) {
  const [sport, setSport] = useState<Sport>('Basketball')
  const [sideA, setSideA] = useState(WHAT_IF_SIDES.Basketball[0].id)
  const [sideB, setSideB] = useState(WHAT_IF_SIDES.Basketball[1].id)
  const [venue, setVenue] = useState(WHAT_IF_VENUES.Basketball[0].id)
  const [result, setResult] = useState<WhatIfResult | null>(null)
  const [error, setError] = useState('')

  const sides = WHAT_IF_SIDES[sport]
  const venues = WHAT_IF_VENUES[sport]

  const venueLabel = useMemo(
    () => venues.find((item) => item.id === venue)?.label ?? venues[0].label,
    [venue, venues],
  )

  const changeSport = (next: Sport) => {
    setSport(next)
    setSideA(WHAT_IF_SIDES[next][0].id)
    setSideB(WHAT_IF_SIDES[next][1].id)
    setVenue(WHAT_IF_VENUES[next][0].id)
    setResult(null)
    setError('')
  }

  const run = () => {
    if (sideA === sideB) {
      setError('Pick two different sides. The Matrix needs a real debate.')
      return
    }
    setError('')
    setResult(simulateMatchup(sport, sideA, sideB, venue, venueLabel))
  }

  return (
    <section id="whatif" className="mx-auto max-w-[1440px] px-4 py-10 md:px-8">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#08182e]/90">
        <div className="border-b border-white/10 px-5 py-5 md:px-8">
          <p className="text-[11px] font-bold tracking-[0.2em] text-[#93a8c2] uppercase">
            What If desk
          </p>
          <h2 className="display mt-1 text-[34px] text-white md:text-[42px]">Build the debate</h2>
          <p className="mt-2 max-w-2xl text-sm text-[#c5d4e6]">
            Pick a sport, lock two eras, choose the ruleset, and simulate the card. Then jump straight into the broadcast booth.
          </p>
        </div>

        <div className="grid gap-6 px-5 py-6 md:grid-cols-2 md:px-8 lg:grid-cols-4">
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold tracking-wide text-[#93a8c2] uppercase">
              Sport
            </span>
            <select
              data-testid="whatif-sport"
              value={sport}
              onChange={(event) => changeSport(event.target.value as Sport)}
              className="w-full rounded-md border border-white/15 bg-[#061325] px-3 py-2.5 text-sm text-white"
            >
              {SPORTS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold tracking-wide text-[#93a8c2] uppercase">
              Side A
            </span>
            <select
              data-testid="whatif-side-a"
              value={sideA}
              onChange={(event) => setSideA(event.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#061325] px-3 py-2.5 text-sm text-white"
            >
              {sides.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold tracking-wide text-[#93a8c2] uppercase">
              Side B
            </span>
            <select
              data-testid="whatif-side-b"
              value={sideB}
              onChange={(event) => setSideB(event.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#061325] px-3 py-2.5 text-sm text-white"
            >
              {sides.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold tracking-wide text-[#93a8c2] uppercase">
              Venue / Ruleset
            </span>
            <select
              data-testid="whatif-venue"
              value={venue}
              onChange={(event) => setVenue(event.target.value)}
              className="w-full rounded-md border border-white/15 bg-[#061325] px-3 py-2.5 text-sm text-white"
            >
              {venues.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-3 px-5 pb-6 md:px-8">
          <button
            type="button"
            data-testid="whatif-simulate"
            onClick={run}
            className="rounded-md bg-white px-5 py-3 text-sm font-bold text-[#061325] hover:bg-[#d7e4f5]"
          >
            Simulate Matchup
          </button>
          {error ? <p className="text-sm text-[#ff8d8d]">{error}</p> : null}
        </div>

        {result ? (
          <div
            data-testid="whatif-result"
            className="grid gap-0 border-t border-white/10 md:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="relative min-h-[240px]">
              <img
                src={assetUrl(result.image)}
                alt={`${result.sideA} vs. ${result.sideB}`}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="scrim-card absolute inset-0" />
              <div className="relative flex h-full min-h-[240px] flex-col justify-end p-5">
                <p className="text-[11px] font-bold tracking-[0.18em] text-white/70 uppercase">
                  {result.sport} · {result.venue}
                </p>
                <h3 className="display mt-1 text-[32px] leading-none text-white">
                  {result.sideA} vs. {result.sideB}
                </h3>
              </div>
            </div>
            <div className="bg-[#061325] p-5 md:p-6">
              <p className="text-sm leading-relaxed text-[#d7e4f5]">{result.narrative}</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                  <p className="text-[11px] text-[#93a8c2] uppercase">Side A win odds</p>
                  <p className="display text-[32px] text-white">{result.oddsA}%</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                  <p className="text-[11px] text-[#93a8c2] uppercase">Side B win odds</p>
                  <p className="display text-[32px] text-white">{result.oddsB}%</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {result.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-[13px]"
                  >
                    <span className="text-right font-semibold text-white">{stat.a}</span>
                    <span className="text-center text-[#93a8c2]">{stat.label}</span>
                    <span className="font-semibold text-white">{stat.b}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                data-testid="whatif-launch"
                onClick={() => onLaunch(result)}
                className="mt-5 w-full rounded-md bg-[#ff2a2a] px-4 py-3 text-sm font-bold text-white hover:bg-[#e01f1f]"
              >
                Launch Simulated Broadcast
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
