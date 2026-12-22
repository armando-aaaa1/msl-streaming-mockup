import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  BarChart3,
  LayoutGrid,
  Bell,
  Check,
  ChevronLeft,
  ChevronRight,
  Info,
  Pause,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  Search,
  Volume2,
  VolumeX,
  X,
  Maximize,
  Moon,
  Sun,
  Settings,
  Subtitles,
  Cast,
} from 'lucide-react'
import {
  CONTINUE,
  HERO_IDS,
  MATCHUPS,
  ORIGINALS,
  SCHEDULE,
  TITLES,
  TOP10,
  GAME_HUBS,
  byId,
  img,
  type Title,
  FAN_VOTED,
  MULTIVIEWS,
  type Multiview,
} from './data'
import {
  Art,
  BrowseView,
  FanBadge,
  IconRail,
  MultiviewCard,
  ScheduleView,
  ScoreStrip,
  WatchView,
  isSoccer,
} from './hub'
import './ott.css'
import './v3.css'

type View = 'home' | 'browse' | 'schedule' | 'originals' | 'mylist' | 'watch'

const VIEWS: { id: View; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'browse', label: 'Browse' },
  { id: 'schedule', label: 'Schedule & Replays' },
  { id: 'originals', label: 'Originals' },
  { id: 'mylist', label: 'My List' },
]

const LIST_KEY = 'msl-my-list'
const THEME_KEY = 'msl-theme'

type Theme = 'dark' | 'light'

function loadTheme(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

/* Official MSL. wordmark. 'auto' swaps navy (light mode) / white (dark mode) via CSS. */
function MslLogo({ variant = 'auto', className = '' }: { variant?: 'auto' | 'white'; className?: string }) {
  const base = import.meta.env.BASE_URL
  if (variant === 'white') {
    return <img className={`ott-msl-logo ${className}`} src={`${base}images/msl-logo-light.png?v=3`} alt="MSL." draggable={false} />
  }
  return (
    <span className={`ott-msl-logo-swap ${className}`}>
      <img className="ott-msl-logo ott-msl-logo-white" src={`${base}images/msl-logo-light.png?v=3`} alt="MSL." draggable={false} />
      <img className="ott-msl-logo ott-msl-logo-navy" src={`${base}images/msl-logo-dark.png?v=3`} alt="" aria-hidden draggable={false} />
    </span>
  )
}

function loadList(): string[] {
  try {
    const raw = localStorage.getItem(LIST_KEY)
    if (raw) return JSON.parse(raw) as string[]
  } catch {
    /* ignore */
  }
  return ['ali-tyson', 'orig-reborn', 'senna-verstappen']
}

function LiveBadge({ small }: { small?: boolean }) {
  return (
    <span className={`ott-live ${small ? 'ott-live-sm' : ''}`}>
      <span className="ott-live-dot" />
      LIVE
    </span>
  )
}

function Badge({ t, label }: { t: Title; label?: string }) {
  if (label) {
    const live = label === 'LIVE'
    return live ? <LiveBadge small /> : <span className="ott-chip">{label}</span>
  }
  if (t.badge === 'LIVE') return <LiveBadge small />
  if (t.badge === 'ORIGINAL') return <span className="ott-chip ott-chip-original">MSL ORIGINAL</span>
  if (t.badge === 'NEW') return <span className="ott-chip ott-chip-original">NEW EPISODE</span>
  return <span className="ott-chip">{t.when ?? t.badge}</span>
}

/* ---------------- Rail ---------------- */

function Rail({
  title,
  subtitle,
  children,
  id,
  action,
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
  id?: string
  action?: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [canL, setCanL] = useState(false)
  const [canR, setCanR] = useState(true)

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    setCanL(el.scrollLeft > 8)
    setCanR(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }, [])

  useEffect(() => {
    update()
    const el = ref.current
    if (!el) return
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update, children])

  const scroll = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  return (
    <section className="ott-rail" id={id}>
      <div className="ott-rail-head">
        <h2 className="ott-rail-title">
          {title}
          {subtitle && <span className="ott-rail-sub">{subtitle}</span>}
        </h2>
        {action}
      </div>
      <div className="ott-rail-wrap">
        {canL && (
          <button className="ott-arrow ott-arrow-l" onClick={() => scroll(-1)} aria-label={`Scroll ${title} left`}>
            <ChevronLeft size={30} />
          </button>
        )}
        <div className="ott-rail-track" ref={ref}>
          {children}
        </div>
        {canR && (
          <button className="ott-arrow ott-arrow-r" onClick={() => scroll(1)} aria-label={`Scroll ${title} right`}>
            <ChevronRight size={30} />
          </button>
        )}
      </div>
    </section>
  )
}

/* ---------------- Cards ---------------- */

interface CardProps {
  t: Title
  inList: boolean
  onOpen: (t: Title) => void
  onPlay: (t: Title) => void
  onToggleList: (id: string) => void
  progress?: number
  progressLabel?: string
  badgeLabel?: string
  variant?: 'default' | 'live' | 'schedule'
  rank?: number
}

function Card({ t, inList, onOpen, onPlay, onToggleList, progress, progressLabel, badgeLabel, variant = 'default', rank }: CardProps) {
  const playable = t.badge === 'LIVE' || t.kind === 'original' || progress !== undefined
  return (
    <div className={`ott-card-slot ${rank ? 'ott-card-slot-rank' : ''}`}>
      {rank && (
        <span className={`ott-rank ${rank === 10 ? 'ott-rank-10' : ''}`} aria-hidden>
          {rank}
        </span>
      )}
      <article
        className={`ott-card ${variant === 'live' ? 'ott-card-live' : ''}`}
        tabIndex={0}
        role="button"
        aria-label={t.title}
        onClick={() => onOpen(t)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') onOpen(t)
        }}
      >
        <div className="ott-card-media">
          <Art t={t} />
          <div className="ott-card-badge">
            <Badge t={t} label={badgeLabel} />
          </div>
          {FAN_VOTED[t.id] && !isSoccer(t) && (
            <div className="v3-card-fan">
              <FanBadge id={t.id} small />
            </div>
          )}
          {variant === 'live' && t.scorebug && (
            <div className="ott-scorebug">
              <span className="ott-scorebug-live">
                <span className="ott-live-dot" />
              </span>
              {t.scorebug}
            </div>
          )}
          {progress !== undefined && (
            <div className="ott-progress">
              <div className="ott-progress-fill" style={{ width: `${progress}%` }} />
            </div>
          )}
          <div className="ott-card-hover">
            <div className="ott-card-actions">
              <button
                className="ott-round ott-round-white"
                aria-label={playable ? `Play ${t.title}` : `Details for ${t.title}`}
                onClick={(e) => {
                  e.stopPropagation()
                  if (playable || t.badge === 'LIVE') onPlay(t)
                  else onOpen(t)
                }}
              >
                {t.badge === 'TONIGHT' || t.badge === 'TOMORROW' ? <Info size={16} /> : <Play size={16} fill="currentColor" />}
              </button>
              <button
                className={`ott-round ${inList ? 'ott-round-on' : ''}`}
                aria-label={inList ? 'Remove from My List' : 'Add to My List'}
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleList(t.id)
                }}
              >
                {inList ? <Check size={16} /> : <Plus size={16} />}
              </button>
              <button
                className="ott-round ott-round-right"
                aria-label={`Details for ${t.title}`}
                onClick={(e) => {
                  e.stopPropagation()
                  onOpen(t)
                }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="ott-card-hover-title">{t.short}</div>
            <div className="ott-card-hover-meta">
              {progressLabel ? (
                <span className="ott-muted">{progressLabel}</span>
              ) : (
                <>
                  <span>{t.sport}</span>
                  <span className="ott-dot-sep">·</span>
                  <span>{t.rating}</span>
                  <span className="ott-dot-sep">·</span>
                  <span>{t.kind === 'original' ? t.duration : t.year}</span>
                </>
              )}
            </div>
          </div>
        </div>
        {(variant !== 'default' || progress !== undefined) && (
          <div className="ott-card-caption">
            <div className="ott-card-caption-title">{t.short}</div>
            <div className="ott-card-caption-sub">
              {progressLabel ?? (variant === 'live' ? `${t.sport} · ${t.viewers ?? ''}` : `${t.sport} · ${t.kind === 'original' ? 'MSL Original' : t.year}`)}
            </div>
          </div>
        )}
      </article>
    </div>
  )
}

/* ---------------- Hero ---------------- */

function Hero({
  list,
  onPlay,
  onToggleList,
  onStats,
  onMultiview,
}: {
  list: string[]
  onPlay: (t: Title) => void
  onToggleList: (id: string) => void
  onStats: (t: Title) => void
  onMultiview: (t: Title) => void
}) {
  const slides = HERO_IDS.map(byId)
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const h = window.setInterval(() => setIdx((i) => (i + 1) % slides.length), 5000)
    return () => window.clearInterval(h)
  }, [paused, slides.length, idx])

  const t = slides[idx]
  const inList = list.includes(t.id)

  return (
    <section
      className="ott-hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {slides.map((s, i) => (
        <div key={s.id} className={`ott-hero-slide ${i === idx ? 'is-active' : ''}`} aria-hidden={i !== idx}>
          <Art t={s} hero className={`ott-hero-img hero-${s.id}`} />
        </div>
      ))}
      <div className="ott-hero-vignette-left" />
      <div className="ott-hero-vignette-bottom" />
      <div className="ott-hero-vignette-top" />

      <div className="ott-hero-content" key={t.id}>
        <div className="ott-hero-kicker">
          <MslLogo variant="white" className="ott-hero-brand-logo" />
          <span className="ott-hero-kicker-text">{t.badge === 'LIVE' ? 'MATRIX SPORTS LEAGUE · LIVE EVENT' : 'FEATURED'}</span>
        </div>
        <h1 className={'ott-hero-title' + (t.id === 'jordan-lebron' ? ' is-long' : '')}>{t.short}</h1>
        <div className="ott-hero-meta">
          {t.badge === 'LIVE' && <LiveBadge />}
          {t.viewers && <span className="ott-hero-meta-item">{t.viewers}</span>}
          <span className="ott-hero-meta-item">
            <span className="ott-dot-sep">·</span>
            {t.specs.find((x) => x.label === 'Era')?.value ?? t.year}
          </span>
          {FAN_VOTED[t.id] && <FanBadge id={t.id} small />}
        </div>
        {t.badge === 'LIVE' && t.scorebug && (
          <div className="v3-hero-ticker">
            <span className="ott-live-dot" />
            {t.scorebug.replace(/\s+/g, ' ')}
          </div>
        )}
        <p className="ott-hero-desc">{t.description}</p>
        <div className="ott-hero-cta">
          <button className="ott-btn ott-btn-white" onClick={() => onPlay(t)}>
            <Play size={20} fill="currentColor" />
            {t.badge === 'LIVE' ? 'Watch Live' : 'Play'}
          </button>
          <button className="ott-btn ott-btn-glass" onClick={() => onStats(t)}>
            <BarChart3 size={20} />
            Live Stats
          </button>
          <button className="ott-btn ott-btn-glass" onClick={() => onMultiview(t)}>
            <LayoutGrid size={20} />
            Multiview
          </button>
          <button
            className={`ott-round ott-round-lg ${inList ? 'ott-round-on' : ''}`}
            onClick={() => onToggleList(t.id)}
            aria-label={inList ? 'Remove from My List' : 'Add to My List'}
          >
            {inList ? <Check size={20} /> : <Plus size={20} />}
          </button>
          <div className="ott-hero-switcher">
        {slides.map((s, i) => (
          <button
            key={s.id}
            className={`ott-hero-thumb ${i === idx ? 'is-active' : ''}`}
            onClick={() => setIdx(i)}
            aria-label={`Show ${s.title}`}
          >
            <Art t={s} compact />
            <span className="ott-hero-thumb-label">{s.short}</span>
            {i === idx && !paused && <span className="ott-hero-thumb-progress" key={`${idx}-p`} />}
          </button>
        ))}
      </div>
      </div>
      </div>

    </section>
  )
}


/* ---------------- Game Hub (ESPN+ / NBA App style) ---------------- */

type Hub = (typeof GAME_HUBS)[string]

function Scoreboard({
  t,
  hub,
  inList,
  onPlay,
  onToggleList,
}: {
  t: Title
  hub: Hub
  inList: boolean
  onPlay: (t: Title, feed?: number) => void
  onToggleList: (id: string) => void
})
{
  const live = t.badge === 'LIVE'
  const upcoming = t.badge === 'TONIGHT' || t.badge === 'TOMORROW'
  const venue = t.specs.find((x) => x.label === 'Venue')?.value
  return (
    <div className="ott-sb">
      <div className="ott-sb-top">
        <MslLogo variant="white" className="ott-hero-brand-logo" />
        <span className="ott-sb-league">{t.sport.toUpperCase()} · {t.title.includes('Game 7') ? 'GAME 7' : upcoming ? 'UPCOMING' : 'MSL'}</span>
        {live ? <LiveBadge small /> : <span className="ott-chip">{t.when ?? t.badge}</span>}
        {live && t.viewers && <span className="ott-sb-viewers">{t.viewers}</span>}
      </div>
      <div className="ott-sb-board">
        <div className="ott-sb-side">
          <div className="ott-sb-name">{hub.a.name}</div>
          <div className="ott-sb-sub">{hub.a.sub}</div>
        </div>
        <div className="ott-sb-center">
          {hub.a.score !== undefined ? (
            <div className="ott-sb-score">
              <span>{hub.a.score}</span>
              <span className="ott-sb-dash">–</span>
              <span>{hub.b.score}</span>
            </div>
          ) : (
            <div className="ott-sb-vs">VS</div>
          )}
          <div className="ott-sb-clock">
            <span className="ott-sb-period">{hub.period}</span>
            <span className="ott-sb-time">{hub.clock}</span>
          </div>
        </div>
        <div className="ott-sb-side ott-sb-side-b">
          <div className="ott-sb-name">{hub.b.name}</div>
          <div className="ott-sb-sub">{hub.b.sub}</div>
        </div>
      </div>
      <div className="ott-sb-foot">
        <div className="ott-sb-info">
          {venue && <span>{venue}</span>}
          <span className="ott-dot-sep">·</span>
          <span>{t.year}</span>
        </div>
        <div className="ott-modal-cta ott-sb-cta">
          <button className="ott-btn ott-btn-white" onClick={() => onPlay(t, 0)}>
            <Play size={20} fill="currentColor" />
            {live ? 'Watch Live' : upcoming ? 'Watch Pregame' : 'Watch Replay'}
          </button>
          <button
            className={`ott-round ott-round-lg ${inList ? 'ott-round-on' : ''}`}
            onClick={() => onToggleList(t.id)}
            aria-label={inList ? 'Remove from My List' : 'Add to My List'}
          >
            {inList ? <Check size={20} /> : <Plus size={20} />}
          </button>
        </div>
      </div>
    </div>
  )
}

function GameHubBody({
  t,
  hub,
  onPlay,
  onOpen,
}: {
  t: Title
  hub: Hub
  onPlay: (t: Title, feed?: number) => void
  onOpen: (t: Title) => void
})
{
  const live = t.badge === 'LIVE'
  const more = useMemo(() => {
    const games = MATCHUPS.filter((x) => x.id !== t.id)
    return [...games.filter((x) => x.badge === 'LIVE'), ...games.filter((x) => x.badge !== 'LIVE')].slice(0, 6)
  }, [t])
  const feedDesc = [
    live ? 'Main feed with commentary' : 'Full broadcast',
    'Close-up angle from the action',
    'Breakdown angle with analysis',
    'Coaching view with telestration',
  ]
  return (
    <div className="ott-hub">
      <section className="ott-hub-section">
        <h3 className="ott-modal-h3 ott-hub-h3">Broadcast Feeds</h3>
        <div className="ott-feeds">
          {hub.feeds.map((f, i) => (
            <button key={f} className={`ott-feed ${i === 0 ? 'is-primary' : ''}`} onClick={() => onPlay(t, i)}>
              <span className="ott-feed-media">
                <img src={img(t.image)} alt="" loading="lazy" className={`ott-feed-img ott-feed-img-${i}`} />
                <span className="ott-feed-play">
                  <Play size={18} fill="currentColor" />
                </span>
                {live && (
                  <span className="ott-feed-live">
                    <LiveBadge small />
                  </span>
                )}
              </span>
              <span className="ott-feed-name">{f}</span>
              <span className="ott-feed-desc">{feedDesc[i]}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="ott-hub-cols">
        <section className="ott-hub-section">
          <h3 className="ott-modal-h3 ott-hub-h3">{hub.statsTitle}</h3>
          <div className="ott-stats">
            <div className="ott-stats-head">
              <span>{hub.a.name}</span>
              <span>{hub.b.name}</span>
            </div>
            {hub.stats.map((st) => (
              <div key={st.label} className="ott-stat">
                <div className="ott-stat-row">
                  <span className="ott-stat-val">{st.a}</span>
                  <span className="ott-stat-label">{st.label}</span>
                  <span className="ott-stat-val ott-stat-val-b">{st.b}</span>
                </div>
                <div className="ott-stat-bar">
                  <span className="ott-stat-bar-a" style={{ width: `${st.aShare}%` }} />
                  <span className="ott-stat-bar-b" style={{ width: `${100 - st.aShare}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="ott-hub-desc">{t.longDescription}</p>
        </section>

        <section className="ott-hub-section">
          <h3 className="ott-modal-h3 ott-hub-h3">{live ? 'Key Plays · Live Timeline' : 'Game Preview'}</h3>
          <ol className="ott-plays">
            {hub.plays.map((p, i) => (
              <li key={p.time + p.text}>
                <button className="ott-play" onClick={() => onPlay(t, 0)} aria-label={`Watch ${p.text}`}>
                  <span className={`ott-play-dot ${i === 0 && live ? 'is-live' : ''}`} />
                  <span className="ott-play-time">{p.time}</span>
                  <span className="ott-play-text">
                    {p.text}
                    {p.tag && <span className="ott-play-tag">{p.tag}</span>}
                  </span>
                  <Play size={14} className="ott-play-icon" fill="currentColor" />
                </button>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="ott-hub-section ott-hub-more">
        <h3 className="ott-modal-h3 ott-hub-h3">More Live &amp; Upcoming Games</h3>
        <div className="ott-more-grid">
          {more.map((m) => (
            <button key={m.id} className="ott-more-card" onClick={() => onOpen(m)}>
              <div className="ott-more-media">
                <img src={img(m.image)} alt={m.title} loading="lazy" />
                <div className="ott-card-badge">
                  <Badge t={m} />
                </div>
              </div>
              <div className="ott-more-title">{m.short}</div>
              <div className="ott-more-sub">{m.sport}</div>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}

/* ---------------- Detail modal ---------------- */

function DetailModal({
  t,
  list,
  onClose,
  onPlay,
  onOpen,
  onToggleList,
}: {
  t: Title
  list: string[]
  onClose: () => void
  onPlay: (t: Title, feed?: number) => void
  onOpen: (t: Title) => void
  onToggleList: (id: string) => void
}) {
  const inList = list.includes(t.id)
  const hub = t.kind === 'matchup' ? GAME_HUBS[t.id] : undefined
  const more = useMemo(() => {
    const same = TITLES.filter((x) => x.id !== t.id && (x.sport === t.sport || x.kind === t.kind))
    const rest = TITLES.filter((x) => x.id !== t.id && !same.includes(x))
    return [...same, ...rest].slice(0, 6)
  }, [t])
  const upcoming = t.badge === 'TONIGHT' || t.badge === 'TOMORROW'

  useEffect(() => {
    const el = document.querySelector('.ott-modal-scroll')
    el?.scrollTo(0, 0)
  }, [t.id])

  return (
    <div className="ott-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={t.title}>
      <div className={`ott-modal ${hub ? 'ott-modal-hub' : ''} `} onClick={(e) => e.stopPropagation()}>
        <button className="ott-close" onClick={onClose} aria-label="Close">
          <X size={22} />
        </button>
        <div className="ott-modal-scroll">
          <div className="ott-modal-hero">
            <img src={img(t.image)} alt={t.title} />
            <div className="ott-modal-hero-fade" />
            {hub ? (
              <Scoreboard t={t} hub={hub} inList={inList} onPlay={onPlay} onToggleList={onToggleList} />
            ) : (
            <div className="ott-modal-hero-content">
                <div className="ott-hero-kicker">
                  <MslLogo variant="white" className="ott-hero-brand-logo" />
                  <span className="ott-hero-kicker-text">
                    {t.kind === 'original' ? 'ORIGINAL' : t.badge === 'LIVE' ? 'LIVE EVENT' : t.sport.toUpperCase()}
                  </span>
                </div>
                <h2 className="ott-modal-title">{t.title}</h2>
                <div className="ott-modal-cta">
                  <button className="ott-btn ott-btn-white" onClick={() => onPlay(t)}>
                    <Play size={20} fill="currentColor" />
                    {t.badge === 'LIVE' ? 'Watch Live' : upcoming ? 'Watch Trailer' : 'Play'}
                  </button>
                  <button
                    className={`ott-round ott-round-lg ${inList ? 'ott-round-on' : ''}`}
                    onClick={() => onToggleList(t.id)}
                    aria-label={inList ? 'Remove from My List' : 'Add to My List'}
                  >
                    {inList ? <Check size={20} /> : <Plus size={20} />}
                  </button>
                </div>
            </div>
            )}
          </div>
          {hub ? (
            <GameHubBody t={t} hub={hub} onPlay={onPlay} onOpen={onOpen} />
          ) : (
            <>
          <div className="ott-modal-body">
            <div className="ott-modal-main">
              <div className="ott-modal-meta">
                {t.badge === 'LIVE' && <LiveBadge small />}
                {t.when && <span className="ott-chip">{t.when}</span>}
                <span className="ott-strong">{t.year}</span>
                <span className="ott-rating">{t.rating}</span>
                <span>{t.duration}</span>
                <span className="ott-hd">4K HDR</span>
                <span className="ott-hd">5.1</span>
              </div>
              <p className="ott-modal-desc">{t.longDescription}</p>

              <h3 className="ott-modal-h3">{t.kind === 'original' ? 'Episodes' : 'Series & Key Moments'}</h3>
              <ul className="ott-episodes">
                {t.chapters.map((c, i) => (
                  <li key={c.title} className="ott-episode">
                    <span className="ott-episode-num">{i + 1}</span>
                    <button
                      className="ott-episode-thumb"
                      onClick={() => onPlay(t)}
                      aria-label={`Play ${c.title}`}
                    >
                      <img src={img(t.image)} alt="" loading="lazy" />
                      <span className="ott-episode-play">
                        <Play size={18} fill="currentColor" />
                      </span>
                    </button>
                    <div className="ott-episode-text">
                      <div className="ott-episode-title">{c.title}</div>
                      <div className="ott-episode-meta">{c.meta}</div>
                    </div>
                    <span className="ott-episode-dur">{c.duration}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="ott-modal-side">
              {t.specs.map((s) => (
                <div key={s.label} className="ott-spec">
                  <div className="ott-spec-label">{s.label}</div>
                  <div className="ott-spec-value">{s.value}</div>
                </div>
              ))}
              <div className="ott-spec">
                <div className="ott-spec-label">Sport</div>
                <div className="ott-spec-value">{t.sport}</div>
              </div>
              <div className="ott-spec">
                <div className="ott-spec-label">Genres</div>
                <div className="ott-spec-value">{t.tags.join(', ')}</div>
              </div>
            </aside>
          </div>
          <div className="ott-modal-more">
            <h3 className="ott-modal-h3">More Like This</h3>
            <div className="ott-more-grid">
              {more.map((m) => (
                <button key={m.id} className="ott-more-card" onClick={() => onOpen(m)}>
                  <div className="ott-more-media">
                    <img src={img(m.image)} alt={m.title} loading="lazy" />
                    <div className="ott-card-badge">
                      <Badge t={m} />
                    </div>
                  </div>
                  <div className="ott-more-title">{m.short}</div>
                  <div className="ott-more-sub">{m.kind === 'original' ? 'MSL Original' : m.sport}</div>
                </button>
              ))}
            </div>
          </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/* ---------------- Player ---------------- */

const ANGLES = ['Main Broadcast', "Courtside / Ringside", "Coach's Film Room", 'Multi-Cam']

function fmt(sec: number) {
  const s = Math.max(0, Math.floor(sec))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const ss = s % 60
  return `${h > 0 ? `${h}:` : ''}${h > 0 ? String(m).padStart(2, '0') : m}:${String(ss).padStart(2, '0')}`
}

function Player({ t, onClose, initialAngle = 0 }: { t: Title; onClose: () => void; initialAngle?: number }) {
  const live = t.badge === 'LIVE'
  const duration = live ? 7200 : 3120
  const [playing, setPlaying] = useState(true)
  const [pos, setPos] = useState(live ? duration - 134 : 420)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(80)
  const angles: readonly string[] = GAME_HUBS[t.id]?.feeds ?? ANGLES
  const [angle, setAngle] = useState(angles[initialAngle] ?? angles[0])
  const [angleOpen, setAngleOpen] = useState(false)
  const [idle, setIdle] = useState(false)

  useEffect(() => {
    if (!playing) return
    const h = window.setInterval(() => setPos((p) => Math.min(duration, p + 1)), 1000)
    return () => window.clearInterval(h)
  }, [playing, duration])

  useEffect(() => {
    let timer = window.setTimeout(() => setIdle(true), 3500)
    const move = () => {
      setIdle(false)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setIdle(true), 3500)
    }
    window.addEventListener('mousemove', move)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('mousemove', move)
    }
  }, [])

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        e.preventDefault()
        setPlaying((p) => !p)
      }
      if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 10))
      if (e.key === 'ArrowRight') setPos((p) => Math.min(duration, p + 10))
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [duration])

  const pct = (pos / duration) * 100
  const angleClass = angles.indexOf(angle)

  return (
    <div className={`ott-player ${idle && playing ? 'is-idle' : ''}`} role="dialog" aria-modal="true" aria-label={`Playing ${t.title}`}>
      <div className={`ott-player-stage angle-${angleClass} ${playing ? 'is-playing' : ''}`}>
        <img src={img(t.image)} alt="" className="ott-player-img" />
        {angleClass === 3 && (
          <div className="ott-multicam">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`ott-multicam-cell mc-${i}`}>
                <img src={img(t.image)} alt="" />
                <span>{['Main', 'Tight', 'Wide', 'Reverse'][i]}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="ott-player-shade-top" />
      <div className="ott-player-shade-bottom" />

      <div className="ott-player-top">
        <div className="ott-scorebug-big">
          {live && (
            <span className="ott-scorebug-big-live">
              <span className="ott-live-dot" />
              LIVE
            </span>
          )}
          <span className="ott-scorebug-big-text">{live && t.scorebug ? t.scorebug : t.short}</span>
          {live && t.viewers && <span className="ott-scorebug-big-viewers">{t.viewers}</span>}
        </div>
        <div className="ott-player-top-right">
          <MslLogo variant="white" className="ott-player-brand-logo" />
          <button className="ott-close ott-close-player" onClick={onClose} aria-label="Close player">
            <X size={24} />
          </button>
        </div>
      </div>

      {!playing && (
        <button className="ott-player-center" onClick={() => setPlaying(true)} aria-label="Play">
          <Play size={44} fill="currentColor" />
        </button>
      )}

      <div className="ott-player-controls">
        <div className="ott-player-title-row">
          <div>
            <div className="ott-player-title">{t.title}</div>
            <div className="ott-player-sub">
              {angle} · {t.sport}
            </div>
          </div>
        </div>
        <div className="ott-timeline">
          <span className="ott-time">{live ? `-${fmt(duration - pos)}` : fmt(pos)}</span>
          <div
            className="ott-scrub"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setPos(((e.clientX - r.left) / r.width) * duration)
            }}
          >
            <div className="ott-scrub-track">
              <div className="ott-scrub-fill" style={{ width: `${live ? 100 : pct}%` }} />
              {live && <div className="ott-scrub-live-edge" style={{ left: `${pct}%` }} />}
              <div className="ott-scrub-knob" style={{ left: `${pct}%` }} />
            </div>
          </div>
          {live ? (
            <button
              className={`ott-golive ${duration - pos < 5 ? 'is-live' : ''}`}
              onClick={() => setPos(duration)}
            >
              <span className="ott-live-dot" />
              LIVE
            </button>
          ) : (
            <span className="ott-time">{fmt(duration)}</span>
          )}
        </div>
        <div className="ott-controls-row">
          <div className="ott-controls-left">
            <button className="ott-ctl" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Play'}>
              {playing ? <Pause size={26} fill="currentColor" /> : <Play size={26} fill="currentColor" />}
            </button>
            <button className="ott-ctl" onClick={() => setPos((p) => Math.max(0, p - 10))} aria-label="Back 10 seconds">
              <RotateCcw size={24} />
              <span className="ott-ctl-num">10</span>
            </button>
            <button className="ott-ctl" onClick={() => setPos((p) => Math.min(duration, p + 10))} aria-label="Forward 10 seconds">
              <RotateCw size={24} />
              <span className="ott-ctl-num">10</span>
            </button>
            <div className="ott-volume">
              <button className="ott-ctl" onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute' : 'Mute'}>
                {muted || volume === 0 ? <VolumeX size={24} /> : <Volume2 size={24} />}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                value={muted ? 0 : volume}
                onChange={(e) => {
                  setVolume(Number(e.target.value))
                  setMuted(false)
                }}
                aria-label="Volume"
                className="ott-volume-range"
                style={{ ['--v' as string]: `${muted ? 0 : volume}%` }}
              />
            </div>
          </div>
          <div className="ott-controls-right">
            <div className="ott-angle">
              <button className="ott-angle-btn" onClick={() => setAngleOpen((o) => !o)} aria-haspopup="listbox">
                <span className="ott-angle-label">Camera</span>
                {angle}
              </button>
              {angleOpen && (
                <div className="ott-angle-menu" role="listbox">
                  <div className="ott-angle-menu-title">Commentary & Camera Angle</div>
                  {angles.map((a) => (
                    <button
                      key={a}
                      role="option"
                      aria-selected={a === angle}
                      className={`ott-angle-item ${a === angle ? 'is-active' : ''}`}
                      onClick={() => {
                        setAngle(a)
                        setAngleOpen(false)
                      }}
                    >
                      {a}
                      {a === angle && <Check size={16} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span className="ott-hd ott-hd-player">4K HDR</span>
            <button className="ott-ctl" aria-label="Subtitles">
              <Subtitles size={22} />
            </button>
            <button className="ott-ctl ott-ctl-desktop" aria-label="Cast">
              <Cast size={22} />
            </button>
            <button className="ott-ctl ott-ctl-desktop" aria-label="Settings">
              <Settings size={22} />
            </button>
            <button
              className="ott-ctl"
              aria-label="Fullscreen"
              onClick={() => {
                if (document.fullscreenElement) void document.exitFullscreen()
                else void document.documentElement.requestFullscreen?.().catch(() => undefined)
              }}
            >
              <Maximize size={22} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Search ---------------- */

function SearchPanel({
  query,
  setQuery,
  onClose,
  onOpen,
}: {
  query: string
  setQuery: (q: string) => void
  onClose: () => void
  onOpen: (t: Title) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    inputRef.current?.focus()
  }, [])
  const q = query.trim().toLowerCase()
  const results = q
    ? TITLES.filter((t) =>
        [t.title, t.short, t.sport, t.kind === 'original' ? 'original' : 'matchup', ...t.tags, t.description]
          .join(' ')
          .toLowerCase()
          .includes(q),
      )
    : []
  const suggestions = ['Live', 'Jordan', 'Original', 'Boxing', 'Formula 1', 'Messi']

  return (
    <div className="ott-search-layer" onClick={onClose}>
      <div className="ott-search-panel" onClick={(e) => e.stopPropagation()}>
        <div className="ott-search-box">
          <Search size={20} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search matchups, originals, sports, legends"
            aria-label="Search"
          />
          {query && (
            <button className="ott-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
              <X size={18} />
            </button>
          )}
          <button className="ott-search-close" onClick={onClose}>
            Close
          </button>
        </div>
        {!q && (
          <div className="ott-search-suggest">
            <span className="ott-muted">Try</span>
            {suggestions.map((s) => (
              <button key={s} className="ott-pill" onClick={() => setQuery(s)}>
                {s}
              </button>
            ))}
          </div>
        )}
        {q && (
          <div className="ott-search-results">
            <div className="ott-search-count">
              {results.length} result{results.length === 1 ? '' : 's'} for "{query.trim()}"
            </div>
            {results.length === 0 && <div className="ott-empty">Nothing matched. Try a sport, a legend or "Original".</div>}
            <div className="ott-search-grid">
              {results.map((t) => (
                <button
                  key={t.id}
                  className="ott-more-card"
                  onClick={() => {
                    onOpen(t)
                  }}
                >
                  <div className="ott-more-media">
                    <img src={img(t.image)} alt={t.title} />
                    <div className="ott-card-badge">
                      <Badge t={t} />
                    </div>
                  </div>
                  <div className="ott-more-title">{t.short}</div>
                  <div className="ott-more-sub">
                    {t.kind === 'original' ? 'MSL Original' : t.sport} · {t.year}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------------- Page headers ---------------- */

function PageHeader({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <header className="ott-page-head">
      {eyebrow && <div className="ott-page-eyebrow">{eyebrow}</div>}
      <h1 className="ott-page-title">{title}</h1>
      {sub && <p className="ott-page-sub">{sub}</p>}
    </header>
  )
}

function Grid({ items, render }: { items: Title[]; render: (t: Title) => React.ReactNode }) {
  if (items.length === 0) return <div className="ott-empty">Nothing here yet.</div>
  return <div className="ott-grid">{items.map(render)}</div>
}

/* ---------------- App ---------------- */

export function StreamingApp() {
  const [view, setView] = useState<View>('home')
  const [list, setList] = useState<string[]>(loadList)
  const [detail, setDetail] = useState<Title | null>(null)
  const [player, setPlayer] = useState<Title | null>(null)
  const [playerFeed, setPlayerFeed] = useState(0)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [bellOpen, setBellOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [theme, setTheme] = useState<Theme>(loadTheme)
  const [watchId, setWatchId] = useState<string>('jordan-lebron')
  const [watchFeed, setWatchFeed] = useState(0)
  const [multi, setMulti] = useState<Multiview | null>(null)
  const [prevView, setPrevView] = useState<View>('home')
  const [browseSel, setBrowseSel] = useState<string | null>(null)
  const [reminders, setReminders] = useState<string[]>([])

  useEffect(() => {
    document.documentElement.setAttribute('data-ott-theme', theme)
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  useEffect(() => {
    try {
      localStorage.setItem(LIST_KEY, JSON.stringify(list))
    } catch {
      /* ignore */
    }
  }, [list])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const modalOpen = detail !== null || player !== null || searchOpen
  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [modalOpen])

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (player) setPlayer(null)
      else if (detail) setDetail(null)
      else if (searchOpen) setSearchOpen(false)
      setBellOpen(false)
      setProfileOpen(false)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [player, detail, searchOpen])

  useEffect(() => {
    if (!toast) return
    const h = window.setTimeout(() => setToast(null), 2200)
    return () => window.clearTimeout(h)
  }, [toast])

  const toggleList = (id: string) => {
    setList((l) => {
      const has = l.includes(id)
      setToast(has ? `Removed ${byId(id).short} from My List` : `Added ${byId(id).short} to My List`)
      return has ? l.filter((x) => x !== id) : [...l, id]
    })
  }

  const go = (v: View) => {
    setView(v)
    setMulti(null)
    setSearchOpen(false)
    setBellOpen(false)
    setProfileOpen(false)
    window.scrollTo({ top: 0 })
  }

  const [scrollToStats, setScrollToStats] = useState(false)
  const watchGame = (t: Title, feed = 0, mv: Multiview | null = null, toStats = false) => {
    setScrollToStats(toStats)
    setDetail(null)
    setPlayer(null)
    setSearchOpen(false)
    setWatchFeed(feed)
    setMulti(mv)
    setWatchId(t.id)
    setPrevView((v) => (view === 'watch' ? v : view))
    setView('watch')
    window.scrollTo({ top: 0 })
  }

  const openDetail = (t: Title) => {
    if (t.kind === 'matchup') return watchGame(t)
    setPlayer(null)
    setDetail(t)
  }
  const play = (t: Title, feed = 0) => {
    setDetail(null)
    if (t.kind === 'matchup') return watchGame(t, feed)
    setPlayerFeed(feed)
    setPlayer(t)
  }
  const openMultiview = (mv: Multiview) => watchGame(byId(mv.ids[0]), 0, mv)
  const backToHub = () => {
    setMulti(null)
    setView(prevView === 'watch' ? 'home' : prevView)
    window.scrollTo({ top: 0 })
  }

  const card = (t: Title, extra: Partial<CardProps> = {}) => (
    <Card
      key={`${extra.rank ?? ''}-${t.id}-${extra.badgeLabel ?? ''}`}
      t={t}
      inList={list.includes(t.id)}
      onOpen={openDetail}
      onPlay={play}
      onToggleList={toggleList}
      {...extra}
    />
  )

  const listItems = list.map(byId)

  return (
    <div className="ott" data-theme={theme}>
      <nav className={`ott-nav ${scrolled || view !== 'home' ? 'is-scrolled' : ''}`} aria-label="Main">
        <div className="ott-nav-left">
          <button className="ott-logo" onClick={() => go('home')} aria-label="Matrix Sports League home">
            <MslLogo className="ott-nav-logo" />
            <span className="ott-logo-full">Matrix Sports League</span>
          </button>
          <div className="ott-nav-links">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                className={`ott-nav-link ${view === v.id ? 'is-active' : ''}`}
                onClick={() => go(v.id)}
                aria-current={view === v.id ? 'page' : undefined}
              >
                {v.id === 'schedule' && <span className="ott-live-dot ott-nav-dot" />}
                {v.label}
                {v.id === 'mylist' && list.length > 0 && <span className="ott-nav-count">{list.length}</span>}
              </button>
            ))}
          </div>
        </div>
        <div className="ott-nav-right">
          <button
            className="ott-nav-icon ott-theme-toggle"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'light'}
          >
            {theme === 'dark' ? <Sun size={21} /> : <Moon size={21} />}
          </button>
          <button
            className={`ott-nav-icon ${searchOpen ? 'is-active' : ''}`}
            onClick={() => {
              setSearchOpen((s) => !s)
              setBellOpen(false)
              setProfileOpen(false)
            }}
            aria-label="Search"
          >
            <Search size={21} />
          </button>
          <div className="ott-pop-wrap">
            <button
              className="ott-nav-icon"
              onClick={() => {
                setBellOpen((b) => !b)
                setProfileOpen(false)
              }}
              aria-label="Alerts"
            >
              <Bell size={21} />
              <span className="ott-bell-dot" />
            </button>
            {bellOpen && (
              <div className="ott-pop">
                <div className="ott-pop-title">Alerts</div>
                {[
                  { id: 'jordan-lebron', text: '96 Bulls versus 13 Heat is live now', time: '2m ago' },
                  { id: 'patriots-chiefs', text: "Prime Brady vs. Prime Mahomes starts tonight at 8:00 PM ET", time: '1h ago' },
                  { id: 'orig-film-room', text: 'New episode: The Film Room', time: '3h ago' },
                ].map((a) => (
                  <button
                    key={a.id}
                    className="ott-pop-item"
                    onClick={() => {
                      setBellOpen(false)
                      openDetail(byId(a.id))
                    }}
                  >
                    <img src={img(byId(a.id).image)} alt="" />
                    <span>
                      <span className="ott-pop-text">{a.text}</span>
                      <span className="ott-pop-time">{a.time}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="ott-pop-wrap">
            <button
              className="ott-avatar"
              onClick={() => {
                setProfileOpen((p) => !p)
                setBellOpen(false)
              }}
              aria-label="Profile"
            >
              A
            </button>
            {profileOpen && (
              <div className="ott-pop ott-pop-profile">
                <div className="ott-pop-title">Armando</div>
                <button className="ott-pop-row" onClick={() => go('mylist')}>
                  My List
                </button>
                <button className="ott-pop-row" onClick={() => setProfileOpen(false)}>
                  Watch History
                </button>
                <button className="ott-pop-row" onClick={() => setProfileOpen(false)}>
                  Account & Settings
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <div
        className={'ott-mobile-tabs' + (view === 'home' && !scrolled ? ' is-initial-hidden' : '')}
      >
        {VIEWS.map((v) => (
          <button key={v.id} className={`ott-nav-link ${view === v.id ? 'is-active' : ''}`} onClick={() => go(v.id)}>
            {v.id === 'schedule' && <span className="ott-live-dot ott-nav-dot" />}
            {v.label}
            {v.id === 'mylist' && list.length > 0 && <span className="ott-nav-count">{list.length}</span>}
          </button>
        ))}
      </div>

      {view !== 'watch' && <ScoreStrip onPick={(t) => (t.kind === 'matchup' ? watchGame(t) : openDetail(t))} />}

      {searchOpen && (
        <SearchPanel
          query={query}
          setQuery={setQuery}
          onClose={() => setSearchOpen(false)}
          onOpen={(t) => {
            setSearchOpen(false)
            openDetail(t)
          }}
        />
      )}

      {view === 'home' && (
        <main>
          <Hero
            list={list}
            onPlay={play}
            onToggleList={toggleList}
            onStats={(t) => watchGame(t, 0, null, true)}
            onMultiview={(t) => openMultiview(MULTIVIEWS.find((m) => m.ids.includes(t.id)) ?? MULTIVIEWS[0])}
          />
          <div className="ott-home-body v3-home-body">
            <IconRail
              onPick={(b) => {
                if (b.filter === 'replays') return go('schedule')
                if (b.filter === 'originals') return go('originals')
                if (b.filter === 'multi') {
                  document.getElementById('multiviews')?.scrollIntoView({ behavior: 'smooth' })
                  return
                }
                setBrowseSel(b.filter === 'all' && b.id === 'f-classics' ? null : b.id)
                go('browse')
              }}
            />
            <section className="v3-home-gallery" aria-label="All Sports Gallery">
              <div className="ott-rail-head">
                <h2 className="ott-rail-title">All Sports · Live &amp; Upcoming</h2>
                <span className="ott-rail-sub">
                  {MATCHUPS.filter((m) => m.id !== 'bulls-warriors' && m.badge === 'LIVE').length} Live Now
                </span>
              </div>
              <div className="v3-grid">
                {(['jordan-lebron', 'ali-tyson', 'senna-verstappen', 'brazil-argentina', 'patriots-chiefs', 'phelps-shark', 'tendulkar-warne', 'miami-lsu', 'tiger-nicklaus', 'ruth-ohtani', 'gretzky-mcdavid', 'khabib-gsp'] as const)
                  .map((id) => byId(id))
                  .map((t) => card(t, { variant: t.badge === 'LIVE' ? 'live' : 'schedule' }))}
              </div>
            </section>
            <Rail title="Multiviews" subtitle="Watch up to 4 games at once" id="multiviews">
              {MULTIVIEWS.map((mv) => (
                <MultiviewCard key={mv.id} mv={mv} onOpen={openMultiview} />
              ))}
            </Rail>
            <Rail title="Continue Watching" subtitle="for Armando">
              {CONTINUE.map((c) => card(byId(c.id), { progress: c.progress, progressLabel: c.label }))}
            </Rail>
            <Rail title="Top 10 in the Matrix Today">
              {TOP10.map((id, i) => card(byId(id), { rank: i + 1 }))}
            </Rail>
            <Rail title="Live & Upcoming Tonight">
              {SCHEDULE.map((sc) => card(byId(sc.id), { variant: 'schedule', badgeLabel: sc.label }))}
            </Rail>
            <Rail title="MSL Originals & Docuseries">
              {ORIGINALS.map((t) => card(t))}
            </Rail>
          </div>
        </main>
      )}

      {view === 'browse' && (
        <BrowseView
          selected={browseSel}
          setSelected={setBrowseSel}
          render={(t) => card(t, { variant: 'schedule' })}
          onMultiview={openMultiview}
          onSchedule={() => go('schedule')}
        />
      )}

      {view === 'schedule' && (
        <ScheduleView
          onWatch={(t) => watchGame(t)}
          onOriginal={() => go('originals')}
          reminders={reminders}
          toggleReminder={(id) =>
            setReminders((r) => {
              const has = r.includes(id)
              setToast(has ? `Reminder removed for ${byId(id).short}` : `We'll remind you before ${byId(id).short}`)
              return has ? r.filter((x) => x !== id) : [...r, id]
            })
          }
        />
      )}

      {view === 'watch' && (
        <WatchView
          t={byId(watchId)}
          feed={watchFeed}
          multi={multi}
          scrollToStats={scrollToStats}
          onBack={backToHub}
          onSwitch={(t) => {
            setMulti(null)
            setWatchFeed(0)
            setWatchId(t.id)
            window.scrollTo({ top: 0 })
          }}
          onMulti={(mv) => setMulti(mv)}
          onExitMulti={() => setMulti(null)}
        />
      )}

      {view === 'originals' && (
        <main className="ott-page">
          <section className="ott-orig-hero">
            <img src={img(byId('orig-reborn').image)} alt="" />
            <div className="ott-orig-hero-fade" />
            <div className="ott-orig-hero-content">
              <div className="ott-hero-kicker">
                <MslLogo variant="white" className="ott-hero-brand-logo" />
                <span className="ott-hero-kicker-text">ORIGINAL SERIES</span>
              </div>
              <h1 className="ott-hero-title">Where Legends Are Reborn</h1>
              <p className="ott-hero-desc">The six-part docuseries on the first season of Matrix Sports League.</p>
              <div className="ott-hero-cta">
                <button className="ott-btn ott-btn-white" onClick={() => play(byId('orig-reborn'))}>
                  <Play size={20} fill="currentColor" />
                  Play Episode 1
                </button>
                <button className="ott-btn ott-btn-glass" onClick={() => openDetail(byId('orig-reborn'))}>
                  <Info size={20} />
                  Details
                </button>
              </div>
            </div>
          </section>
          <div className="ott-page-inner">
            <h2 className="ott-rail-title ott-section-title">All MSL Originals</h2>
            <Grid items={ORIGINALS} render={(t) => card(t, { variant: 'schedule' })} />
            <Rail title="Fight Camp & Training Docs">
              {['orig-fight-camp', 'orig-octagon', 'orig-dynasties', 'orig-ice'].map((id) => card(byId(id)))}
            </Rail>
            <Rail title="Film Room & Breakdowns">
              {['orig-film-room', 'orig-monaco', 'orig-century', 'orig-world-cup'].map((id) => card(byId(id)))}
            </Rail>
          </div>
        </main>
      )}

      {view === 'mylist' && (
        <main className="ott-page">
          <PageHeader eyebrow="Your library" title="My List" sub={`${list.length} saved title${list.length === 1 ? '' : 's'}`} />
          {listItems.length === 0 ? (
            <div className="ott-empty">
              Your list is empty. Tap <Plus size={14} style={{ display: 'inline', verticalAlign: '-2px' }} /> on any title to save it here.
            </div>
          ) : (
            <Grid items={listItems} render={(t) => card(t, { variant: 'schedule' })} />
          )}
        </main>
      )}

      <footer className="ott-footer">
        <div className="ott-footer-brand">
          <MslLogo className="ott-footer-logo" />
          <span>Matrix Sports League</span>
        </div>
        <div className="ott-footer-tag">Where Legends Are Reborn.</div>
        <div className="ott-footer-links">
          <span>Help</span>
          <span>Devices</span>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Accessibility</span>
        </div>
        <div className="ott-footer-copy">© 2030 Matrix Sports League. All rights reserved.</div>
      </footer>

      {detail && (
        <DetailModal t={detail} list={list} onClose={() => setDetail(null)} onPlay={play} onOpen={openDetail} onToggleList={toggleList} />
      )}
      {player && <Player key={`${player.id}-${playerFeed}`} t={player} initialAngle={playerFeed} onClose={() => setPlayer(null)} />}
      {toast && <div className="ott-toast">{toast}</div>}
    </div>
  )
}
