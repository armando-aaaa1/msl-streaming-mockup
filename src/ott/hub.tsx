import { useEffect, useMemo, useState } from 'react'
import {
  BarChart3,
  Check,
  Clock,
  Film,
  Flag,
  Grid2x2,
  LayoutGrid,
  Play,
  Radio,
  RotateCcw,
  Shield,
  Trophy,
  Vote,
  Bell,
  BellRing,
  ArrowLeft,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
} from 'lucide-react'
import {
  BROWSE_ICONS,
  FAN_VOTED,
  GAME_HUBS,
  IMG,
  MATCHUPS,
  MULTIVIEWS,
  ORIGINALS,
  POLL,
  REPLAYS,
  SCORE_STRIP,
  SPORTS,
  byId,
  img,
  type BrowseIcon,
  type Multiview,
  type Title,
} from './data'

/* ---------------- Artwork ---------------- */

export function SoccerArt({ compact = false, badges = true }: { compact?: boolean; badges?: boolean }) {
  const base = import.meta.env.BASE_URL
  return (
    <div className={`v3-soccer ${compact ? 'is-compact' : ''}`} role="img" aria-label="All-Time Brazil vs. All-Time Argentina">
      <div className="v3-soccer-bra" />
      <div className="v3-soccer-arg" />
      <div className="v3-soccer-seam" />
      <img className="v3-soccer-crest v3-soccer-crest-bra" src={`${base}images/crest-brazil-v3.png?v=3`} alt="Brazil crest" draggable={false} />
      <img className="v3-soccer-crest v3-soccer-crest-arg" src={`${base}images/crest-argentina-v3.png?v=3`} alt="Argentina crest" draggable={false} />
      <span className="v3-soccer-vs">VS</span>
      {badges && !compact && (
        <>
          <span className="v3-soccer-live">
            <span className="ott-live-dot" />
            LIVE
          </span>
          <span className="v3-soccer-fan">FAN-VOTED</span>
          <span className="v3-soccer-score">78' · BRA 2 - ARG 2</span>
        </>
      )}
    </div>
  )
}

export const isSoccer = (t: Title) => t.id === 'brazil-argentina' && t.kind === 'matchup'

/** Image (or crest card) for a title. hero=true uses the wide hero composite for Jordan vs. LeBron. */
export function Art({ t, hero = false, className = '', compact = false }: { t: Title; hero?: boolean; className?: string; compact?: boolean }) {
  if (isSoccer(t)) return <SoccerArt compact={compact} badges={!compact} />
  const file = hero && t.id === 'jordan-lebron' ? IMG.jordanLebron : t.image
  return <img className={className} src={img(file)} alt={t.title} loading={hero ? undefined : 'lazy'} draggable={false} />
}

export function FanBadge({ id, small }: { id: string; small?: boolean }) {
  const label = FAN_VOTED[id]
  if (!label) return null
  return (
    <span className={`v3-fan-badge ${small ? 'is-small' : ''}`}>
      <Vote size={small ? 11 : 13} />
      {small ? 'Fan-Voted' : label}
    </span>
  )
}

/* ---------------- Top live score strip (NBA Watch style) ---------------- */

export function ScoreStrip({ onPick }: { onPick: (t: Title) => void }) {
  const base = import.meta.env.BASE_URL
  return (
    <div className="v3-strip" role="region" aria-label="Today's live and upcoming matchups">
      <div className="v3-strip-track">
        {SCORE_STRIP.map((s) => {
          const t = byId(s.id)
          return (
            <button key={s.id} className={`v3-strip-tile ${s.live ? 'is-live' : ''}`} onClick={() => onPick(t)} aria-label={`${t.short}, ${s.status} ${s.score}`}>
              <span className="v3-strip-sport">{s.sport}</span>
              <span className="v3-strip-main">
                {isSoccer(t) ? (
                  <span className="v3-strip-crests">
                    <img src={`${base}images/crest-brazil-v3.png?v=3`} alt="" />
                    <img src={`${base}images/crest-argentina-v3.png?v=3`} alt="" />
                  </span>
                ) : null}
                <span className="v3-strip-abbr">{s.abbr}</span>
                <span className="v3-strip-score">{s.score}</span>
              </span>
              <span className="v3-strip-status">
                {s.live && <span className="ott-live-dot" />}
                {s.status}
                {s.viewers && <span className="v3-strip-viewers"> · {s.viewers}</span>}
              </span>
              {s.odds && <span className="v3-strip-odds">{s.odds}</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ---------------- MSL explainer ---------------- */

export function Explainer() {
  return (
    <section className="v3-explainer" aria-label="What is Matrix Sports League">
      <div className="v3-explainer-mark">MSL</div>
      <p>
        <strong>Matrix Sports League: Where Legends Are Reborn.</strong> The live sports hub for dream matchups and eras
        that could have never existed, voted on by fans and broadcast live.
      </p>
    </section>
  )
}

/* ---------------- Round browse icons (ESPN Watch Browse style) ---------------- */

const ICON_MAP: Record<string, React.ReactNode> = {
  live: <Radio size={26} />,
  vote: <Vote size={26} />,
  trophy: <Trophy size={26} />,
  film: <Film size={26} />,
  clock: <Clock size={26} />,
  shield: <Shield size={26} />,
  replay: <RotateCcw size={26} />,
  grid: <LayoutGrid size={26} />,
}

const EMOJI: Record<string, string> = {
  basketball: '🏀',
  soccer: '⚽',
  boxing: '🥊',
  f1: '🏎',
  mma: '🥋',
  football: '🏈',
  baseball: '⚾',
  hockey: '🏒',
  tennis: '🎾',
  track: '🏃',
}

export function SportIcon({ item, active, onClick }: { item: BrowseIcon; active?: boolean; onClick: () => void }) {
  return (
    <button className={`v3-icon ${active ? 'is-active' : ''}`} onClick={onClick} aria-pressed={active} aria-label={`Browse ${item.label}`}>
      <span className="v3-icon-circle" style={{ background: `radial-gradient(circle at 30% 25%, ${item.colors[0]}, ${item.colors[1]})` }}>
        {ICON_MAP[item.icon] ?? <span className="v3-icon-emoji">{EMOJI[item.icon]}</span>}
      </span>
      <span className="v3-icon-label">{item.label}</span>
    </button>
  )
}

export function IconRail({ active, onPick }: { active?: string; onPick: (item: BrowseIcon) => void }) {
  return (
    <section className="v3-iconrail" aria-label="Browse by sport">
      <div className="ott-rail-head">
        <h2 className="ott-rail-title">Browse</h2>
      </div>
      <div className="v3-iconrail-track">
        {BROWSE_ICONS.map((b) => (
          <SportIcon key={b.id} item={b} active={active === b.id} onClick={() => onPick(b)} />
        ))}
      </div>
    </section>
  )
}

export function filterFor(filter: string): { title: string; items: Title[]; originals: boolean } {
  const m = MATCHUPS
  switch (filter) {
    case 'live':
      return { title: 'Live Now', items: m.filter((t) => t.badge === 'LIVE'), originals: false }
    case 'fan':
      return { title: 'Fan-Voted Matchups', items: m.filter((t) => FAN_VOTED[t.id]), originals: false }
    case 'originals':
      return { title: 'MSL Originals', items: ORIGINALS, originals: true }
    case 'teams':
      return { title: 'All-Time Teams', items: m.filter((t) => ['brazil-argentina', 'bulls-warriors', 'patriots-chiefs'].includes(t.id)), originals: false }
    case 'replays':
      return { title: 'Replays', items: REPLAYS.map((r) => byId(r.id)), originals: false }
    case 'all':
      return { title: 'All Matchups', items: m, originals: false }
    default: {
      const items = m.filter((t) => t.sport === filter)
      return { title: filter, items, originals: false }
    }
  }
}

export function BrowseView({
  selected,
  setSelected,
  render,
  onMultiview,
  onSchedule,
}: {
  selected: string | null
  setSelected: (id: string | null) => void
  render: (t: Title) => React.ReactNode
  onMultiview: (mv: Multiview) => void
  onSchedule: () => void
}) {
  const sel = BROWSE_ICONS.find((b) => b.id === selected) ?? null
  const res = sel ? filterFor(sel.filter) : null
  return (
    <main className="ott-page v3-browse">
      <div className="v3-page-head">
        <h1>Browse</h1>
        <p>Pick a sport, a format or an era. Every matchup here is one that could never have happened.</p>
      </div>
      {(['Featured', 'Sports', 'Formats & Eras'] as const).map((g) => (
        <section key={g} className="v3-browse-group">
          <h2 className="v3-browse-h">{g}</h2>
          <div className="v3-browse-icons">
            {BROWSE_ICONS.filter((b) => b.group === g).map((b) => (
              <SportIcon
                key={b.id}
                item={b}
                active={selected === b.id}
                onClick={() => {
                  if (b.filter === 'multi') return
                  if (b.filter === 'replays') return onSchedule()
                  setSelected(selected === b.id ? null : b.id)
                }}
              />
            ))}
          </div>
          {g === 'Formats & Eras' && (
            <div className="v3-browse-mv">
              {MULTIVIEWS.map((mv) => (
                <MultiviewCard key={mv.id} mv={mv} onOpen={onMultiview} />
              ))}
            </div>
          )}
        </section>
      ))}
      <section className="v3-browse-results">
        <div className="v3-results-head">
          <h2 className="v3-browse-h">{res ? res.title : 'All Matchups'}</h2>
          {sel && (
            <button className="v3-clear" onClick={() => setSelected(null)}>
              Clear filter
            </button>
          )}
        </div>
        {res && res.items.length === 0 ? (
          <div className="ott-empty">
            No {res.title} matchups are scheduled yet. Fans are voting on the first one now.
          </div>
        ) : (
          <div className="v3-grid">{(res ? res.items : MATCHUPS).map((t) => render(t))}</div>
        )}
      </section>
    </main>
  )
}

/* ---------------- Multiview card ---------------- */

export function MultiviewCard({ mv, onOpen }: { mv: Multiview; onOpen: (mv: Multiview) => void }) {
  const items = mv.ids.map(byId)
  return (
    <button className={`v3-mv ${items.length === 2 ? 'is-two' : ''}`} onClick={() => onOpen(mv)} aria-label={`Open ${mv.title}`}>
      <span className="v3-mv-grid">
        {items.map((t) => (
          <span key={t.id} className="v3-mv-cell">
            <Art t={t} compact />
          </span>
        ))}
      </span>
      <span className="v3-mv-badge">
        <Grid2x2 size={13} /> MULTIVIEW · {items.length}-UP
      </span>
      <span className="v3-mv-play">
        <Play size={20} fill="currentColor" />
      </span>
      <span className="v3-mv-caption">
        <span className="v3-mv-title">{mv.title}</span>
        <span className="v3-mv-sub">
          <span className="ott-live-dot" /> LIVE · {mv.viewers}
        </span>
      </span>
    </button>
  )
}

/* ---------------- Fan-voted poll ---------------- */

const POLL_KEY = 'msl-fan-poll-v3'

export function FanPoll() {
  const [voted, setVoted] = useState<string | null>(() => {
    try {
      return localStorage.getItem(POLL_KEY)
    } catch {
      return null
    }
  })
  const total = POLL.reduce((n, p) => n + p.votes, 0) + (voted ? 1 : 0)
  const vote = (id: string) => {
    setVoted(id)
    try {
      localStorage.setItem(POLL_KEY, id)
    } catch {
      /* ignore */
    }
  }
  return (
    <section className="v3-poll" aria-label="Fan-voted: pick the next matchup">
      <div className="v3-poll-head">
        <div>
          <div className="v3-poll-kicker">
            <Vote size={15} /> FAN-VOTED
          </div>
          <h2>Fan-Voted: Pick the Next Matchup</h2>
          <p>Fans choose which impossible matchup MSL builds next. {total.toLocaleString()} votes so far.</p>
        </div>
        {voted && (
          <button
            className="v3-clear"
            onClick={() => {
              setVoted(null)
              try {
                localStorage.removeItem(POLL_KEY)
              } catch {
                /* ignore */
              }
            }}
          >
            Change vote
          </button>
        )}
      </div>
      <div className="v3-poll-grid">
        {POLL.map((p) => {
          const votes = p.votes + (voted === p.id ? 1 : 0)
          const pct = Math.round((votes / total) * 100)
          const mine = voted === p.id
          return (
            <button key={p.id} className={`v3-poll-opt ${mine ? 'is-mine' : ''} ${voted ? 'is-voted' : ''}`} onClick={() => vote(p.id)} aria-pressed={mine}>
              <span className="v3-poll-fill" style={{ width: voted ? `${pct}%` : '0%' }} />
              <span className="v3-poll-body">
                <span className="v3-poll-sport">{p.sport}</span>
                <span className="v3-poll-title">{p.title}</span>
                <span className="v3-poll-meta">
                  {voted ? (
                    <>
                      <strong>{pct}%</strong> · {votes.toLocaleString()} votes {mine && <span className="v3-poll-you"><Check size={12} /> Your vote</span>}
                    </>
                  ) : (
                    <>Vote</>
                  )}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

/* ---------------- Schedule & Replays ---------------- */

type SchedTab = 'live' | 'upcoming' | 'replays'

export function ScheduleView({
  onWatch,
  onOriginal,
  reminders,
  toggleReminder,
}: {
  onWatch: (t: Title) => void
  onOriginal: (t: Title) => void
  reminders: string[]
  toggleReminder: (id: string) => void
}) {
  const [tab, setTab] = useState<SchedTab>('live')
  const [sport, setSport] = useState<string>('All')
  const rows = useMemo(() => {
    if (tab === 'live') return MATCHUPS.filter((t) => t.badge === 'LIVE').map((t) => ({ t, kind: 'live' as const, info: t.scorebug ?? '', when: 'Live now', viewers: t.viewers ?? '' }))
    if (tab === 'upcoming')
      return MATCHUPS.filter((t) => t.badge !== 'LIVE').map((t) => ({ t, kind: 'upcoming' as const, info: t.year, when: t.when ?? t.badge, viewers: '' }))
    return REPLAYS.map((r) => ({ t: byId(r.id), kind: 'replay' as const, info: r.final, when: r.when, viewers: r.viewers }))
  }, [tab])
  const filtered = rows.filter((r) => sport === 'All' || r.t.sport === sport)
  return (
    <main className="ott-page v3-sched">
      <div className="v3-page-head">
        <h1>Schedule &amp; Replays</h1>
        <p>Every live, upcoming and past Matrix Sports League broadcast.</p>
      </div>
      <div className="v3-sched-tabs" role="tablist">
        {(
          [
            ['live', 'Live Now'],
            ['upcoming', 'Upcoming'],
            ['replays', 'Replays'],
          ] as [SchedTab, string][]
        ).map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={`v3-sched-tab ${tab === id ? 'is-active' : ''}`} onClick={() => setTab(id)}>
            {id === 'live' && <span className="ott-live-dot" />}
            {label}
          </button>
        ))}
      </div>
      <div className="ott-pills v3-sched-pills" role="tablist" aria-label="Filter by sport">
        {['All', ...SPORTS].map((s) => (
          <button key={s} className={`ott-pill ${sport === s ? 'is-active' : ''}`} onClick={() => setSport(s)}>
            {s}
          </button>
        ))}
      </div>
      <div className="v3-sched-table">
        <div className="v3-sched-row v3-sched-header">
          <span>Time</span>
          <span>Matchup</span>
          <span>Sport · Era</span>
          <span>{tab === 'replays' ? 'Views' : 'Status'}</span>
          <span />
        </div>
        {filtered.length === 0 && <div className="ott-empty">Nothing scheduled for {sport} in this tab.</div>}
        {filtered.map(({ t, kind, info, when, viewers }) => (
          <div key={t.id + kind} className="v3-sched-row">
            <span className="v3-sched-when">
              {kind === 'live' ? (
                <span className="ott-live ott-live-sm">
                  <span className="ott-live-dot" />
                  LIVE
                </span>
              ) : (
                when
              )}
            </span>
            <button className="v3-sched-match" onClick={() => (kind === 'upcoming' ? toggleReminder(t.id) : onWatch(t))}>
              <span className="v3-sched-thumb">
                <Art t={t} compact />
              </span>
              <span className="v3-sched-text">
                <span className="v3-sched-title">
                  {t.short} <FanBadge id={t.id} small />
                </span>
                <span className="v3-sched-sub">{info}</span>
              </span>
            </button>
            <span className="v3-sched-sport">
              {t.sport} · {t.year}
            </span>
            <span className="v3-sched-viewers">{kind === 'upcoming' ? 'Upcoming' : viewers}</span>
            <span className="v3-sched-cta">
              {kind === 'upcoming' ? (
                <button className={`v3-btn-ghost ${reminders.includes(t.id) ? 'is-on' : ''}`} onClick={() => toggleReminder(t.id)}>
                  {reminders.includes(t.id) ? <BellRing size={15} /> : <Bell size={15} />}
                  {reminders.includes(t.id) ? 'Reminder on' : 'Remind Me'}
                </button>
              ) : (
                <button className="v3-btn-solid" onClick={() => onWatch(t)}>
                  <Play size={14} fill="currentColor" />
                  {kind === 'live' ? 'Watch' : 'Replay'}
                </button>
              )}
            </span>
          </div>
        ))}
      </div>
      {tab !== 'live' && ORIGINALS.length > 0 && sport === 'All' && (
        <p className="v3-sched-note">
          Looking for documentaries?{' '}
          <button className="v3-link" onClick={() => onOriginal(ORIGINALS[0])}>
            See MSL Originals
          </button>
        </p>
      )}
    </main>
  )
}

/* ---------------- Live player view (ESPN Watch style) ---------------- */

export function WatchView({
  t,
  feed,
  multi,
  onBack,
  onSwitch,
  onMulti,
  onExitMulti,
}: {
  t: Title
  feed: number
  multi: Multiview | null
  onBack: () => void
  onSwitch: (t: Title) => void
  onMulti: (mv: Multiview) => void
  onExitMulti: () => void
}) {
  const hub = GAME_HUBS[t.id]
  const live = t.badge === 'LIVE'
  const feeds = hub?.feeds ?? ['Main Broadcast · 4K HDR', 'Alt Cam', 'Tactical Cam', "Coach's Film Room"]
  const [angle, setAngle] = useState(Math.min(feed, 3))
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(false)
  const [focus, setFocus] = useState(0)
  const base = import.meta.env.BASE_URL
  useEffect(() => {
    setAngle(Math.min(feed, 3))
    setFocus(0)
  }, [t.id, feed])

  const others = MATCHUPS.filter((x) => x.id !== t.id)
  const otherLive = others.filter((x) => x.badge === 'LIVE')
  const upcoming = others.filter((x) => x.badge !== 'LIVE')
  const cells = multi ? multi.ids.map(byId) : []
  const cellClock = (h?: (typeof GAME_HUBS)[string]) => {
    if (!h) return ''
    const per = h.period.replace('4th Quarter', 'Q4').replace('3rd Quarter', 'Q3').replace('2nd Quarter', 'Q2').replace('1st Quarter', 'Q1')
    const sc = h.a.score !== undefined ? ` · ${h.a.score}${h.b.score ? ' - ' + h.b.score : ''}` : ''
    return `${per} ${h.clock}${sc}`
  }
  const mainT = multi ? cells[focus] ?? t : t
  const mainHub = GAME_HUBS[mainT.id]
  const feedLabel = feeds[angle]
  const fanAudio = angle === 3

  return (
    <main className="v3-watch">
      <div className="v3-watch-top">
        <button className="v3-back" onClick={onBack}>
          <ArrowLeft size={18} /> Back to Hub
        </button>
        <div className="v3-watch-crumb">
          {multi ? multi.title : `${mainT.sport} · ${mainT.short}`}
        </div>
      </div>
      <div className="v3-watch-layout">
        <div className="v3-watch-main">
          <div className={`v3-stage ${multi ? `is-multi n-${cells.length}` : ''}`}>
            {multi ? (
              cells.map((c, i) => {
                const h = GAME_HUBS[c.id]
                return (
                  <button key={c.id} className={`v3-stage-cell ${i === focus ? 'is-focus' : ''}`} onClick={() => setFocus(i)} aria-label={`Focus ${c.short}`}>
                    <Art t={c} className="v3-stage-img" />
                    <span className="v3-cell-bug">
                      <span className="ott-live-dot" /> {h ? cellClock(h) : c.short}
                    </span>
                    <span className="v3-cell-name">{c.short}</span>
                    {i === focus && <span className="v3-cell-audio"><Volume2 size={13} /> Audio</span>}
                  </button>
                )
              })
            ) : (
              <>
                <Art t={t} hero className={`v3-stage-img angle-${angle}`} />
                <div className="v3-stage-shade" />
                <div className="v3-stage-bug">
                  {live ? (
                    <span className="ott-live ott-live-sm">
                      <span className="ott-live-dot" />
                      LIVE
                    </span>
                  ) : (
                    <span className="ott-chip">{t.badge === 'REPLAY' ? 'REPLAY' : t.when ?? t.badge}</span>
                  )}
                  {isSoccer(t) && (
                    <span className="v3-bug-crests">
                      <img src={`${base}images/crest-brazil-v3.png?v=3`} alt="" />
                    </span>
                  )}
                  {hub && hub.a.score !== undefined ? (
                    <span className="v3-bug-score">
                      <span>{hub.a.name}</span> <strong>{hub.a.score}</strong>
                      <span className="v3-bug-dash">-</span>
                      <strong>{hub.b.score}</strong> <span>{hub.b.name}</span>
                    </span>
                  ) : (
                    <span className="v3-bug-score">{t.short}</span>
                  )}
                  {isSoccer(t) && (
                    <span className="v3-bug-crests">
                      <img src={`${base}images/crest-argentina-v3.png?v=3`} alt="" />
                    </span>
                  )}
                  {hub && (
                    <span className="v3-bug-clock">
                      {hub.period} {hub.clock}
                    </span>
                  )}
                  {live && t.viewers && <span className="v3-bug-viewers">{t.viewers}</span>}
                </div>
                <div className="v3-stage-feed">{fanAudio ? "Coach's Film Room" : feedLabel}</div>
                <img className="v3-stage-logo" src={`${base}images/msl-logo-light.png`} alt="MSL." />
                {!playing && (
                  <button className="v3-stage-center" onClick={() => setPlaying(true)} aria-label="Play">
                    <Play size={40} fill="currentColor" />
                  </button>
                )}
              </>
            )}
          </div>

          <div className="v3-controls">
            <div className="v3-controls-left">
              <button className="v3-ctl" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Play'}>
                {playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
              </button>
              <button className="v3-ctl" onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute' : 'Mute'}>
                {muted ? <VolumeX size={22} /> : <Volume2 size={22} />}
              </button>
              {live && (
                <span className="v3-golive">
                  <span className="ott-live-dot" /> LIVE
                </span>
              )}
              <span className="v3-ctl-title">{multi ? multi.title : mainT.short}</span>
            </div>
            <div className="v3-controls-right">
              {multi ? (
                <button className="v3-btn-ghost is-on" onClick={onExitMulti}>
                  <Grid2x2 size={15} /> Exit Multiview
                </button>
              ) : (
                <button className="v3-btn-ghost" onClick={() => onMulti(MULTIVIEWS.find((m) => m.ids.includes(t.id)) ?? MULTIVIEWS[0])}>
                  <Grid2x2 size={15} /> Multiview
                </button>
              )}
              <button
                className="v3-ctl"
                aria-label="Fullscreen"
                onClick={() => {
                  const el = document.querySelector('.v3-stage') as HTMLElement | null
                  if (document.fullscreenElement) void document.exitFullscreen()
                  else void el?.requestFullscreen?.().catch(() => undefined)
                }}
              >
                <Maximize size={20} />
              </button>
            </div>
          </div>

          {!multi && (
            <div className="v3-feeds" role="tablist" aria-label="Broadcast feeds">
              {feeds.map((f, i) => (
                <button key={f} role="tab" aria-selected={angle === i} className={`v3-feed ${angle === i ? 'is-active' : ''}`} onClick={() => setAngle(i)}>
                  <span className="v3-feed-thumb">
                    <Art t={t} compact className={`feed-${i}`} />
                  </span>
                  <span>{i === 3 ? "Coach's Film Room" : f}</span>
                </button>
              ))}
              <button role="tab" aria-selected={false} className="v3-feed" onClick={() => setAngle(0)} title="Fan Audio">
                <span className="v3-feed-thumb v3-feed-fan">
                  <Radio size={20} />
                </span>
                <span>Fan Audio</span>
              </button>
            </div>
          )}

          {mainHub && (
            <div className="v3-watch-stats">
              <section className="v3-panel">
                <h3>
                  <BarChart3 size={16} /> {live ? 'Live ' : ''}Matchup Stats · {mainHub.statsTitle}
                </h3>
                <div className="ott-stats">
                  <div className="ott-stats-head">
                    <span>{mainHub.a.name}</span>
                    <span>{mainHub.b.name}</span>
                  </div>
                  {mainHub.stats.map((st) => (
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
              </section>
              <section className="v3-panel">
                <h3>
                  <Flag size={16} /> Key Plays
                </h3>
                <ol className="ott-plays">
                  {mainHub.plays.map((p, i) => (
                    <li key={p.time + p.text}>
                      <button className="ott-play" aria-label={`Watch ${p.text}`}>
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
          )}
        </div>

        <aside className="v3-side" aria-label="Other live games">
          <h3 className="v3-side-h">
            <span className="ott-live-dot" /> Other Live Games
          </h3>
          {otherLive.map((o) => {
            const h = GAME_HUBS[o.id]
            return (
              <button key={o.id} className="v3-side-item" onClick={() => onSwitch(o)}>
                <span className="v3-side-thumb">
                  <Art t={o} compact />
                  <span className="v3-side-live">LIVE</span>
                </span>
                <span className="v3-side-text">
                  <span className="v3-side-title">{o.short}</span>
                  <span className="v3-side-sub">{h ? `${h.period} ${h.clock}` : o.sport}{h?.a.score !== undefined ? ` · ${h.a.score}-${h.b.score}` : ''}</span>
                  <span className="v3-side-sub">{o.sport} · {o.viewers}</span>
                </span>
              </button>
            )
          })}
          <h3 className="v3-side-h v3-side-h2">Upcoming</h3>
          {upcoming.map((o) => (
            <button key={o.id} className="v3-side-item" onClick={() => onSwitch(o)}>
              <span className="v3-side-thumb">
                <Art t={o} compact />
              </span>
              <span className="v3-side-text">
                <span className="v3-side-title">{o.short}</span>
                <span className="v3-side-sub">{o.when ?? o.badge}</span>
                <span className="v3-side-sub">{o.sport}</span>
              </span>
            </button>
          ))}
        </aside>
      </div>
    </main>
  )
}
