export interface StyleMeta {
  id: number
  slug: string
  name: string
  shortName: string
  studio: string
  summary: string
  preview: string
}

export const STYLES: StyleMeta[] = [
  {
    id: 1,
    slug: 'broadcast',
    name: 'Broadcast Command',
    shortName: 'Broadcast',
    studio: 'Dark sports streaming',
    summary: 'ESPN and Prime Sports energy. Live ticker, hero broadcast, carousels, What If desk.',
    preview: 'images/hero-jordan-vs-lebron.jpg',
  },
  {
    id: 2,
    slug: 'editorial',
    name: 'Swiss Editorial Magazine',
    shortName: 'Editorial',
    studio: 'Ivory and serif',
    summary: 'Sports Illustrated cover craft. Numbered index, dossier drawer, pull quotes.',
    preview: 'images/soccer-brazil70-vs-argentina22.jpg',
  },
  {
    id: 3,
    slug: 'fight-night',
    name: 'Fight Night PPV',
    shortName: 'Fight Night',
    studio: 'Black, gold, crimson',
    summary: 'Vegas tale of the tape, vertical bout sheet, countdown, Call Your Shot slip.',
    preview: 'images/boxing-ali-vs-tyson.jpg',
  },
  {
    id: 4,
    slug: 'brutalist',
    name: 'Stadium Brutalist Kinetic',
    shortName: 'Brutalist',
    studio: 'Asphalt and acid volt',
    summary: 'Anton type, thick grids, kinetic marquees, hype meter, arcade Watch Live.',
    preview: 'images/basketball-96bulls-vs-17warriors.jpg',
  },
  {
    id: 5,
    slug: 'cinema',
    name: 'Apple TV+ Spatial Glass',
    shortName: 'Cinema',
    studio: 'Ultra-minimal luxury',
    summary: 'Ambient blurred stage, frosted dock, cinema mode with floating controls.',
    preview: 'images/f1-senna-vs-verstappen.jpg',
  },
  {
    id: 6,
    slug: 'vhs',
    name: 'Retro 90s VHS Network',
    shortName: 'VHS',
    studio: 'CRT broadcast',
    summary: 'Scanlines, channel guide, VCR transport, 90s trading-card stat boxes.',
    preview: 'images/hockey-gretzky-vs-mcdavid.jpg',
  },
  {
    id: 7,
    slug: 'quant',
    name: 'Quant Telemetry Terminal',
    shortName: 'Quant',
    studio: 'Bloomberg pit wall',
    summary: 'Three-pane terminal, win-prob chart, live log, simulation sliders.',
    preview: 'images/football-07patriots-vs-20chiefs.jpg',
  },
  {
    id: 8,
    slug: 'watch-party',
    name: 'Social Watch-Party Hub',
    shortName: 'Watch Party',
    studio: 'Twitch and Discord',
    summary: 'Rooms, emoji bursts, clip toasts, live chat, hype train.',
    preview: 'images/mma-khabib-vs-gsp.jpg',
  },
  {
    id: 9,
    slug: 'vault',
    name: 'Holographic Card Vault',
    shortName: 'Vault',
    studio: '3D foil gallery',
    summary: 'Pointer-tilt chrome cards, rarity tiers, flip stats, mint a dream card.',
    preview: 'images/baseball-ruth-vs-ohtani.jpg',
  },
  {
    id: 10,
    slug: 'multiverse',
    name: 'All-Time Multiverse Bracket',
    shortName: 'Multiverse',
    studio: 'MSL navy blueprint',
    summary: 'GOAT bracket, sport constellation, inline simulation, live consensus.',
    preview: 'images/hero-jordan-vs-lebron.jpg',
  },
]

export const TALE_OF_TAPE: Record<
  string,
  { eraA: string; eraB: string; accoladeA: string; accoladeB: string; measureA: string; measureB: string }
> = {
  'jordan-lebron': {
    eraA: '1996',
    eraB: '2016',
    accoladeA: '4x Finals MVP',
    accoladeB: '4x Finals MVP',
    measureA: "6'6\" / 6'11\" reach",
    measureB: "6'9\" / 7'0\" reach",
  },
  'bulls-warriors': {
    eraA: '1996',
    eraB: '2017',
    accoladeA: '72-10 season',
    accoladeB: '67-15 season',
    measureA: 'Triangle half-court',
    measureB: 'Pace and space',
  },
  'pele-messi': {
    eraA: '1970',
    eraB: '2022',
    accoladeA: 'World Cup winner',
    accoladeB: 'World Cup winner',
    measureA: 'Joga bonito 10',
    measureB: 'Left-foot 10',
  },
  'senna-verstappen': {
    eraA: '1988',
    eraB: '2024',
    accoladeA: 'Monaco master',
    accoladeB: 'Street circuit king',
    measureA: 'MP4/4 turbo',
    measureB: 'RB20 ground effect',
  },
  'gretzky-mcdavid': {
    eraA: '1985',
    eraB: '2024',
    accoladeA: 'The Great One',
    accoladeB: 'Fastest Oilers star',
    measureA: 'Vision behind the net',
    measureB: 'Rush speed',
  },
  'ruth-ohtani': {
    eraA: '1927',
    eraB: '2024',
    accoladeA: 'Sultan of Swat',
    accoladeB: 'Two-way unicorn',
    measureA: 'Murderers Row bat',
    measureB: 'Bat and mound',
  },
  'patriots-chiefs': {
    eraA: '2007',
    eraB: '2020',
    accoladeA: '16-0 regular season',
    accoladeB: 'Super Bowl LIV',
    measureA: 'Brady rhythm',
    measureB: 'Mahomes off-platform',
  },
  'ali-tyson': {
    eraA: '1974',
    eraB: '1988',
    accoladeA: 'Rumble in the Jungle',
    accoladeB: 'Youngest heavyweight champ',
    measureA: "6'3\" / 78\" reach",
    measureB: "5'10\" / 71\" reach",
  },
  'khabib-gsp': {
    eraA: 'Peak Dagestan',
    eraB: 'Peak GSP',
    accoladeA: '29-0',
    accoladeB: 'Two-division champ',
    measureA: 'Chain wrestling',
    measureB: 'Complete toolkit',
  },
}

export const RARITY: Record<string, string> = {
  'jordan-lebron': '1 OF 1 LEGEND',
  'bulls-warriors': 'DYNASTY EDITION',
  'pele-messi': 'GOAT SERIES',
  'senna-verstappen': 'POLE POSITION',
  'gretzky-mcdavid': 'ICE FOIL',
  'ruth-ohtani': 'DIAMOND CHROME',
  'patriots-chiefs': 'DYNASTY EDITION',
  'ali-tyson': '1 OF 1 LEGEND',
  'khabib-gsp': 'GOAT SERIES',
}
