import { Send, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { CHAT_PULSE, CHAT_SEEDS, assetUrl } from '../data'
import { pollPercents } from '../lib'
import type { CameraAngle, ChatMessage, Matchup, PollState } from '../types'

const ANGLES: CameraAngle[] = ['Broadcast', 'Courtside / Trackside', 'Player Cam', 'Tactical 3D']

const ANGLE_CLASS: Record<CameraAngle, string> = {
  Broadcast: 'angle-broadcast',
  'Courtside / Trackside': 'angle-courtside',
  'Player Cam': 'angle-player',
  'Tactical 3D': 'angle-tactical',
}

interface BroadcastModalProps {
  matchup: Matchup
  poll: PollState
  onVote: (side: 'a' | 'b') => void
  onClose: () => void
}

type Tab = 'box' | 'chat' | 'poll'

export function BroadcastModal({ matchup, poll, onVote, onClose }: BroadcastModalProps) {
  const [angle, setAngle] = useState<CameraAngle>('Broadcast')
  const [tab, setTab] = useState<Tab>('box')
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>(
    () => CHAT_SEEDS[matchup.id] ?? CHAT_SEEDS['jordan-lebron'],
  )
  const chatEnd = useRef<HTMLDivElement>(null)
  const pulseIndex = useRef(0)
  const clockRef = useRef(matchup.clock)

  useEffect(() => {
    clockRef.current = matchup.clock
  }, [matchup.clock])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  useEffect(() => {
    chatEnd.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, tab])

  useEffect(() => {
    const id = window.setInterval(() => {
      const lines = CHAT_PULSE[matchup.sport]
      const text = lines[pulseIndex.current % lines.length]
      pulseIndex.current += 1
      setMessages((current) => [
        ...current,
        {
          id: `pulse-${Date.now()}`,
          user: 'Booth',
          text,
          time: clockRef.current,
        },
      ])
    }, 9000)
    return () => window.clearInterval(id)
  }, [matchup.id, matchup.sport])

  const pct = pollPercents(poll.votesA, poll.votesB, poll.a, poll.b)

  const send = () => {
    const text = draft.trim()
    if (!text) return
    setMessages((current) => [
      ...current,
      {
        id: `self-${Date.now()}`,
        user: 'You',
        text,
        time: matchup.clock,
        self: true,
      },
    ])
    setDraft('')
    setTab('chat')
  }

  const angleLabel = useMemo(() => angle, [angle])

  return (
    <div
      className="fixed inset-0 z-[80] flex items-stretch justify-center bg-black/75 p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${matchup.title} live broadcast`}
      data-testid="broadcast-modal"
    >
      <div className="flex h-full w-full max-w-[1280px] flex-col overflow-hidden bg-[#061325] md:rounded-2xl md:border md:border-white/10">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] text-[#ff6b6b] uppercase">
              Simulated live broadcast
            </p>
            <h2 className="display text-[24px] text-white md:text-[28px]">{matchup.title}</h2>
          </div>
          <button
            type="button"
            data-testid="broadcast-close"
            onClick={onClose}
            className="rounded-md border border-white/15 p-2 text-white hover:bg-white/10"
            aria-label="Close broadcast"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid min-h-0 flex-1 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="flex min-h-0 flex-col">
            <div className={`relative aspect-video w-full overflow-hidden bg-black lg:aspect-auto lg:min-h-[280px] lg:flex-1 ${ANGLE_CLASS[angle]}`}>
              <img
                src={assetUrl(matchup.image)}
                alt={matchup.title}
                className="h-full w-full object-cover object-[center_22%] transition duration-500"
              />
              {angle === 'Tactical 3D' ? <div className="tactical-grid absolute inset-0" /> : null}
              <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent p-3">
                <div
                  data-testid="scorebug"
                  className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-md border border-white/15 bg-[#061325]/88 px-3 py-2 backdrop-blur-sm"
                >
                  <span className="rounded bg-[#ff2a2a] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                    {matchup.status === 'LIVE' ? 'Live' : 'Soon'}
                  </span>
                  <span className="text-[12px] font-semibold text-white">{matchup.sideAShort}</span>
                  <span className="display text-xl text-white">{matchup.scoreA}</span>
                  <span className="text-white/40">-</span>
                  <span className="display text-xl text-white">{matchup.scoreB}</span>
                  <span className="text-[12px] font-semibold text-white">{matchup.sideBShort}</span>
                  <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-[#d7e4f5]">
                    {matchup.clock}
                  </span>
                </div>
              </div>
              <div className="absolute bottom-3 left-3 rounded bg-black/55 px-2 py-1 text-[11px] font-semibold text-white">
                {angleLabel} · {matchup.viewers}
              </div>
            </div>

            <div className="row-scroll flex max-w-full gap-2 overflow-x-auto border-t border-white/10 px-3 py-3">
              {ANGLES.map((item) => (
                <button
                  key={item}
                  type="button"
                  data-testid={`camera-${item}`}
                  onClick={() => setAngle(item)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-[12px] font-semibold ${
                    angle === item
                      ? 'bg-white text-[#061325]'
                      : 'border border-white/15 text-white/85 hover:border-white/35'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-h-[280px] flex-col border-t border-white/10 lg:border-t-0 lg:border-l">
            <div className="flex border-b border-white/10">
              {(
                [
                  ['box', 'Box Score'],
                  ['chat', 'Fan Debate'],
                  ['poll', 'Who wins?'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  data-testid={`tab-${id}`}
                  onClick={() => setTab(id)}
                  className={`flex-1 px-3 py-3 text-[12px] font-bold tracking-wide uppercase ${
                    tab === id ? 'border-b-2 border-white text-white' : 'text-[#93a8c2]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-4">
              {tab === 'box' ? (
                <div data-testid="box-score">
                  <p className="mb-3 text-[12px] text-[#93a8c2]">{matchup.venue}</p>
                  <div className="mb-3 grid grid-cols-[1fr_auto_1fr] text-[12px] font-semibold text-white">
                    <span>{matchup.sideAShort}</span>
                    <span className="px-3 text-[#93a8c2]">Stat</span>
                    <span className="text-right">{matchup.sideBShort}</span>
                  </div>
                  <div className="space-y-2">
                    {matchup.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="grid grid-cols-[1fr_auto_1fr] items-center rounded-md bg-white/5 px-3 py-2 text-sm"
                      >
                        <span className="font-semibold text-white">{stat.a}</span>
                        <span className="px-3 text-[12px] text-[#93a8c2]">{stat.label}</span>
                        <span className="text-right font-semibold text-white">{stat.b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {tab === 'chat' ? (
                <div className="flex h-full min-h-[220px] flex-col" data-testid="fan-chat">
                  <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
                    {messages.map((message) => (
                      <div key={message.id} className={message.self ? 'text-right' : ''}>
                        <p className="text-[11px] text-[#93a8c2]">
                          {message.user} · {message.time}
                        </p>
                        <p
                          className={`mt-1 inline-block rounded-lg px-3 py-2 text-sm ${
                            message.self ? 'bg-white text-[#061325]' : 'bg-white/8 text-white'
                          }`}
                        >
                          {message.text}
                        </p>
                      </div>
                    ))}
                    <div ref={chatEnd} />
                  </div>
                </div>
              ) : null}

              {tab === 'poll' ? (
                <div data-testid="live-poll">
                  <p className="display text-[28px] text-white">Who wins?</p>
                  <p className="mt-1 text-sm text-[#93a8c2]">
                    Cast a pick. Percentages move as the room votes.
                  </p>
                  <div className="mt-4 space-y-3">
                    <button
                      type="button"
                      data-testid="poll-a"
                      onClick={() => onVote('a')}
                      className={`w-full rounded-lg border px-4 py-3 text-left ${
                        poll.voted === 'a' ? 'border-white bg-white/10' : 'border-white/15'
                      }`}
                    >
                      <div className="flex items-center justify-between text-sm font-semibold text-white">
                        <span>{matchup.sideA}</span>
                        <span>{pct.a}%</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full bg-white" style={{ width: `${pct.widthA}%` }} />
                      </div>
                    </button>
                    <button
                      type="button"
                      data-testid="poll-b"
                      onClick={() => onVote('b')}
                      className={`w-full rounded-lg border px-4 py-3 text-left ${
                        poll.voted === 'b' ? 'border-white bg-white/10' : 'border-white/15'
                      }`}
                    >
                      <div className="flex items-center justify-between text-sm font-semibold text-white">
                        <span>{matchup.sideB}</span>
                        <span>{pct.b}%</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full bg-[#ff2a2a]" style={{ width: `${pct.widthB}%` }} />
                      </div>
                    </button>
                  </div>
                </div>
              ) : null}
            </div>

            {tab === 'chat' ? (
              <form
                className="flex gap-2 border-t border-white/10 p-3"
                onSubmit={(event) => {
                  event.preventDefault()
                  send()
                }}
              >
                <input
                  data-testid="chat-input"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Join the debate"
                  className="min-w-0 flex-1 rounded-md border border-white/15 bg-[#08182e] px-3 py-2 text-sm text-white outline-none placeholder:text-[#93a8c2]"
                />
                <button
                  type="submit"
                  data-testid="chat-send"
                  className="rounded-md bg-white px-3 py-2 text-[#061325]"
                  aria-label="Send message"
                >
                  <Send size={16} />
                </button>
              </form>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
