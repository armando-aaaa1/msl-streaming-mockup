export type Sport =
  | 'Basketball'
  | 'Soccer'
  | 'Football'
  | 'F1 Racing'
  | 'Hockey'
  | 'Baseball'
  | 'Boxing'
  | 'MMA'

export type SportFilter = 'All Sports' | Sport

export type MatchStatus = 'LIVE' | 'UPCOMING'

export type CameraAngle =
  | 'Broadcast'
  | 'Courtside / Trackside'
  | 'Player Cam'
  | 'Tactical 3D'

export type NavSection = 'home' | 'live' | 'leagues' | 'whatif'

export interface StatLine {
  label: string
  a: string
  b: string
}

export interface ChatMessage {
  id: string
  user: string
  text: string
  time: string
  self?: boolean
}

export interface Matchup {
  id: string
  sport: Sport
  title: string
  shortTitle: string
  sideA: string
  sideB: string
  sideAShort: string
  sideBShort: string
  image: string
  status: MatchStatus
  scoreA: string
  scoreB: string
  clock: string
  viewers: string
  hype: string
  venue: string
  ticker: string
  tipOff?: string
  stats: StatLine[]
  pollA: number
  pollB: number
  hero?: boolean
}

export interface LeagueFormat {
  id: string
  title: string
  kicker: string
  summary: string
  detail: string
  image: string
  ctaSport?: Sport
}

export interface SportShowcase {
  sport: Sport
  image: string
  line: string
  launch?: boolean
}

export interface WhatIfSide {
  id: string
  label: string
}

export interface WhatIfVenue {
  id: string
  label: string
}

export interface WhatIfResult {
  sport: Sport
  sideA: string
  sideB: string
  venue: string
  image: string
  oddsA: number
  oddsB: number
  favorite: string
  narrative: string
  stats: StatLine[]
}

export interface PollState {
  a: number
  b: number
  votesA: number
  votesB: number
  voted?: 'a' | 'b'
}
