import type { Matchup } from '../types'

interface TickerProps {
  matchups: Matchup[]
  onSelect: (id: string) => void
}

export function Ticker({ matchups, onSelect }: TickerProps) {
  const items = matchups.filter((matchup) => matchup.ticker)

  return (
    <div className="ticker-bar relative z-50 border-b border-white/10 bg-[#040d1a]">
      <div className="flex items-stretch">
        <div className="flex shrink-0 items-center gap-2 bg-[#ff2a2a] px-3 py-2 text-[11px] font-bold tracking-[0.18em] text-white uppercase">
          <span className="live-pulse h-1.5 w-1.5 rounded-full bg-white" />
          Live
        </div>
        <div className="ticker-mask min-w-0 flex-1 overflow-hidden">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex">
                {items.map((matchup) => (
                  <button
                    key={`${copy}-${matchup.id}`}
                    type="button"
                    data-testid={copy === 0 ? `ticker-${matchup.id}` : undefined}
                    onClick={() => onSelect(matchup.id)}
                    className="flex items-center gap-3 border-r border-white/10 px-4 py-2 text-left text-[12px] whitespace-nowrap text-white/90 transition hover:bg-white/5 hover:text-white"
                  >
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
                        matchup.status === 'LIVE'
                          ? 'bg-[#ff2a2a] text-white'
                          : 'bg-white/10 text-[#d7e4f5]'
                      }`}
                    >
                      {matchup.status === 'LIVE' ? 'Live' : 'Soon'}
                    </span>
                    <span className="font-medium">{matchup.ticker}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
