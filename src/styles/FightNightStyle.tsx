import { useEffect, useMemo, useState } from 'react'
import { MATCHUPS, assetUrl } from '../data'
import { TALE_OF_TAPE } from '../showcase'

const CARD = [
  { slot: 'Main Event', id: 'jordan-lebron' },
  { slot: 'Co-Main', id: 'ali-tyson' },
  { slot: 'Featured Bout', id: 'khabib-gsp' },
  { slot: 'Featured Bout', id: 'pele-messi' },
  { slot: 'Undercard', id: 'bulls-warriors' },
  { slot: 'Undercard', id: 'patriots-chiefs' },
  { slot: 'Undercard', id: 'senna-verstappen' },
  { slot: 'Undercard', id: 'gretzky-mcdavid' },
  { slot: 'Undercard', id: 'ruth-ohtani' },
]

export function FightNightStyle() {
  const [seconds, setSeconds] = useState(2 * 3600 + 14 * 60 + 8)
  const [slip, setSlip] = useState<Record<string, 'a' | 'b'>>({})
  const [mainId, setMainId] = useState(MATCHUPS[0].id)
  const main = MATCHUPS.find((item) => item.id === mainId) ?? MATCHUPS[0]
  const tape = TALE_OF_TAPE[main.id]

  useEffect(() => {
    const id = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(id)
  }, [])

  const clock = useMemo(() => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }, [seconds])

  const picks = Object.keys(slip).length

  return (
    <div data-testid="style-3" className="min-h-screen bg-[#080706] pb-32 text-[#f6efe0]">
      <div className="border-b border-[#D4AF37]/40 px-4 py-4 text-center">
        <p className="font-bebas text-2xl tracking-[0.3em] text-[#D4AF37]">MSL Fight Night</p>
        <p className="font-bebas text-6xl leading-none md:text-8xl">{main.shortTitle}</p>
        <p className="mt-2 text-sm text-[#D4AF37]">Where Legends Are Reborn · Main card live in {clock}</p>
      </div>

      <section className="mx-auto grid max-w-[1200px] gap-4 px-4 py-6 md:grid-cols-[1fr_320px_1fr]">
        <div className="relative overflow-hidden border border-[#D4AF37]/40">
          <img src={assetUrl(main.image)} alt="" className="h-72 w-full object-cover object-left md:h-[420px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4">
            <p className="font-bebas text-5xl">{main.sideAShort}</p>
            <p className="text-sm text-[#D4AF37]">{tape.eraA} · {tape.accoladeA}</p>
            <p className="text-sm">{tape.measureA}</p>
          </div>
        </div>
        <div className="flex flex-col justify-center border border-[#C8102E] bg-[#120808] p-4 text-center">
          <p className="font-bebas text-3xl text-[#C8102E]">Tale of the Tape</p>
          <div className="mt-4">
            <p className="text-xs tracking-[0.2em] uppercase">Win probability</p>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full bg-[#D4AF37]" style={{ width: `${main.pollA}%` }} />
            </div>
            <div className="mt-2 flex justify-between font-bebas text-3xl">
              <span>{main.pollA}%</span>
              <span>{main.pollB}%</span>
            </div>
          </div>
          <div className="mt-4 space-y-2 text-left text-sm">
            <div className="flex justify-between gap-2 border-t border-white/10 pt-2">
              <span>{tape.eraA}</span>
              <span className="text-[#D4AF37]">Era</span>
              <span>{tape.eraB}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span>{tape.accoladeA}</span>
              <span className="text-[#D4AF37]">Honor</span>
              <span className="text-right">{tape.accoladeB}</span>
            </div>
            <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-2">
              <span className="text-xs whitespace-nowrap">{tape.measureA}</span>
              <span className="text-[#D4AF37]">Measure</span>
              <span className="text-right text-xs whitespace-nowrap">{tape.measureB}</span>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/70">{main.venue}</p>
        </div>
        <div className="relative overflow-hidden border border-[#D4AF37]/40">
          <img src={assetUrl(main.image)} alt="" className="h-72 w-full object-cover object-right md:h-[420px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          <div className="absolute right-4 bottom-4 text-right">
            <p className="font-bebas text-5xl">{main.sideBShort}</p>
            <p className="text-sm text-[#D4AF37]">{tape.eraB} · {tape.accoladeB}</p>
            <p className="text-sm">{tape.measureB}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-6 px-4 pb-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 className="font-bebas text-4xl text-[#D4AF37]">Official bout sheet</h2>
          <div className="mt-3 space-y-2">
            {CARD.map((bout) => {
              const matchup = MATCHUPS.find((item) => item.id === bout.id)!
              return (
                <button
                  key={bout.id}
                  type="button"
                  data-testid={`bout-${bout.id}`}
                  onClick={() => setMainId(bout.id)}
                  className={`grid w-full grid-cols-[120px_1fr_auto] items-center gap-3 border px-3 py-3 text-left ${
                    mainId === bout.id ? 'border-[#D4AF37] bg-[#D4AF37]/10' : 'border-white/10 bg-white/5'
                  }`}
                >
                  <span className="font-bebas text-xl text-[#C8102E]">{bout.slot}</span>
                  <span className="font-bebas text-2xl">{matchup.shortTitle}</span>
                  <span className="text-xs text-[#D4AF37]">{matchup.sport}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="border border-[#D4AF37] bg-[#120f08] p-4" data-testid="fight-slip">
          <h2 className="font-bebas text-4xl">Call Your Shot</h2>
          <p className="text-sm text-white/70">Lock a side on every bout. {picks}/9 picked.</p>
          <div className="mt-4 space-y-3">
            {CARD.map((bout) => {
              const matchup = MATCHUPS.find((item) => item.id === bout.id)!
              return (
                <div key={bout.id}>
                  <p className="font-bebas text-xl">{matchup.shortTitle}</p>
                  <div className="mt-1 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      data-testid={`slip-${bout.id}-a`}
                      onClick={() => setSlip((current) => ({ ...current, [bout.id]: 'a' }))}
                      className={`border px-2 py-2 text-sm ${slip[bout.id] === 'a' ? 'border-[#D4AF37] bg-[#D4AF37] text-black' : 'border-white/20'}`}
                    >
                      {matchup.sideAShort}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlip((current) => ({ ...current, [bout.id]: 'b' }))}
                      className={`border px-2 py-2 text-sm ${slip[bout.id] === 'b' ? 'border-[#C8102E] bg-[#C8102E] text-white' : 'border-white/20'}`}
                    >
                      {matchup.sideBShort}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
