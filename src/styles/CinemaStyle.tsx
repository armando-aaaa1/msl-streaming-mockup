import { useState } from 'react'
import { MATCHUPS, assetUrl } from '../data'

export function CinemaStyle() {
  const [activeId, setActiveId] = useState(MATCHUPS[0].id)
  const [cinema, setCinema] = useState(false)
  const [camera, setCamera] = useState('Wide')
  const active = MATCHUPS.find((item) => item.id === activeId) ?? MATCHUPS[0]

  return (
    <div data-testid="style-5" className="font-jakarta relative min-h-screen overflow-hidden bg-black pb-8 text-white">
      <img
        src={assetUrl(active.image)}
        alt=""
        className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-50"
      />
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative mx-auto flex min-h-screen max-w-[1200px] flex-col px-4 pt-8 md:px-8">
        <div className="flex items-center justify-between">
          <p className="text-sm tracking-[0.28em] text-white uppercase">MSL Cinema</p>
          <p className="text-sm text-white">Where Legends Are Reborn</p>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <p className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs backdrop-blur-2xl">
            {active.sport} · {active.status}
          </p>
          <h1 className="mt-5 text-5xl font-light tracking-tight md:text-7xl">{active.shortTitle}</h1>
          <p className="mt-4 max-w-xl text-base text-white/75">{active.hype}</p>
          <button
            type="button"
            data-testid="cinema-play"
            onClick={() => setCinema(true)}
            className="mt-8 rounded-full border border-white/30 bg-white/15 px-6 py-3 text-sm backdrop-blur-2xl"
          >
            Enter Cinema Mode
          </button>
        </div>

        <div className="mb-24 rounded-[28px] border border-white/15 bg-white/10 p-3 backdrop-blur-2xl">
          <div className="grid grid-cols-3 gap-2 md:grid-cols-9">
            {MATCHUPS.map((matchup) => (
              <button
                key={matchup.id}
                type="button"
                data-testid={`cinema-dock-${matchup.id}`}
                onClick={() => setActiveId(matchup.id)}
                className={`overflow-hidden rounded-2xl border text-left ${
                  matchup.id === active.id ? 'border-white' : 'border-white/10'
                }`}
              >
                <img src={assetUrl(matchup.image)} alt="" className="h-14 w-full object-cover md:h-16" />
                <p className="px-1.5 py-1.5 text-[10px] leading-tight md:text-[11px]">{matchup.sideAShort} vs. {matchup.sideBShort}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {cinema ? (
        <div className="fixed inset-0 z-[70] bg-black" data-testid="cinema-mode">
          <img src={assetUrl(active.image)} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
            <p className="rounded-full border border-white/20 bg-black/30 px-3 py-1 text-sm backdrop-blur-2xl">
              {active.shortTitle}
            </p>
            <button
              type="button"
              onClick={() => setCinema(false)}
              className="rounded-full border border-white/20 bg-black/30 px-3 py-1 text-sm backdrop-blur-2xl"
            >
              Close
            </button>
          </div>
          <div className="absolute inset-x-0 bottom-24 flex justify-center gap-2 px-4">
            {['Wide', 'Player', 'Tactical'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCamera(item)}
                className={`rounded-full border px-4 py-2 text-sm backdrop-blur-2xl ${
                  camera === item ? 'border-white bg-white text-black' : 'border-white/25 bg-black/30'
                }`}
              >
                {item}
              </button>
            ))}
            <span className="rounded-full border border-white/25 bg-black/30 px-4 py-2 text-sm backdrop-blur-2xl">
              Spatial audio on
            </span>
          </div>
        </div>
      ) : null}
    </div>
  )
}
