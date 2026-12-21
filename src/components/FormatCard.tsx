import { assetUrl } from '../data'
import type { LeagueFormat } from '../types'

interface FormatCardProps {
  format: LeagueFormat
  onOpen: (id: string) => void
}

export function FormatCard({ format, onOpen }: FormatCardProps) {
  return (
    <button
      type="button"
      data-testid={`format-${format.id}`}
      onClick={() => onOpen(format.id)}
      className="group relative w-[280px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#08182e] text-left transition duration-300 hover:-translate-y-1 hover:border-white/25 sm:w-[300px]"
    >
      <div className="relative h-[188px] overflow-hidden">
        <img
          src={assetUrl(format.image)}
          alt=""
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="scrim-card absolute inset-0" />
        <span className="absolute top-3 left-3 rounded bg-white/90 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#061325] uppercase">
          {format.kicker}
        </span>
      </div>
      <div className="p-4">
        <h3 className="display text-[24px] leading-none text-white">{format.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#c5d4e6]">{format.summary}</p>
      </div>
    </button>
  )
}
