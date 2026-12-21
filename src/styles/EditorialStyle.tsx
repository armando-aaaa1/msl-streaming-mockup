import { useState } from 'react'
import { MATCHUPS, assetUrl } from '../data'
import { TALE_OF_TAPE } from '../showcase'

export function EditorialStyle() {
  const [activeId, setActiveId] = useState(MATCHUPS[0].id)
  const [drawerOpen, setDrawerOpen] = useState(true)
  const active = MATCHUPS.find((item) => item.id === activeId) ?? MATCHUPS[0]
  const tape = TALE_OF_TAPE[active.id]

  return (
    <div data-testid="style-2" className={`min-h-screen bg-[#F6F3EC] pb-32 text-[#111111] ${drawerOpen ? 'md:pr-[420px]' : ''}`}>
      <header className="border-b-2 border-[#111111] px-4 py-4 md:px-10">
        <div className="mx-auto flex max-w-[1200px] items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase">Matrix Sports League</p>
            <p className="font-playfair text-4xl italic">MSL.</p>
          </div>
          <p className="max-w-xs text-right text-sm">Where Legends Are Reborn. Issue 01. Cross-era desk.</p>
        </div>
        <div className="mx-auto mt-3 h-[3px] max-w-[1200px] bg-[#B42318]" />
      </header>

      <section className="mx-auto grid max-w-[1200px] gap-8 px-4 py-8 md:grid-cols-[1.15fr_0.85fr] md:px-10">
        <div>
          <p className="text-[12px] tracking-[0.22em] text-[#B42318] uppercase">Cover story</p>
          <h1 className="font-playfair mt-2 text-5xl leading-[0.92] md:text-7xl">Jordan vs. LeBron</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">
            Two kings. One floor. Watch the debate play out live. The 1996 closer meets the 2016 engine on a reconstructed hardwood.
          </p>
          <blockquote className="font-playfair mt-6 border-l-4 border-[#B42318] pl-4 text-2xl italic">
            “The midrange is a language. The open floor is a second language.”
          </blockquote>
        </div>
        <div className="relative">
          <img src={assetUrl('images/hero-jordan-vs-lebron.jpg')} alt="Jordan vs. LeBron" className="h-full min-h-[320px] w-full object-cover" />
          <p className="absolute bottom-3 left-3 bg-[#F6F3EC] px-2 py-1 text-[11px] tracking-[0.16em] uppercase">Plate 01</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pb-10 md:px-10">
        <div className="mb-3 flex items-baseline justify-between border-b border-[#111111] pb-2">
          <h2 className="font-playfair text-3xl">The index</h2>
          <p className="text-sm">Nine matchups. Click a line for the dossier.</p>
        </div>
        <div className="divide-y divide-[#111111]/20">
          {MATCHUPS.map((matchup, index) => (
            <button
              key={matchup.id}
              type="button"
              data-testid={`editorial-row-${matchup.id}`}
              onClick={() => {
                setActiveId(matchup.id)
                setDrawerOpen(true)
              }}
              className={`grid w-full grid-cols-[48px_1fr_auto] items-center gap-3 py-3 text-left transition hover:bg-[#efe8da] ${
                activeId === matchup.id ? 'bg-[#efe8da]' : ''
              }`}
            >
              <span className="font-playfair text-2xl">{String(index + 1).padStart(2, '0')}</span>
              <span>
                <span className="block font-semibold">{matchup.title}</span>
                <span className="text-sm text-[#444]">{matchup.sport} · {matchup.venue}</span>
              </span>
              <span className="text-sm">{matchup.status === 'LIVE' ? matchup.clock : matchup.tipOff}</span>
            </button>
          ))}
        </div>
      </section>

      {drawerOpen ? (
      <aside
        data-testid="editorial-dossier"
        className="fixed right-0 bottom-24 left-0 z-40 max-h-[55vh] overflow-y-auto border-t-2 border-[#111111] bg-[#F6F3EC] p-5 shadow-2xl md:top-0 md:bottom-0 md:left-auto md:max-h-none md:w-[420px] md:border-t-0 md:border-l-2 md:p-6"
      >
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[11px] tracking-[0.2em] text-[#B42318] uppercase">Dossier</p>
          <button type="button" onClick={() => setDrawerOpen(false)} className="text-sm underline">
            Close
          </button>
        </div>
        <h3 className="font-playfair mt-2 text-4xl leading-none">{active.shortTitle}</h3>
        <img src={assetUrl(active.image)} alt={active.title} className="mt-4 aspect-video w-full object-cover" />
        <p className="mt-4 leading-relaxed">{active.hype}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="border border-[#111111] p-3">
            <p className="font-semibold">{active.sideA}</p>
            <p>{tape?.eraA}</p>
            <p>{tape?.accoladeA}</p>
          </div>
          <div className="border border-[#111111] p-3">
            <p className="font-semibold">{active.sideB}</p>
            <p>{tape?.eraB}</p>
            <p>{tape?.accoladeB}</p>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          {active.stats.map((stat) => (
            <div key={stat.label} className="grid grid-cols-[1fr_auto_1fr] text-sm">
              <span>{stat.a}</span>
              <span className="px-3 text-[#B42318]">{stat.label}</span>
              <span className="text-right">{stat.b}</span>
            </div>
          ))}
        </div>
      </aside>
      ) : null}
    </div>
  )
}
