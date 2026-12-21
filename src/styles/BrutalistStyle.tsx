import { useState } from 'react'
import { MATCHUPS, assetUrl } from '../data'

export function BrutalistStyle() {
  const [hype, setHype] = useState(62)
  const [liveId, setLiveId] = useState<string | null>(null)
  const live = MATCHUPS.find((item) => item.id === liveId)
  const marquee = 'JORDAN VS LEBRON  ·  ALI VS TYSON  ·  PELE VS MESSI  ·  SENNA VS VERSTAPPEN  ·  '

  return (
    <div data-testid="style-4" className="min-h-screen bg-[#111111] pb-32 text-white">
      <div className="overflow-hidden border-y-2 border-[#D4FF00] bg-[#D4FF00] py-2 text-[#111111]">
        <div className="kinetic-track font-anton text-3xl tracking-wide">
          <span>{marquee.repeat(6)}</span>
          <span>{marquee.repeat(6)}</span>
        </div>
      </div>

      <header className="grid border-b-2 border-white md:grid-cols-[1.2fr_0.8fr]">
        <div className="border-b-2 border-white p-5 md:border-r-2 md:border-b-0 md:p-8">
          <p className="font-anton text-xl text-[#D4FF00]">MSL. WHERE LEGENDS ARE REBORN</p>
          <h1 className="font-anton mt-2 text-6xl leading-[0.85] md:text-8xl">JORDAN VS. LEBRON</h1>
          <p className="mt-4 max-w-xl text-lg">Watch the debate play out live. No polish. All noise.</p>
          <button
            type="button"
            data-testid="brutalist-watch"
            onClick={() => setLiveId('jordan-lebron')}
            className="mt-5 border-2 border-[#D4FF00] bg-[#D4FF00] px-5 py-3 font-anton text-2xl text-[#111111]"
          >
            WATCH LIVE
          </button>
        </div>
        <div className="relative min-h-[280px] overflow-hidden">
          <img src={assetUrl('images/hero-jordan-vs-lebron.jpg')} alt="" className="h-full w-full object-cover" />
          <span className="absolute top-5 right-5 -rotate-6 border-2 border-[#D4FF00] bg-[#111111] px-3 py-1 font-anton text-2xl text-[#D4FF00]">
            LIVE
          </span>
        </div>
      </header>

      <section className="border-b-2 border-white p-5 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-anton text-4xl">CROWD NOISE</p>
            <p className="text-sm text-white/70">Boost the building. The meter answers.</p>
          </div>
          <p className="font-anton text-6xl text-[#D4FF00]" data-testid="hype-meter">{hype}</p>
        </div>
        <div className="mt-4 h-6 border-2 border-white">
          <div className="h-full bg-[#D4FF00]" style={{ width: `${hype}%` }} />
        </div>
        <button
          type="button"
          data-testid="hype-boost"
          onClick={() => setHype((value) => Math.min(100, value + 7))}
          className="mt-4 border-2 border-white px-4 py-2 font-anton text-2xl hover:bg-white hover:text-black"
        >
          BOOST HYPE
        </button>
      </section>

      <section className="grid gap-0 md:grid-cols-3">
        {MATCHUPS.map((matchup, index) => (
          <button
            key={matchup.id}
            type="button"
            data-testid={`brutalist-card-${matchup.id}`}
            onClick={() => setLiveId(matchup.id)}
            className={`relative min-h-[220px] border-2 border-white text-left ${index === 0 ? 'md:col-span-2 md:min-h-[320px]' : ''}`}
          >
            <img src={assetUrl(matchup.image)} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-black/35" />
            <span className="absolute top-3 left-3 -rotate-3 bg-[#D4FF00] px-2 py-1 font-anton text-xl text-black">
              {matchup.sport}
            </span>
            <div className="absolute right-3 bottom-3 left-3">
              <p className="font-anton text-3xl leading-none md:text-4xl">{matchup.shortTitle}</p>
            </div>
          </button>
        ))}
      </section>

      {live ? (
        <div className="fixed inset-0 z-[70] bg-[#D4FF00] p-4 text-[#111111]" data-testid="brutalist-overlay">
          <div className="mx-auto flex h-full max-w-5xl flex-col border-4 border-[#111111] bg-[#111111] text-white">
            <div className="flex items-center justify-between border-b-4 border-[#D4FF00] px-4 py-3">
              <p className="font-anton text-3xl">{live.shortTitle}</p>
              <button type="button" onClick={() => setLiveId(null)} className="border-2 border-white px-3 py-1 font-anton text-xl">
                CLOSE
              </button>
            </div>
            <img src={assetUrl(live.image)} alt="" className="min-h-0 flex-1 object-cover" />
            <div className="border-t-4 border-[#D4FF00] px-4 py-3 font-anton text-2xl">
              {live.scoreA} - {live.scoreB} · {live.clock} · HYPE {hype}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
