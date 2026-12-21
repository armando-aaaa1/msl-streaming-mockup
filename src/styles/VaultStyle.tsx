import { useState, type MouseEvent } from 'react'
import { MATCHUPS, assetUrl } from '../data'
import { RARITY } from '../showcase'

export function VaultStyle() {
  const [flipped, setFlipped] = useState<string | null>(null)
  const [tilt, setTilt] = useState<Record<string, { x: number; y: number }>>({})
  const [mintA, setMintA] = useState(MATCHUPS[0].sideAShort)
  const [mintB, setMintB] = useState(MATCHUPS[0].sideBShort)
  const [minted, setMinted] = useState('')
  const [sim, setSim] = useState('')

  const onMove = (id: string, event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -16
    setTilt((current) => ({ ...current, [id]: { x, y } }))
  }

  return (
    <div data-testid="style-9" className="relative min-h-screen overflow-hidden bg-[#0C0B10] pb-32 text-white">
      <div className="pointer-events-none absolute top-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
      <header className="relative px-4 py-6 text-center md:px-8">
        <p className="text-xs tracking-[0.3em] text-white/50 uppercase">MSL Card Vault</p>
        <h1 className="mt-2 text-4xl font-semibold md:text-5xl">Jordan vs. LeBron</h1>
        <p className="mt-2 text-white/65">Where Legends Are Reborn. Hover to tilt. Click to flip.</p>
        <div className="mx-auto mt-4 flex max-w-[720px] flex-wrap items-center justify-center gap-2" data-testid="mint-builder">
          <select value={mintA} onChange={(e) => setMintA(e.target.value)} className="rounded-lg bg-black/40 px-3 py-2 text-sm">
            {MATCHUPS.map((item) => (
              <option key={item.id} value={item.sideAShort}>{item.sideAShort}</option>
            ))}
          </select>
          <span className="text-white/50">vs.</span>
          <select value={mintB} onChange={(e) => setMintB(e.target.value)} className="rounded-lg bg-black/40 px-3 py-2 text-sm">
            {MATCHUPS.map((item) => (
              <option key={item.id} value={item.sideBShort}>{item.sideBShort}</option>
            ))}
          </select>
          <button
            type="button"
            data-testid="mint-card"
            onClick={() => setMinted(`${mintA} vs. ${mintB} minted as DREAM FOIL.`)}
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black"
          >
            Mint Dream Card
          </button>
          {minted ? <p className="w-full text-sm text-[#f5d76e]">{minted}</p> : null}
          {sim ? <p className="w-full text-sm text-white/70">{sim}</p> : null}
        </div>
      </header>

      <div className="relative mx-auto grid max-w-[1200px] gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3">
        {MATCHUPS.map((matchup) => {
          const isFlipped = flipped === matchup.id
          const angle = tilt[matchup.id] ?? { x: 0, y: 0 }
          return (
            <div
              key={matchup.id}
              data-testid={`vault-card-${matchup.id}`}
              onMouseMove={(event) => onMove(matchup.id, event)}
              onMouseLeave={() => setTilt((current) => ({ ...current, [matchup.id]: { x: 0, y: 0 } }))}
              onClick={() => setFlipped(isFlipped ? null : matchup.id)}
              className="foil-card relative h-[280px] cursor-pointer rounded-2xl border border-white/15 bg-[#16141c] text-left shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
              style={{ transform: `perspective(900px) rotateX(${angle.y}deg) rotateY(${angle.x}deg)` }}
            >
              {!isFlipped ? (
                <>
                  <img src={assetUrl(matchup.image)} alt="" className="h-40 w-full rounded-t-2xl object-cover" />
                  <div className="foil-sheen pointer-events-none absolute inset-0 rounded-2xl" />
                  <div className="p-4">
                    <p className="text-[11px] tracking-[0.18em] text-[#f5d76e] uppercase">{RARITY[matchup.id]}</p>
                    <p className="mt-1 text-xl font-semibold">{matchup.shortTitle}</p>
                    <p className="text-sm text-white/60">{matchup.sport}</p>
                  </div>
                </>
              ) : (
                <div className="flex h-full flex-col p-4">
                  <p className="text-[11px] tracking-[0.18em] text-[#f5d76e] uppercase">{RARITY[matchup.id]}</p>
                  <p className="mt-2 text-xl font-semibold">{matchup.title}</p>
                  <div className="mt-3 space-y-1 text-sm">
                    {matchup.stats.map((stat) => (
                      <div key={stat.label} className="flex justify-between">
                        <span>{stat.a}</span>
                        <span className="text-white/50">{stat.label}</span>
                        <span>{stat.b}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="mt-auto rounded-full bg-white px-3 py-2 text-center text-sm font-semibold text-black"
                    onClick={(event) => {
                      event.stopPropagation()
                      setSim(`${matchup.shortTitle} simulation launched.`)
                    }}
                  >
                    Launch Simulation
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

    </div>
  )
}
