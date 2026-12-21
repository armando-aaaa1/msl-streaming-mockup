import { X } from 'lucide-react'
import { useEffect } from 'react'
import { assetUrl } from '../data'
import { pollPercents } from '../lib'
import type { Matchup, PollState } from '../types'

interface PickModalProps {
  matchup: Matchup
  poll: PollState
  onVote: (side: 'a' | 'b') => void
  onClose: () => void
  onWatch: () => void
}

export function PickModal({ matchup, poll, onVote, onClose, onWatch }: PickModalProps) {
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

  const pct = pollPercents(poll.votesA, poll.votesB, poll.a, poll.b)

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-0 md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      data-testid="pick-modal"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-t-2xl border border-white/10 bg-[#08182e] md:rounded-2xl">
        <div className="relative h-40">
          <img src={assetUrl(matchup.image)} alt="" className="h-full w-full object-cover" />
          <div className="scrim-card absolute inset-0" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 rounded-md border border-white/20 bg-black/40 p-2 text-white"
            aria-label="Close pick"
          >
            <X size={16} />
          </button>
          <div className="absolute bottom-3 left-4">
            <p className="text-[11px] font-bold tracking-[0.16em] text-white/70 uppercase">Make a Pick</p>
            <h2 className="display text-[28px] text-white">{matchup.shortTitle}</h2>
          </div>
        </div>
        <div className="space-y-3 p-5">
          <p className="text-sm text-[#c5d4e6]">Who wins this one? Your vote updates the room instantly.</p>
          <button
            type="button"
            data-testid="pick-a"
            onClick={() => onVote('a')}
            className="w-full rounded-lg border border-white/15 px-4 py-3 text-left hover:border-white/40"
          >
            <div className="flex justify-between text-sm font-semibold text-white">
              <span>{matchup.sideA}</span>
              <span>{pct.a}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full bg-white" style={{ width: `${pct.widthA}%` }} />
            </div>
          </button>
          <button
            type="button"
            data-testid="pick-b"
            onClick={() => onVote('b')}
            className="w-full rounded-lg border border-white/15 px-4 py-3 text-left hover:border-white/40"
          >
            <div className="flex justify-between text-sm font-semibold text-white">
              <span>{matchup.sideB}</span>
              <span>{pct.b}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full bg-[#ff2a2a]" style={{ width: `${pct.widthB}%` }} />
            </div>
          </button>
          {poll.voted ? (
            <p className="text-sm text-[#d7e4f5]" data-testid="pick-locked">
              Pick locked. The room is moving.
            </p>
          ) : null}
          <button
            type="button"
            onClick={onWatch}
            className="w-full rounded-md bg-white px-4 py-3 text-sm font-bold text-[#061325]"
          >
            Watch Live
          </button>
        </div>
      </div>
    </div>
  )
}
