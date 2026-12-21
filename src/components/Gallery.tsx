import { assetUrl } from '../data'
import { STYLES } from '../showcase'

interface GalleryProps {
  onOpen: (id: number) => void
}

export function Gallery({ onOpen }: GalleryProps) {
  return (
    <div data-testid="gallery" className="min-h-screen bg-[#07090d] px-4 py-5 text-white md:px-8">
      <div className="mx-auto max-w-[1280px]">
        <p className="msl-wordmark text-[36px]">MSL.</p>
        <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
          Ten studios. One league.
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-white/70 md:text-base">
          Where Legends Are Reborn. Open any style full screen, then flip with the switcher or the arrow keys.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {STYLES.map((style) => (
            <button
              key={style.id}
              type="button"
              data-testid={`gallery-style-${style.id}`}
              onClick={() => onOpen(style.id)}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left transition hover:-translate-y-1 hover:border-white/30"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={assetUrl(style.preview)}
                  alt=""
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-black">
                  {String(style.id).padStart(2, '0')}
                </span>
              </div>
              <div className="p-3">
                <p className="text-[10px] tracking-[0.16em] text-white/50 uppercase">{style.studio}</p>
                <h2 className="mt-1 text-base font-semibold leading-tight">{style.name}</h2>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/65">{style.summary}</p>
                <p className="mt-2 text-xs font-semibold text-white">Launch style</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
