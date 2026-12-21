import { Menu, X } from 'lucide-react'
import { SPORT_FILTERS } from '../data'
import type { NavSection, SportFilter } from '../types'

interface NavbarProps {
  sport: SportFilter
  onSport: (sport: SportFilter) => void
  onNav: (section: NavSection) => void
  menuOpen: boolean
  onMenu: (open: boolean) => void
}

const LINKS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'live', label: 'Live' },
  { id: 'leagues', label: 'Leagues' },
  { id: 'whatif', label: 'What If' },
]

export function Navbar({ sport, onSport, onNav, menuOpen, onMenu }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#061325]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 md:px-8">
        <button
          type="button"
          onClick={() => onNav('home')}
          className="msl-wordmark text-[34px] text-white"
          aria-label="MSL home"
        >
          MSL.
        </button>

        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              data-testid={`nav-${link.id}`}
              onClick={() => onNav(link.id)}
              className="text-sm font-semibold tracking-wide text-white/80 transition hover:text-white"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="text-[11px] font-semibold tracking-[0.22em] text-[#93a8c2] uppercase">
            Where Legends Are Reborn
          </span>
        </div>

        <button
          type="button"
          className="rounded-md border border-white/15 p-2 text-white md:hidden"
          onClick={() => onMenu(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {menuOpen ? (
        <div className="border-t border-white/10 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            {LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  onNav(link.id)
                  onMenu(false)
                }}
                className="rounded-md px-2 py-2 text-left text-sm font-semibold text-white"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="border-t border-white/8">
        <div className="row-scroll mx-auto flex max-w-[1440px] gap-2 overflow-x-auto px-4 py-2.5 md:px-8">
          {SPORT_FILTERS.map((item) => {
            const active = item === sport
            return (
              <button
                key={item}
                type="button"
                data-testid={`filter-${item}`}
                onClick={() => onSport(item)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold tracking-wide transition ${
                  active
                    ? 'bg-white text-[#061325]'
                    : 'border border-white/15 bg-white/5 text-white/85 hover:border-white/35 hover:text-white'
                }`}
              >
                {item}
              </button>
            )
          })}
        </div>
      </div>
    </header>
  )
}
