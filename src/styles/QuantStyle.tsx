import { useMemo, useState } from 'react'
import { MATCHUPS, assetUrl } from '../data'

export function QuantStyle() {
  const [activeId, setActiveId] = useState(MATCHUPS[0].id)
  const [pace, setPace] = useState(50)
  const [era, setEra] = useState(50)
  const [fatigue, setFatigue] = useState(30)
  const active = MATCHUPS.find((item) => item.id === activeId) ?? MATCHUPS[0]

  const winA = useMemo(() => {
    const base = active.pollA
    const shift = (pace - 50) * 0.12 + (era - 50) * 0.1 - (fatigue - 30) * 0.08
    return Math.max(18, Math.min(82, Math.round(base + shift)))
  }, [active.pollA, era, fatigue, pace])

  const points = useMemo(() => {
    return Array.from({ length: 12 }, (_, index) => {
      const wobble = Math.sin(index * 0.8 + pace / 20) * 6
      const value = winA + wobble - index * ((fatigue - 30) / 40)
      return Math.max(12, Math.min(88, value))
    })
  }, [fatigue, pace, winA])

  const coords = points.map((value, index) => ({
    x: 36 + index * 28,
    y: 168 - value * 1.5,
  }))
  const path = coords.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ')
  const area = `${path} L ${coords[coords.length - 1].x} 168 L ${coords[0].x} 168 Z`

  return (
    <div data-testid="style-7" className="font-mono min-h-screen bg-[#0A0E14] pb-32 text-[#d7e2ea]">
      <header className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs">
        <span className="text-[#10B981]">MSL QUANT DESK</span>
        <span>Where Legends Are Reborn</span>
        <span className="text-[#F59E0B]">LIVE FEED</span>
      </header>

      <div className="grid min-h-[calc(100vh-48px)] lg:grid-cols-[240px_1fr_280px]">
        <aside className="border-r border-white/10 p-3">
          <p className="mb-2 text-[11px] text-[#F59E0B]">MATCHUP TICKER</p>
          <div className="space-y-2">
            {MATCHUPS.map((matchup) => (
              <button
                key={matchup.id}
                type="button"
                data-testid={`quant-row-${matchup.id}`}
                onClick={() => setActiveId(matchup.id)}
                className={`block w-full border px-2 py-2 text-left text-[11px] ${
                  matchup.id === active.id ? 'border-[#10B981] bg-[#10B981]/10' : 'border-white/10'
                }`}
              >
                <span className="block text-white">{matchup.shortTitle}</span>
                <span className="text-[#10B981]">{matchup.pollA}%</span>
                <span className="text-[#F59E0B]"> / {matchup.pollB}%</span>
              </button>
            ))}
          </div>
        </aside>

        <main className="p-4">
          <div className="relative overflow-hidden border border-white/10">
            <img src={assetUrl(active.image)} alt="" className="aspect-video w-full object-cover opacity-80" />
            <div className="absolute top-3 left-3 bg-black/70 px-2 py-1 text-xs text-[#10B981]">
              {active.shortTitle} · WP {winA}%
            </div>
          </div>
          <div className="mt-4 border border-white/10 p-3">
            <p className="text-[11px] text-[#F59E0B]">WIN PROBABILITY TIMELINE</p>
            <svg viewBox="0 0 360 190" preserveAspectRatio="none" className="mt-2 h-48 w-full" data-testid="quant-chart">
              {[20, 40, 60, 80].map((tick) => {
                const y = 168 - tick * 1.5
                return (
                  <g key={tick}>
                    <line x1="36" y1={y} x2="344" y2={y} stroke="#1e293b" />
                    <text x="8" y={y + 4} fill="#94a3b8" fontSize="10">{tick}</text>
                  </g>
                )
              })}
              <path d={area} fill="#10B981" opacity="0.16" />
              <path d={path} fill="none" stroke="#10B981" strokeWidth="2.5" />
              <line x1="36" y1="93" x2="344" y2="93" stroke="#F59E0B" strokeDasharray="4 4" opacity="0.7" />
              <text x="300" y="18" fill="#F59E0B" fontSize="11">WP {winA}%</text>
            </svg>
          </div>
        </main>

        <aside className="border-l border-white/10 p-3">
          <p className="text-[11px] text-[#F59E0B]">TELEMETRY LOG</p>
          <div className="mt-2 space-y-2 text-[11px]">
            {active.stats.map((stat) => (
              <div key={stat.label} className="border border-white/10 px-2 py-1">
                <span className="text-[#10B981]">{stat.a}</span> {stat.label} <span className="text-[#F59E0B]">{stat.b}</span>
              </div>
            ))}
            <p>PACE {pace} · ERA {era} · FATIGUE {fatigue}</p>
          </div>

          <div className="mt-4 space-y-3" data-testid="quant-sliders">
            <label className="block text-[11px]">
              Pace
              <input data-testid="slider-pace" type="range" min="0" max="100" value={pace} onChange={(e) => setPace(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block text-[11px]">
              Era Rules
              <input data-testid="slider-era" type="range" min="0" max="100" value={era} onChange={(e) => setEra(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block text-[11px]">
              Fatigue
              <input data-testid="slider-fatigue" type="range" min="0" max="100" value={fatigue} onChange={(e) => setFatigue(Number(e.target.value))} className="w-full" />
            </label>
          </div>
        </aside>
      </div>
    </div>
  )
}
