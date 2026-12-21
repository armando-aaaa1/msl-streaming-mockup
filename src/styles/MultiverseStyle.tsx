import { useState } from 'react'
import { MATCHUPS, SPORTS, assetUrl } from '../data'

export function MultiverseStyle() {
  const [votes, setVotes] = useState<Record<string, { a: number; b: number }>>(() =>
    Object.fromEntries(MATCHUPS.map((matchup) => [matchup.id, { a: matchup.pollA, b: matchup.pollB }])),
  )
  const [winners, setWinners] = useState<Record<string, 'a' | 'b'>>({})
  const [preview, setPreview] = useState('')
  const [sport, setSport] = useState<string>('All')

  const visible = MATCHUPS.filter((matchup) => sport === 'All' || matchup.sport === sport)

  const vote = (id: string, side: 'a' | 'b') => {
    setVotes((current) => {
      const row = current[id] ?? { a: 50, b: 50 }
      return {
        ...current,
        [id]: side === 'a' ? { a: row.a + 2, b: Math.max(8, row.b - 1) } : { a: Math.max(8, row.a - 1), b: row.b + 2 },
      }
    })
    setWinners((current) => ({ ...current, [id]: side }))
  }

  const simulate = (id: string) => {
    const matchup = MATCHUPS.find((item) => item.id === id)
    if (!matchup) return
    const row = votes[id] ?? { a: matchup.pollA, b: matchup.pollB }
    const scoreA = 90 + (row.a % 12)
    const scoreB = 88 + (row.b % 11)
    setPreview(`${matchup.shortTitle}: ${matchup.sideAShort} ${scoreA} - ${scoreB} ${matchup.sideBShort}. Highlight: late surge, crowd on its feet.`)
  }

  const share = (id: string, side: 'a' | 'b') => {
    const row = votes[id] ?? { a: 50, b: 50 }
    const total = row.a + row.b
    return total ? Math.round(((side === 'a' ? row.a : row.b) / total) * 100) : 50
  }

  const advanced = MATCHUPS.filter((matchup) => winners[matchup.id]).map((matchup) =>
    winners[matchup.id] === 'a' ? matchup.sideAShort : matchup.sideBShort,
  )

  return (
    <div
      data-testid="style-10"
      className="min-h-screen bg-[#07142B] pb-24 text-white"
      style={{
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }}
    >
      <header className="border-b border-white/15 px-4 py-3 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="msl-wordmark text-3xl">MSL.</p>
            <h1 className="mt-1 text-3xl font-semibold">All-Time Multiverse Bracket</h1>
          </div>
          <p className="text-sm text-white/70">Where Legends Are Reborn. Vote a node, then simulate the winner.</p>
        </div>
      </header>

      <section className="px-4 py-3 md:px-8">
        <p className="text-xs tracking-[0.2em] text-cyan-300 uppercase">Sport constellation</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSport('All')}
            className={`rounded-full border px-3 py-1 text-sm ${sport === 'All' ? 'border-cyan-300 bg-cyan-300/15' : 'border-cyan-300/40'}`}
          >
            All sports
          </button>
          {SPORTS.map((item) => {
            const matchup = MATCHUPS.find((entry) => entry.sport === item)!
            return (
              <button
                key={item}
                type="button"
                onClick={() => setSport(item)}
                className={`flex items-center gap-2 rounded-full border px-3 py-1 text-sm ${
                  sport === item ? 'border-cyan-300 bg-cyan-300/15' : 'border-cyan-300/40'
                }`}
              >
                <img src={assetUrl(matchup.image)} alt="" className="h-6 w-6 rounded-full object-cover" />
                {item}
              </button>
            )
          })}
        </div>
      </section>

      <section className="mx-4 mb-3 border border-cyan-300/40 px-3 py-2 md:mx-8">
        <p className="text-xs tracking-[0.2em] text-cyan-300 uppercase">GOAT path · Round of 9 to final</p>
        <p className="mt-1 text-sm">
          {advanced.length ? advanced.join(' · ') : 'Vote any node to advance a legend into the final field.'}
        </p>
      </section>

      <section className="grid gap-2 px-4 pb-4 md:grid-cols-2 xl:grid-cols-3 md:px-8">
        {visible.map((matchup, index) => (
          <div key={matchup.id} className="border border-white/20 bg-[#07142B]/80 p-2">
            <p className="text-xs text-cyan-300">
              Node {String(index + 1).padStart(2, '0')} · {matchup.sport}
            </p>
            {(['a', 'b'] as const).map((side) => (
              <button
                key={side}
                type="button"
                data-testid={`vote-${matchup.id}-${side}`}
                onClick={() => vote(matchup.id, side)}
                className={`mt-1.5 flex w-full items-center gap-2 border px-2 py-1.5 text-left text-sm ${
                  winners[matchup.id] === side ? 'border-cyan-300 bg-cyan-300/10' : 'border-white/15'
                }`}
              >
                  <img src={assetUrl(matchup.image)} alt="" className="h-8 w-12 object-cover" />
                <span className="flex-1">{side === 'a' ? matchup.sideAShort : matchup.sideBShort}</span>
                <span className="text-cyan-300">{share(matchup.id, side)}%</span>
              </button>
            ))}
            <button
              type="button"
              data-testid={`sim-${matchup.id}`}
              onClick={() => simulate(matchup.id)}
                className="mt-2 w-full border border-white/20 px-3 py-1.5 text-sm"
            >
              Simulate node
            </button>
          </div>
        ))}
      </section>

      {preview ? (
        <p data-testid="bracket-preview" className="mx-4 mb-4 text-sm text-white/80 md:mx-8">
          {preview}
        </p>
      ) : null}
    </div>
  )
}
