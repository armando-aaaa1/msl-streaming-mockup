import { assetUrl } from '../data'
import type { Matchup } from '../types'

interface MatchupCardProps {
  matchup: Matchup
  onOpen: (id: string) => void
}

export function MatchupCard({ matchup, onOpen }: MatchupCardProps) {
  return (
    <button
      type="button"
      data-testid={`card-${matchup.id}`}
      onClick={() => onOpen(matchup.id)}
      className="group relative w-[280px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#08182e] text-left shadow-lg transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:shadow-2xl sm:w-[320px]"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={assetUrl(matchup.image)}
          alt={matchup.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="scrim-card absolute inset-0" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="rounded bg-black/55 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
            {matchup.sport}
          </span>
          <span
            className={`rounded px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
              matchup.status === 'LIVE' ? 'bg-[#ff2a2a] text-white' : 'bg-white text-[#061325]'
            }`}
          >
            {matchup.status}
          </span>
        </div>
        <div className="absolute right-3 bottom-3 left-3">
          <p className="display text-[20px] leading-[0.95] text-white sm:text-[22px]">{matchup.shortTitle}</p>
          <div className="mt-2 flex items-center justify-between text-[12px] text-white/85">
            <span className="font-semibold">
              {matchup.status === 'LIVE'
                ? `${matchup.scoreA} - ${matchup.scoreB} · ${matchup.clock}`
                : matchup.tipOff}
            </span>
            <span>{matchup.viewers}</span>
          </div>
        </div>
      </div>
    </button>
  )
}
