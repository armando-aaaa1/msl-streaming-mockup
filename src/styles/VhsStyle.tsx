import { useEffect, useState } from 'react'
import { MATCHUPS, assetUrl } from '../data'

export function VhsStyle() {
  const [channel, setChannel] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [cam, setCam] = useState(1)
  const [frames, setFrames] = useState(0)
  const matchup = MATCHUPS[channel]

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setFrames((value) => value + 1), 100)
    return () => window.clearInterval(id)
  }, [playing])

  const tc = () => {
    const total = frames
    const ff = total % 30
    const ss = Math.floor(total / 30) % 60
    const mm = Math.floor(total / 1800) % 60
    const hh = Math.floor(total / 108000)
    return [hh, mm, ss, ff].map((n) => n.toString().padStart(2, '0')).join(':')
  }

  return (
    <div data-testid="style-6" className="font-vhs min-h-screen bg-[#0a1020] pb-32 text-[#f4f0c8]">
      <div className="relative mx-auto max-w-[1200px] px-3 py-4">
        <div className="mb-3 flex items-center justify-between text-2xl text-[#ffe14a]">
          <span>MSL CLASSIC</span>
          <span>Where Legends Are Reborn</span>
        </div>

        <div className="grid gap-3 lg:grid-cols-[240px_1fr]">
          <aside className="border-4 border-[#1d4ed8] bg-[#071433] p-3">
            <p className="text-3xl text-[#ffe14a]">CHANNEL GUIDE</p>
            <div className="mt-2 space-y-1">
              {MATCHUPS.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`vhs-ch-${index + 1}`}
                  onClick={() => setChannel(index)}
                  className={`block w-full px-2 py-1 text-left text-xl leading-tight ${
                    channel === index ? 'bg-[#ffe14a] text-[#071433]' : 'hover:bg-white/10'
                  }`}
                >
                  CH {String(index + 1).padStart(2, '0')} {item.sport.toUpperCase()} · {item.shortTitle.toUpperCase()}
                </button>
              ))}
            </div>
          </aside>

          <div className="relative overflow-hidden border-4 border-[#c81e1e] bg-black">
            <img
              src={assetUrl(matchup.image)}
              alt=""
              className={`aspect-video w-full object-cover ${cam === 2 ? 'scale-110 object-left' : ''} ${cam === 3 ? 'scale-125' : ''} ${cam === 4 ? 'grayscale' : ''}`}
            />
            <div className="crt-scanlines pointer-events-none absolute inset-0" />
            <div className="absolute top-3 left-3 bg-black/70 px-2 text-2xl text-[#ff3b3b]">
              {playing ? 'REC' : 'PAUSE'} {tc()}
            </div>
            <div className="absolute right-3 bottom-16 left-3">
              <div className="inline-block bg-[#1d4ed8] px-3 py-1 text-3xl text-white">
                {matchup.sideAShort} {matchup.scoreA}
              </div>
              <div className="mt-1 inline-block bg-[#c81e1e] px-3 py-1 text-3xl text-white">
                {matchup.sideBShort} {matchup.scoreB}
              </div>
              <div className="mt-1 bg-[#ffe14a] px-3 py-1 text-2xl text-black">
                {matchup.shortTitle} · {matchup.clock} · CAM {cam}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {[
            ['REW', () => setFrames((value) => Math.max(0, value - 90))],
            ['PLAY', () => setPlaying(true)],
            ['PAUSE', () => setPlaying(false)],
            ['FF', () => setFrames((value) => value + 90)],
          ].map(([label, action]) => (
            <button
              key={label as string}
              type="button"
              data-testid={`vhs-${String(label).toLowerCase()}`}
              onClick={action as () => void}
              className="border-2 border-[#ffe14a] bg-[#111] px-4 py-2 text-2xl text-[#ffe14a]"
            >
              {label as string}
            </button>
          ))}
          {[1, 2, 3, 4].map((item) => (
            <button
              key={item}
              type="button"
              data-testid={`vhs-cam-${item}`}
              onClick={() => setCam(item)}
              className={`border-2 px-4 py-2 text-2xl ${cam === item ? 'border-white bg-white text-black' : 'border-[#1d4ed8] text-[#9ec1ff]'}`}
            >
              CAM {item}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {matchup.stats.map((stat) => (
            <div key={stat.label} className="border-4 border-[#ffe14a] bg-[#13203f] p-3">
              <p className="text-2xl text-[#ffe14a]">{stat.label}</p>
              <div className="mt-1 flex justify-between text-3xl">
                <span>{stat.a}</span>
                <span>{stat.b}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
