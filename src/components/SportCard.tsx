import { assetUrl } from '../data'
import type { SportShowcase } from '../types'

interface SportCardProps {
  item: SportShowcase
  onSelect: () => void
}

export function SportCard({ item, onSelect }: SportCardProps) {
  return (
    <button
      type="button"
      data-testid={`sport-card-${item.sport}`}
      onClick={onSelect}
      className="group relative w-[240px] shrink-0 overflow-hidden rounded-xl border border-white/10 text-left transition duration-300 hover:-translate-y-1 hover:border-white/25 sm:w-[260px]"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={assetUrl(item.image)}
          alt={item.sport}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="scrim-card absolute inset-0" />
        {item.launch ? (
          <span className="absolute top-3 left-3 rounded bg-[#ff2a2a] px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
            Launch wedge #1
          </span>
        ) : (
          <span className="absolute top-3 left-3 rounded bg-black/55 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
            Matrix sport
          </span>
        )}
        <div className="absolute right-3 bottom-3 left-3">
          <h3 className="display text-[28px] leading-none text-white">{item.sport}</h3>
          <p className="mt-2 text-[13px] leading-snug text-white/85">{item.line}</p>
        </div>
      </div>
    </button>
  )
}
