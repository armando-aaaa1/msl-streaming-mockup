import { ChevronLeft, ChevronRight, EyeOff, LayoutGrid } from 'lucide-react'
import { useEffect, useState } from 'react'
import { STYLES } from '../showcase'

interface StyleSwitcherProps {
  current: number
  onGallery: () => void
  onSelect: (id: number) => void
}

export function StyleSwitcher({ current, onGallery, onSelect }: StyleSwitcherProps) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return
      if (event.key === 'ArrowRight') onSelect(current === 10 ? 1 : current + 1)
      if (event.key === 'ArrowLeft') onSelect(current === 1 ? 10 : current - 1)
      if (event.key === 'g' || event.key === 'G') onGallery()
      if (event.key >= '1' && event.key <= '9') onSelect(Number(event.key))
      if (event.key === '0') onSelect(10)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, onGallery, onSelect])

  if (hidden) {
    return (
      <button
        type="button"
        data-testid="style-switcher-show"
        onClick={() => setHidden(false)}
        className="fixed right-3 bottom-3 z-[90] rounded-full border border-white/20 bg-black/70 px-3 py-2 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md"
      >
        Styles
      </button>
    )
  }

  return (
    <div
      data-testid="style-switcher"
      className="fixed inset-x-2 bottom-2 z-[90] mx-auto max-w-[1180px] rounded-2xl border border-white/15 bg-[#0b0d12]/92 p-2 text-white shadow-2xl backdrop-blur-xl md:inset-x-4"
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          data-testid="switcher-gallery"
          onClick={onGallery}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#0b0d12]"
        >
          <LayoutGrid size={13} />
          All 10
        </button>
        <button
          type="button"
          data-testid="switcher-prev"
          onClick={() => onSelect(current === 1 ? 10 : current - 1)}
          className="rounded-full border border-white/15 p-1.5"
          aria-label="Previous style"
        >
          <ChevronLeft size={16} />
        </button>
        <div className="row-scroll flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {STYLES.map((style) => {
            const active = style.id === current
            return (
              <button
                key={style.id}
                type="button"
                data-testid={`switcher-${style.id}`}
                onClick={() => onSelect(style.id)}
                className={`shrink-0 rounded-full px-2.5 py-1.5 text-[11px] font-semibold ${
                  active ? 'bg-white text-[#0b0d12]' : 'bg-white/8 text-white/85 hover:bg-white/15'
                }`}
              >
                {String(style.id).padStart(2, '0')} {style.shortName}
              </button>
            )
          })}
        </div>
        <button
          type="button"
          data-testid="switcher-next"
          onClick={() => onSelect(current === 10 ? 1 : current + 1)}
          className="rounded-full border border-white/15 p-1.5"
          aria-label="Next style"
        >
          <ChevronRight size={16} />
        </button>
        <button
          type="button"
          data-testid="style-switcher-hide"
          onClick={() => setHidden(true)}
          className="rounded-full border border-white/15 p-1.5"
          aria-label="Hide style switcher"
        >
          <EyeOff size={15} />
        </button>
      </div>
    </div>
  )
}
