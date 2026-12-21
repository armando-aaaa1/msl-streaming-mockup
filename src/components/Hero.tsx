import { Play, Vote } from 'lucide-react'
import { assetUrl } from '../data'
import type { Matchup } from '../types'

interface HeroProps {
  matchup: Matchup
  heroes: Matchup[]
  onWatch: () => void
  onPick: () => void
  onSelectHero: (id: string) => void
}

export function Hero({ matchup, heroes, onWatch, onPick, onSelectHero }: HeroProps) {
  return (
    <section id="home" className="relative isolate min-h-[78vh] overflow-hidden md:min-h-[86vh]">
      <img
        src={assetUrl(matchup.image)}
        alt={matchup.title}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="scrim-hero absolute inset-0" />

      <div className="relative mx-auto flex min-h-[78vh] max-w-[1440px] flex-col justify-end px-4 pb-10 pt-24 md:min-h-[86vh] md:justify-center md:px-8 md:pb-16">
        <div className="max-w-2xl">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-sm bg-[#ff2a2a] px-2.5 py-1 text-[11px] font-bold tracking-[0.16em] text-white uppercase">
              <span className="live-pulse h-1.5 w-1.5 rounded-full bg-white" />
              {matchup.status === 'LIVE' ? 'Live Now' : 'Upcoming'}
            </span>
            <span className="rounded-sm border border-white/20 bg-black/30 px-2.5 py-1 text-[12px] font-medium text-white">
              {matchup.viewers}
            </span>
            <span className="rounded-sm border border-white/20 bg-black/30 px-2.5 py-1 text-[12px] font-medium text-white">
              {matchup.sport}
            </span>
          </div>

          <h1 className="display text-[42px] leading-[0.92] text-white sm:text-[64px] md:text-[78px]">
            {matchup.shortTitle}
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/88 md:text-lg">{matchup.hype}</p>

          <div className="mt-5 inline-flex flex-wrap items-center gap-3 rounded-md border border-white/15 bg-black/40 px-3 py-2 backdrop-blur-sm">
            <span className="text-sm font-semibold text-white/85">{matchup.sideAShort}</span>
            <span className="display text-2xl text-white">{matchup.scoreA}</span>
            <span className="text-white/40">-</span>
            <span className="display text-2xl text-white">{matchup.scoreB}</span>
            <span className="text-sm font-semibold text-white/85">{matchup.sideBShort}</span>
            <span className="rounded bg-white/10 px-2 py-0.5 text-[12px] font-semibold text-[#d7e4f5]">
              {matchup.clock}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              data-testid="hero-watch-live"
              onClick={onWatch}
              className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-bold text-[#061325] transition hover:bg-[#d7e4f5]"
            >
              <Play size={16} fill="currentColor" />
              Watch Live
            </button>
            <button
              type="button"
              data-testid="hero-make-pick"
              onClick={onPick}
              className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/8 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15"
            >
              <Vote size={16} />
              Make a Pick
            </button>
          </div>
        </div>

        <div className="mt-8 mb-16 flex gap-2 overflow-x-auto pb-1 md:absolute md:right-8 md:bottom-24 md:mt-0 md:mb-0 md:flex-col">
          {heroes.map((hero) => {
            const active = hero.id === matchup.id
            return (
              <button
                key={hero.id}
                type="button"
                data-testid={`hero-switch-${hero.id}`}
                onClick={() => onSelectHero(hero.id)}
                className={`flex min-w-[196px] items-center gap-3 rounded-md border px-2 py-2 text-left transition ${
                  active
                    ? 'border-white bg-white/15'
                    : 'border-white/15 bg-black/35 hover:border-white/40'
                }`}
              >
                <img
                  src={assetUrl(hero.image)}
                  alt=""
                  className="h-12 w-20 rounded object-cover object-[center_28%]"
                />
                <span className="whitespace-nowrap text-[12px] font-semibold text-white">{hero.shortTitle}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
