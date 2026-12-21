import { useMemo, useState } from 'react'
import { MATCHUPS, assetUrl } from '../data'

const ROOMS = MATCHUPS.map((matchup, index) => ({
  id: matchup.id,
  name: `${matchup.shortTitle} Room`,
  count: ['18.4K', '14.2K', '22.1K', '7.2K', '6.8K', '5.4K', '11.6K', '9.8K', '8.1K'][index],
}))

const SEED = [
  { user: 'Maya', flair: 'CHI', text: 'Jordan footwork is unfair.' },
  { user: 'Leo', flair: 'CLE', text: 'LeBron just bent the defense.' },
  { user: 'Rin', flair: 'MSL', text: 'Clip that contest.' },
]

export function WatchPartyStyle() {
  const [roomId, setRoomId] = useState(ROOMS[0].id)
  const [messages, setMessages] = useState(SEED)
  const [draft, setDraft] = useState('')
  const [bursts, setBursts] = useState<{ id: number; emoji: string; x: number }[]>([])
  const [hype, setHype] = useState(34)
  const [toast, setToast] = useState('')
  const [poll, setPoll] = useState({ a: 54, b: 46, voted: '' })
  const room = MATCHUPS.find((item) => item.id === roomId) ?? MATCHUPS[0]

  const send = () => {
    const text = draft.trim()
    if (!text) return
    setMessages((current) => [...current, { user: 'You', flair: 'YOU', text }])
    setDraft('')
    setHype((value) => Math.min(100, value + 8))
  }

  const react = (emoji: string) => {
    const id = Date.now()
    setBursts((current) => [...current, { id, emoji, x: 20 + Math.random() * 60 }])
    setHype((value) => Math.min(100, value + 4))
    window.setTimeout(() => setBursts((current) => current.filter((item) => item.id !== id)), 1400)
  }

  const rooms = useMemo(() => ROOMS, [])

  return (
    <div data-testid="style-8" className="font-grotesk min-h-screen bg-[#0e0f14] pb-28 text-white lg:flex lg:h-screen lg:flex-col lg:overflow-hidden lg:pb-20">
      <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <p className="text-lg font-semibold">MSL Watch Party</p>
        <p className="text-sm text-white/60">Where Legends Are Reborn</p>
      </header>

      <div className="grid min-h-[calc(100vh-56px)] lg:min-h-0 lg:flex-1 lg:grid-cols-[240px_1fr_280px]">
        <aside className="order-2 max-h-[70vh] overflow-y-auto border-r border-white/10 p-3 lg:order-1 lg:max-h-none">
          <p className="text-xs tracking-[0.16em] text-white/50 uppercase">Live rooms</p>
          <div className="mt-3 space-y-2">
            {rooms.map((item) => (
              <button
                key={item.id}
                type="button"
                data-testid={`party-room-${item.id}`}
                onClick={() => setRoomId(item.id)}
                className={`w-full rounded-xl px-3 py-2 text-left ${roomId === item.id ? 'bg-[#5865F2]' : 'bg-white/5'}`}
              >
                <span className="block text-sm font-semibold">{item.name}</span>
                <span className="text-xs text-white/70">{item.count} watching</span>
              </button>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-white/5 p-3">
            <p className="text-xs text-white/50">Squad</p>
            <p className="mt-1 text-sm">Armando, Maya, Leo, Rin</p>
          </div>
        </aside>

        <main className="relative order-1 p-3 lg:order-2">
          <div className="relative overflow-hidden rounded-2xl">
            <img src={assetUrl(room.image)} alt="" className="aspect-video w-full object-cover" />
            {bursts.map((burst) => (
              <span
                key={burst.id}
                className="emoji-burst pointer-events-none absolute bottom-8 text-3xl"
                style={{ left: `${burst.x}%` }}
              >
                {burst.emoji}
              </span>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {['🔥', '🐐', '😱', '👏'].map((emoji) => (
              <button
                key={emoji}
                type="button"
                data-testid={`emoji-${emoji}`}
                onClick={() => react(emoji)}
                className="rounded-full bg-white/10 px-3 py-1 text-lg"
              >
                {emoji}
              </button>
            ))}
            <button
              type="button"
              data-testid="clip-moment"
              onClick={() => {
                setToast('Clip saved. 12s highlight ready.')
                window.setTimeout(() => setToast(''), 2200)
              }}
              className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-black"
            >
              Clip Moment
            </button>
          </div>
          <div className="mt-3 rounded-xl bg-white/5 p-3">
            <p className="text-sm font-semibold">Who wins?</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPoll({ a: 57, b: 43, voted: 'a' })}
                className="rounded-lg bg-white/10 px-3 py-2 text-sm"
              >
                {room.sideAShort} {poll.a}%
              </button>
              <button
                type="button"
                onClick={() => setPoll({ a: 51, b: 49, voted: 'b' })}
                className="rounded-lg bg-white/10 px-3 py-2 text-sm"
              >
                {room.sideBShort} {poll.b}%
              </button>
            </div>
          </div>
          {toast ? (
            <div data-testid="clip-toast" className="absolute top-6 right-6 rounded-lg bg-[#5865F2] px-3 py-2 text-sm">
              {toast}
            </div>
          ) : null}
        </main>

        <aside className="order-3 flex min-h-[420px] flex-col border-l border-white/10 lg:order-3">
          <div className="border-b border-white/10 p-3">
            <p className="text-sm font-semibold">Hype train</p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full bg-[#f97316]" style={{ width: `${hype}%` }} data-testid="hype-train" />
            </div>
          </div>
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3" data-testid="party-chat">
            {messages.map((message, index) => (
              <div key={`${message.user}-${index}`}>
                <p className="text-xs text-white/50">
                  {message.user} · {message.flair}
                </p>
                <p className="text-sm">{message.text}</p>
              </div>
            ))}
          </div>
          <form
            className="flex gap-2 border-t border-white/10 p-3"
            onSubmit={(event) => {
              event.preventDefault()
              send()
            }}
          >
            <input
              data-testid="party-chat-input"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Send a message"
              className="min-w-0 flex-1 rounded-lg bg-white/10 px-3 py-2 text-sm outline-none"
            />
            <button type="submit" className="rounded-lg bg-[#5865F2] px-3 py-2 text-sm">
              Send
            </button>
          </form>
        </aside>
      </div>
    </div>
  )
}
