import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, type ReactNode } from 'react'

interface HorizontalRowProps {
  id?: string
  title: string
  subtitle?: string
  children: ReactNode
}

export function HorizontalRow({ id, title, subtitle, children }: HorizontalRowProps) {
  const scroller = useRef<HTMLDivElement>(null)

  const scrollBy = (direction: number) => {
    scroller.current?.scrollBy({ left: direction * 360, behavior: 'smooth' })
  }

  return (
    <section id={id} className="mx-auto max-w-[1440px] px-4 py-8 md:px-8">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h2 className="display text-[28px] text-white md:text-[34px]">{title}</h2>
          {subtitle ? <p className="mt-1 text-sm text-[#93a8c2]">{subtitle}</p> : null}
        </div>
        <div className="hidden gap-2 md:flex">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            className="rounded-full border border-white/15 p-2 text-white hover:bg-white/10"
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            className="rounded-full border border-white/15 p-2 text-white hover:bg-white/10"
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div ref={scroller} className="row-scroll flex gap-4 overflow-x-auto pb-2">
        {children}
      </div>
    </section>
  )
}
