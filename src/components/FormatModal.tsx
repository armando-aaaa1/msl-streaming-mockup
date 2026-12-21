import { X } from 'lucide-react'
import { useEffect } from 'react'
import { assetUrl } from '../data'
import type { LeagueFormat } from '../types'

interface FormatModalProps {
  format: LeagueFormat
  onClose: () => void
  onFilter: () => void
}

export function FormatModal({ format, onClose, onFilter }: FormatModalProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      data-testid="format-modal"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#08182e]">
        <div className="relative h-48">
          <img src={assetUrl(format.image)} alt="" className="h-full w-full object-cover" />
          <div className="scrim-card absolute inset-0" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 rounded-md border border-white/20 bg-black/40 p-2 text-white"
            aria-label="Close format"
          >
            <X size={16} />
          </button>
        </div>
        <div className="p-5">
          <p className="text-[11px] font-bold tracking-[0.16em] text-[#93a8c2] uppercase">{format.kicker}</p>
          <h2 className="display mt-1 text-[32px] text-white">{format.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#d7e4f5]">{format.detail}</p>
          <div className="mt-5 flex gap-3">
            <button
              type="button"
              data-testid="format-filter"
              onClick={onFilter}
              className="rounded-md bg-white px-4 py-2.5 text-sm font-bold text-[#061325]"
            >
              See related cards
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-white/20 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
