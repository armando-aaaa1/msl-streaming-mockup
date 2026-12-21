// Matrix Sports League - consumer streaming TV platform catalog.
// Every image is one of the 9 photoreal JPEGs in public/images.

export const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}?v=3`

export const IMG = {
  jordanLebron: 'hero-jordan-vs-lebron-v4.jpg',
  jordanLebronCard: 'card-jordan-vs-lebron-v4.jpg',
  bullsWarriors: 'basketball-96bulls-vs-17warriors-v3.jpg',
  aliTyson: 'boxing-ali-vs-tyson-v3.jpg',
  khabibGsp: 'mma-khabib-vs-gsp-v4.jpg',
  brazilArgentina: 'soccer-brazil70-vs-argentina22.jpg',
  patriotsChiefs: 'football-brady-vs-mahomes-v3.jpg',
  sennaVerstappen: 'f1-senna-vs-verstappen-v3.jpg',
  gretzkyMcdavid: 'hockey-gretzky-vs-mcdavid-v3.jpg',
  ruthOhtani: 'baseball-ruth-vs-ohtani-v4.jpg',
  phelpsShark: 'swimming-phelps-vs-shark-v4.jpg',
  tendulkarWarne: 'cricket-tendulkar-vs-warne-v4.jpg',
  tigerNicklaus: 'golf-tiger-vs-nicklaus-v4.jpg',
  miamiLsu: 'football-brady-vs-mahomes-v3.jpg',
} as const

export const SPORTS = [
  'Basketball',
  'Boxing',
  'MMA',
  'Formula 1',
  'Soccer',
  'Football',
  'Hockey',
  'Baseball',
] as const

export type Sport = 'Basketball' | 'Soccer' | 'Boxing' | 'Formula 1' | 'MMA' | 'Football' | 'College Football' | 'Baseball' | 'Hockey' | 'Cricket' | 'Golf' | 'Swimming'

export type Badge = 'LIVE' | 'ORIGINAL' | 'REPLAY' | 'TONIGHT' | 'TOMORROW' | 'NEW'

export interface Chapter {
  title: string
  meta: string
  duration: string
}

export interface Title {
  id: string
  kind: 'matchup' | 'original'
  title: string
  short: string
  sport: Sport
  image: string
  badge: Badge
  /** Schedule label for upcoming items, e.g. "TONIGHT 8:00 PM ET" */
  when?: string
  meta: string[]
  description: string
  longDescription: string
  viewers?: string
  scorebug?: string
  rating: string
  year: string
  duration: string
  specs: { label: string; value: string }[]
  chapters: Chapter[]
  tags: string[]
  /** Where the subject sits in the frame, for crops */
  focus?: string
}

const crew = (a: string, b: string) => `${a} and ${b}`

export const TITLES: Title[] = [
  {
    id: 'jordan-lebron',
    kind: 'matchup',
    title: 'Jordan vs. LeBron',
    short: 'Jordan vs. LeBron',
    sport: 'Basketball',
    image: IMG.jordanLebronCard,
    badge: 'LIVE',
    meta: ['LIVE NOW', '4K HDR', 'Dolby Atmos', '1.4M watching'],
    description: 'Matrix Sports League live event: Michael Jordan and the 1996 Bulls take on LeBron James and the 2013 Heat. A matchup that could never have happened, live now.',
    longDescription:
      "Michael Jordan and the 1996 Bulls face LeBron James and the 2013 Heat on a neutral floor inside the Matrix. Every possession is replayed from four angles, with live win probability and a coach's film room you can switch to at any time.",
    viewers: '1.4M watching',
    scorebug: 'Q4 2:14  ·  JORDAN 104 - LEBRON 101',
    rating: 'TV-PG',
    year: '1996 vs 2013',
    duration: 'Live',
    specs: [
      { label: 'Venue', value: 'MSL Arena, neutral floor' },
      { label: 'Era', value: "Jordan '96 Bulls vs. LeBron '13 Heat" },
      { label: 'Format', value: 'Single live event' },
      { label: 'Broadcast crew', value: crew('Marv Albert', 'Reggie Miller') },
    ],
    chapters: [
      { title: 'Game 1: Jordan sets the tone', meta: 'Bulls win 104-99', duration: '2h 14m' },
      { title: 'Game 2: LeBron answers in overtime', meta: 'Cavs win 112-108', duration: '2h 31m' },
      { title: 'Game 3: The defensive clinic', meta: 'Bulls win 96-88', duration: '2h 09m' },
      { title: 'Game 4: LeBron triple-double', meta: 'Cavs win 118-110', duration: '2h 22m' },
      { title: 'Game 5: Jordan takes over late', meta: 'Bulls win 101-97', duration: '2h 18m' },
      { title: 'Game 6: Series tied at three', meta: 'Cavs win 109-103', duration: '2h 20m' },
      { title: 'Game 7: Live now', meta: 'Q4 2:14, Jordan 104 - LeBron 101', duration: 'Live' },
    ],
    tags: ['Basketball', 'NBA Legends', 'Live'],
  },
  {
    id: 'ali-tyson',
    kind: 'matchup',
    title: 'Ali vs. Tyson: The Greatest Fight',
    short: 'Ali vs. Tyson',
    sport: 'Boxing',
    image: IMG.aliTyson,
    badge: 'LIVE',
    meta: ['LIVE NOW', '4K HDR', 'Dolby Atmos', '980K watching'],
    description: "Prime Ali's footwork against prime Tyson's power. Twelve rounds, ringside in 4K.",
    longDescription:
      "Muhammad Ali at his 1974 peak steps into the ring with Mike Tyson at his 1988 peak. Ali's movement and reach meet Tyson's pressure and power in a 12-round heavyweight fight with ringside, corner and overhead camera angles.",
    viewers: '980K watching',
    scorebug: 'RD 9  1:42  ·  ALI vs TYSON',
    rating: 'TV-14',
    year: '1974 vs 1988',
    duration: 'Live',
    specs: [
      { label: 'Venue', value: 'Madison Square Garden, rebuilt' },
      { label: 'Era', value: "Ali '74 vs. Tyson '88" },
      { label: 'Format', value: '12 rounds, heavyweight' },
      { label: 'Broadcast crew', value: crew('Jim Lampley', 'Larry Merchant') },
    ],
    chapters: [
      { title: 'Rounds 1-3: Feeling out', meta: 'Ali wins on movement', duration: '14m' },
      { title: 'Rounds 4-6: Tyson cuts the ring', meta: 'Even on the cards', duration: '15m' },
      { title: 'Rounds 7-8: Ali hurt, Ali recovers', meta: 'Swing rounds', duration: '11m' },
      { title: 'Round 9: Live now', meta: 'RD 9, 1:42', duration: 'Live' },
    ],
    tags: ['Boxing', 'Heavyweight', 'Live'],
  },
  {
    id: 'senna-verstappen',
    kind: 'matchup',
    title: 'Senna vs. Verstappen: Monaco',
    short: 'Senna vs. Verstappen',
    sport: 'Formula 1',
    image: IMG.sennaVerstappen,
    badge: 'LIVE',
    meta: ['LIVE NOW', '4K HDR', 'Dolby Atmos', '760K watching'],
    description: 'Senna in the McLaren MP4/4 against Verstappen in the RB19, wheel to wheel through the streets of Monaco.',
    longDescription:
      'The greatest qualifier of all time against the most dominant modern champion. Ayrton Senna and Max Verstappen race 78 laps through the streets of Monaco, with onboard cameras, a timing tower and team radio.',
    viewers: '760K watching',
    scorebug: 'LAP 58/78  ·  SENNA P1  ·  VER +0.4s',
    rating: 'TV-PG',
    year: '1988 vs 2023',
    duration: 'Live',
    specs: [
      { label: 'Venue', value: 'Circuit de Monaco' },
      { label: 'Era', value: "Senna '88 MP4/4 vs. Verstappen '23 RB19" },
      { label: 'Format', value: '78 laps, era-balanced cars' },
      { label: 'Broadcast crew', value: crew('David Croft', 'Martin Brundle') },
    ],
    chapters: [
      { title: 'Qualifying: Senna on pole by 0.08s', meta: 'Saturday', duration: '48m' },
      { title: 'Laps 1-20: Verstappen takes the lead', meta: 'Undercut works', duration: '32m' },
      { title: 'Laps 21-57: A one-second gap', meta: 'Senna closes', duration: '58m' },
      { title: 'Lap 58: Live now', meta: 'Senna P1, Ver +0.4s', duration: 'Live' },
    ],
    tags: ['Formula 1', 'Monaco', 'Live'],
  },
  {
    id: 'bulls-warriors',
    kind: 'matchup',
    title: "'96 Bulls vs. '17 Warriors",
    short: "'96 Bulls vs. '17 Warriors",
    sport: 'Basketball',
    image: IMG.bullsWarriors,
    badge: 'LIVE',
    meta: ['LIVE NOW', '4K HDR', 'Dolby Atmos', '1.1M watching'],
    description: 'The 72-win Bulls meet the 73-win Warriors. Two record-setting teams, one floor.',
    longDescription:
      "Jordan, Pippen and Rodman against Curry, Durant, Thompson and Green. The 1996 Bulls and 2017 Warriors play a best-of-7 series to decide the greatest team ever assembled.",
    viewers: '1.1M watching',
    scorebug: 'Q3 4:12  ·  BULLS 82 - WARRIORS 79',
    rating: 'TV-PG',
    year: '1996 vs 2017',
    duration: 'Live',
    specs: [
      { label: 'Venue', value: 'United Center, reconstructed 1996 floor' },
      { label: 'Era', value: "1996 Bulls vs. 2017 Warriors" },
      { label: 'Format', value: 'Best of 7, Game 4' },
      { label: 'Broadcast crew', value: crew('Mike Breen', 'Doris Burke') },
    ],
    chapters: [
      { title: 'Game 1: Warriors shoot 21 threes', meta: 'Warriors win 121-114', duration: '2h 16m' },
      { title: 'Game 2: Rodman owns the glass', meta: 'Bulls win 99-92', duration: '2h 11m' },
      { title: 'Game 3: Curry goes for 44', meta: 'Warriors win 117-109', duration: '2h 19m' },
      { title: 'Game 4: Live now', meta: 'Q3 4:12, Bulls 82 - Warriors 79', duration: 'Live' },
    ],
    tags: ['Basketball', 'Greatest Teams', 'Live'],
  },
  {
    id: 'khabib-gsp',
    kind: 'matchup',
    title: 'Khabib vs. GSP',
    short: 'Khabib vs. GSP',
    sport: 'MMA',
    image: IMG.khabibGsp,
    badge: 'LIVE',
    meta: ['LIVE NOW', '4K HDR', 'Dolby Atmos', '540K watching'],
    description: 'Undefeated Khabib Nurmagomedov meets Georges St-Pierre, the most complete fighter of his era.',
    longDescription:
      'Two unbeaten champions from different generations. Khabib Nurmagomedov and Georges St-Pierre fight five rounds at welterweight, with cage-level and overhead angles.',
    viewers: '540K watching',
    scorebug: 'RD 3  2:37  ·  KHABIB vs GSP',
    rating: 'TV-14',
    year: '2020 vs 2013',
    duration: 'Live',
    specs: [
      { label: 'Venue', value: 'T-Mobile Arena, Las Vegas' },
      { label: 'Era', value: "Khabib '20 vs. GSP '13" },
      { label: 'Format', value: '5 rounds, welterweight' },
      { label: 'Broadcast crew', value: crew('Jon Anik', 'Daniel Cormier') },
    ],
    chapters: [
      { title: 'Round 1: Khabib presses forward', meta: 'Khabib 10-9', duration: '6m' },
      { title: 'Round 2: GSP finds the jab', meta: 'GSP 10-9', duration: '6m' },
      { title: 'Round 3: Live now', meta: 'RD 3, 2:37', duration: 'Live' },
    ],
    tags: ['MMA', 'Welterweight', 'Live'],
  },
  {
    id: 'brazil-argentina',
    kind: 'matchup',
    title: 'All-Time Brazil vs. All-Time Argentina',
    short: 'All-Time Brazil vs. All-Time Argentina',
    sport: 'Soccer',
    image: IMG.brazilArgentina,
    badge: 'LIVE',
    meta: ['LIVE NOW', '4K HDR', 'Dolby Atmos', '1.6M watching'],
    description: 'Pelé and the 1970 Brazil side face Messi and the 2022 world champions in the World Cup of Eras final.',
    longDescription:
      'The team many call the greatest ever against the side that won Qatar 2022. Pelé, Jairzinho and Carlos Alberto face Messi, Di María and Álvarez over 90 minutes plus extra time if needed.',
    viewers: '1.6M watching',
    scorebug: "78'  ·  BRA 2 - ARG 2",
    rating: 'TV-PG',
    year: '1970 vs 2022',
    duration: 'Live',
    specs: [
      { label: 'Venue', value: 'Estadio Azteca, neutral final' },
      { label: 'Era', value: "Brazil '70 vs. Argentina '22" },
      { label: 'Format', value: 'World Cup of Eras final' },
      { label: 'Broadcast crew', value: crew('Ian Darke', 'Stuart Holden') },
    ],
    chapters: [
      { title: 'First half: Jairzinho opens the scoring', meta: "Brazil '70 1 - 0", duration: '47m' },
      { title: 'Second half: Messi levels, then both score again', meta: '2 - 2', duration: '30m' },
      { title: "78th minute: Live now", meta: "78'", duration: 'Live' },
    ],
    tags: ['Soccer', 'World Cup', 'Live'],
  },
  {
    id: 'patriots-chiefs',
    kind: 'matchup',
    title: 'Prime Brady vs. Prime Mahomes',
    short: 'Prime Brady vs. Prime Mahomes',
    sport: 'Football',
    image: IMG.patriotsChiefs,
    badge: 'TONIGHT',
    when: 'TONIGHT 8:00 PM ET',
    meta: ['TONIGHT 8:00 PM ET', '4K HDR', 'Dolby Atmos'],
    description: 'Prime Tom Brady and the 2007 Patriots take on prime Patrick Mahomes and the 2022 Chiefs. The NFL\'s biggest debate, live in the Matrix.',
    longDescription:
      'Prime Brady, Moss and the record-breaking 2007 Patriots offense against prime Mahomes, Kelce and the 2022 Chiefs. Kickoff tonight at 8:00 PM ET with the all-22 film room angle.',
    rating: 'TV-PG',
    year: '2007 vs 2022',
    duration: '3h 10m',
    specs: [
      { label: 'Venue', value: 'NFL stadium, day game' },
      { label: 'Era', value: "Prime Brady · '07 Patriots vs. Prime Mahomes · '22 Chiefs" },
      { label: 'Format', value: 'Single game, Super Bowl rules' },
      { label: 'Broadcast crew', value: crew('Al Michaels', 'Kirk Herbstreit') },
    ],
    chapters: [
      { title: 'Pregame: Brady vs. Mahomes', meta: 'Starts 7:30 PM ET', duration: '30m' },
      { title: 'Kickoff', meta: 'Tonight 8:00 PM ET', duration: '3h 10m' },
    ],
    tags: ['Football', 'NFL Legends', 'Brady vs. Mahomes', 'Tonight'],
  },
  {
    id: 'gretzky-mcdavid',
    kind: 'matchup',
    title: 'Gretzky vs. McDavid',
    short: 'Gretzky vs. McDavid',
    sport: 'Hockey',
    image: IMG.gretzkyMcdavid,
    badge: 'LIVE',
    meta: ['LIVE NOW', '4K HDR', 'Dolby Atmos', '610K watching'],
    description: 'The Great One and the fastest skater of his generation, tied 4-4 in the third period.',
    longDescription:
      "Wayne Gretzky and the 1987 Oilers face Connor McDavid and the 2024 Oilers in a best-of-7 series. Game 5 is tied 4-4 in the third period.",
    viewers: '610K watching',
    scorebug: '3RD 6:10  ·  GRETZKY 4 - MCDAVID 4',
    rating: 'TV-PG',
    year: '1987 vs 2024',
    duration: 'Live',
    specs: [
      { label: 'Venue', value: 'Northlands Coliseum, rebuilt' },
      { label: 'Era', value: "Gretzky '87 Oilers vs. McDavid '24 Oilers" },
      { label: 'Format', value: 'Best of 7, Game 5' },
      { label: 'Broadcast crew', value: crew('Kenny Albert', 'Eddie Olczyk') },
    ],
    chapters: [
      { title: 'First period: Four goals', meta: '2 - 2', duration: '42m' },
      { title: 'Second period: McDavid breakaway', meta: '4 - 4', duration: '44m' },
      { title: 'Third period: Live now', meta: '3RD 6:10', duration: 'Live' },
    ],
    tags: ['Hockey', 'Oilers', 'Live'],
  },
  {
    id: 'ruth-ohtani',
    kind: 'matchup',
    title: 'Ruth vs. Ohtani: Home Run Derby',
    short: 'Ruth vs. Ohtani',
    sport: 'Baseball',
    image: IMG.ruthOhtani,
    badge: 'TOMORROW',
    when: 'TOMORROW 7:30 PM ET',
    meta: ['TOMORROW 7:30 PM ET', '4K HDR', 'Dolby Atmos'],
    description: 'Babe Ruth and Shohei Ohtani face off as both hitter and pitcher in a nine-inning showdown.',
    longDescription:
      'Two two-way stars from a century apart. Babe Ruth and Shohei Ohtani each pitch and hit in a nine-inning game, followed by a home run derby.',
    rating: 'TV-G',
    year: '1927 vs 2023',
    duration: '2h 50m',
    specs: [
      { label: 'Venue', value: 'Yankee Stadium, 1927 and today' },
      { label: 'Era', value: "Ruth '27 Yankees vs. Ohtani '23 Angels" },
      { label: 'Format', value: '9 innings, then home run derby' },
      { label: 'Broadcast crew', value: crew('Joe Buck', 'John Smoltz') },
    ],
    chapters: [
      { title: 'Pregame: Two-way legends', meta: 'Tomorrow 7:00 PM ET', duration: '30m' },
      { title: 'First pitch', meta: 'Tomorrow 7:30 PM ET', duration: '2h 50m' },
    ],
    tags: ['Baseball', 'Home Run Derby', 'Tomorrow'],
  },
  {
    id: 'phelps-shark',
    kind: 'matchup',
    title: 'Michael Phelps vs. Great White Shark',
    short: 'Phelps vs. Great White',
    sport: 'Swimming',
    image: IMG.phelpsShark,
    badge: 'LIVE',
    scorebug: '50M · SHARK +0.2s',
    viewers: '1.1M watching',
    meta: ['LIVE', '1.1M watching', '4K HDR', 'Dolby Atmos'],
    description: '23-time Olympic gold medalist Michael Phelps races a Great White Shark head-to-head in a 100m open-lane sprint.',
    longDescription: 'Humanity vs. nature in the ultimate aquatic showdown. Prime Michael Phelps goes stroke-for-stroke beside a Great White Shark in a split-lane 100m sprint with live underwater telemetry.',
    rating: 'TV-G',
    year: 'Man vs. Nature',
    duration: 'Live',
    specs: [
      { label: 'Venue', value: 'Open-Lane Ocean Arena' },
      { label: 'Format', value: '100m Freestyle Head-to-Head' },
      { label: 'Broadcast crew', value: crew('Rowdy Gaines', 'Dan Hicks') },
    ],
    chapters: [{ title: '100m Sprint · Live', meta: 'In progress', duration: 'Live' }],
    tags: ['Swimming', 'Man vs. Nature', 'Live'],
  },
  {
    id: 'tendulkar-warne',
    kind: 'matchup',
    title: 'Tendulkar vs. Shane Warne',
    short: 'Tendulkar vs. Warne',
    sport: 'Cricket',
    image: IMG.tendulkarWarne,
    badge: 'LIVE',
    scorebug: 'OV 44.2 · IND 268/4',
    viewers: '2.1M watching',
    meta: ['LIVE', '2.1M watching', '4K HDR', 'Dolby Atmos'],
    description: 'Sachin Tendulkar at the crease against Shane Warne in front of 95,000 at the Melbourne Cricket Ground.',
    longDescription: 'The greatest batter-vs-bowler duel in international cricket history, reimagined at peak 1998 form under late-afternoon Melbourne skies.',
    rating: 'TV-G',
    year: '1998 Peak',
    duration: 'Live',
    specs: [
      { label: 'Venue', value: 'Melbourne Cricket Ground' },
      { label: 'Format', value: '50-Over International Exhibition' },
      { label: 'Broadcast crew', value: crew('Harsha Bhogle', 'Ricky Ponting') },
    ],
    chapters: [{ title: '1st Innings · Over 45', meta: 'In progress', duration: 'Live' }],
    tags: ['Cricket', 'International', 'Live'],
  },
  {
    id: 'miami-lsu',
    kind: 'matchup',
    title: "'01 Miami vs. '19 LSU",
    short: "'01 Miami vs. '19 LSU",
    sport: 'College Football',
    image: IMG.miamiLsu,
    badge: 'LIVE',
    scorebug: 'Q3 4:18 · MIA 28 - LSU 24',
    viewers: '940K watching',
    meta: ['LIVE', '940K watching', '4K HDR', 'Dolby Atmos'],
    description: 'The two most loaded rosters in college football history collide in a neutral-site national title showdown.',
    longDescription: 'Ed Reed, Andre Johnson, and the 2001 Miami Hurricanes defense square off against Joe Burrow, Ja\'Marr Chase, Justin Jefferson, and the 2019 LSU offense.',
    rating: 'TV-PG',
    year: '2001 vs 2019',
    duration: 'Live',
    specs: [
      { label: 'Venue', value: 'Rose Bowl, Pasadena' },
      { label: 'Format', value: 'All-Time College Football Championship' },
      { label: 'Broadcast crew', value: crew('Chris Fowler', 'Kirk Herbstreit') },
    ],
    chapters: [{ title: '3rd Quarter · Live', meta: 'In progress', duration: 'Live' }],
    tags: ['College Football', 'All-Time Teams', 'Live'],
  },
  {
    id: 'tiger-nicklaus',
    kind: 'matchup',
    title: "Tiger '00 vs. Nicklaus '72",
    short: "Tiger '00 vs. Nicklaus '72",
    sport: 'Golf',
    image: IMG.tigerNicklaus,
    badge: 'LIVE',
    scorebug: 'HOLE 16 · TIGER -14 · JACK -13',
    viewers: '890K watching',
    meta: ['LIVE', '890K watching', '4K HDR', 'Dolby Atmos'],
    description: 'Sunday red 2000 Tiger Woods and peak 1972 Jack Nicklaus head down Amen Corner separated by a single stroke.',
    longDescription: 'An 18-hole Sunday match at Augusta between the two greatest champions golf has ever seen, both in their absolute prime.',
    rating: 'TV-G',
    year: '2000 vs 1972',
    duration: 'Live',
    specs: [
      { label: 'Venue', value: 'Augusta, Sunday Back Nine' },
      { label: 'Format', value: '18-Hole Stroke Play Duel' },
      { label: 'Broadcast crew', value: crew('Jim Nantz', 'Nick Faldo') },
    ],
    chapters: [{ title: 'Back Nine · Hole 16', meta: 'In progress', duration: 'Live' }],
    tags: ['Golf', 'Cross-Era', 'Live'],
  },
  // MSL Originals
  {
    id: 'orig-reborn',
    kind: 'original',
    title: 'Where Legends Are Reborn',
    short: 'Where Legends Are Reborn',
    sport: 'Basketball',
    image: IMG.jordanLebron,
    badge: 'ORIGINAL',
    meta: ['MSL ORIGINAL', 'Series', '6 Episodes', '4K HDR'],
    description: 'The inside story of how the Matrix was built, and what happened when legends from every era finally met.',
    longDescription:
      'A six-part docuseries following the first season of Matrix Sports League, from the earliest tests to the night Jordan and LeBron first shared a floor. Interviews with athletes, coaches and the engineers behind the platform.',
    rating: 'TV-14',
    year: '2029',
    duration: '6 episodes',
    specs: [
      { label: 'Type', value: 'Docuseries' },
      { label: 'Season', value: 'Season 1, 6 episodes' },
      { label: 'Format', value: 'Episodes 48-55 min' },
      { label: 'Narrated by', value: 'Samuel L. Jackson' },
    ],
    chapters: [
      { title: 'Episode 1: The Idea', meta: 'Can eras be compared?', duration: '52m' },
      { title: 'Episode 2: Building the Floor', meta: 'First tests', duration: '49m' },
      { title: 'Episode 3: The Legends Arrive', meta: 'Training camp', duration: '55m' },
      { title: 'Episode 4: Opening Night', meta: 'The first broadcast', duration: '51m' },
      { title: 'Episode 5: Pressure', meta: 'Behind the scenes', duration: '48m' },
      { title: 'Episode 6: Game 7', meta: 'Season finale', duration: '58m' },
    ],
    tags: ['Original', 'Docuseries', 'Basketball'],
  },
  {
    id: 'orig-fight-camp',
    kind: 'original',
    title: 'Fight Camp: Ali & Tyson',
    short: 'Fight Camp: Ali & Tyson',
    sport: 'Boxing',
    image: IMG.aliTyson,
    badge: 'ORIGINAL',
    meta: ['MSL ORIGINAL', 'Series', '4 Episodes', '4K HDR'],
    description: 'Eight weeks inside both camps before the most anticipated heavyweight fight ever staged.',
    longDescription:
      'Cameras follow Muhammad Ali and Mike Tyson through sparring, weight cuts and media days in the eight weeks before they meet in the ring.',
    rating: 'TV-14',
    year: '2029',
    duration: '4 episodes',
    specs: [
      { label: 'Type', value: 'Fight camp docuseries' },
      { label: 'Season', value: 'Season 2, 4 episodes' },
      { label: 'Format', value: 'Episodes 40-45 min' },
      { label: 'Narrated by', value: 'Liev Schreiber' },
    ],
    chapters: [
      { title: 'Episode 1: Two Camps', meta: 'Week 1', duration: '44m' },
      { title: 'Episode 2: The Sparring', meta: 'Weeks 2-4', duration: '42m' },
      { title: 'Episode 3: Mind Games', meta: 'Weeks 5-7', duration: '41m' },
      { title: 'Episode 4: Fight Week', meta: 'Week 8', duration: '45m' },
    ],
    tags: ['Original', 'Boxing', 'Docuseries'],
  },
  {
    id: 'orig-film-room',
    kind: 'original',
    title: "The Film Room: Jordan's Last Shot",
    short: 'The Film Room',
    sport: 'Basketball',
    image: IMG.bullsWarriors,
    badge: 'NEW',
    meta: ['MSL ORIGINAL', 'Film Room', 'Weekly', '4K HDR'],
    description: 'Coaches and analysts break down the biggest plays of the week, frame by frame.',
    longDescription:
      "Each week, championship coaches step into the film room to break down the plays that decided the week's biggest Matrix matchups, with telestration and player audio.",
    rating: 'TV-PG',
    year: '2030',
    duration: '32m',
    specs: [
      { label: 'Type', value: 'Film-room breakdown' },
      { label: 'Season', value: 'Season 3, weekly' },
      { label: 'Format', value: 'Episodes 28-35 min' },
      { label: 'Hosted by', value: 'Steve Kerr and JJ Redick' },
    ],
    chapters: [
      { title: 'Episode 12: The Bulls defense vs. five-out spacing', meta: 'This week', duration: '32m' },
      { title: 'Episode 11: How LeBron attacks the post', meta: 'Last week', duration: '30m' },
      { title: 'Episode 10: Rodman and the offensive rebound', meta: '2 weeks ago', duration: '29m' },
    ],
    tags: ['Original', 'Film Room', 'Basketball'],
  },
  {
    id: 'orig-monaco',
    kind: 'original',
    title: 'Monaco: The Lap',
    short: 'Monaco: The Lap',
    sport: 'Formula 1',
    image: IMG.sennaVerstappen,
    badge: 'ORIGINAL',
    meta: ['MSL ORIGINAL', 'Documentary', '1h 24m', '4K HDR'],
    description: 'Senna and Verstappen each walk through one perfect lap of Monaco, corner by corner.',
    longDescription:
      'A feature documentary on the most demanding lap in racing. Senna and Verstappen explain their lines, braking points and the small differences between their cars.',
    rating: 'TV-PG',
    year: '2029',
    duration: '1h 24m',
    specs: [
      { label: 'Type', value: 'Feature documentary' },
      { label: 'Season', value: 'Standalone' },
      { label: 'Format', value: '1h 24m' },
      { label: 'Narrated by', value: 'Keanu Reeves' },
    ],
    chapters: [
      { title: 'Part 1: Sainte Devote to Casino', meta: 'Sector 1', duration: '26m' },
      { title: 'Part 2: The Tunnel', meta: 'Sector 2', duration: '29m' },
      { title: 'Part 3: The Swimming Pool to the Line', meta: 'Sector 3', duration: '29m' },
    ],
    tags: ['Original', 'Formula 1', 'Documentary'],
  },
  {
    id: 'orig-world-cup',
    kind: 'original',
    title: 'Kings of the Beautiful Game',
    short: 'Kings of the Beautiful Game',
    sport: 'Soccer',
    image: IMG.brazilArgentina,
    badge: 'ORIGINAL',
    meta: ['MSL ORIGINAL', 'Series', '5 Episodes', '4K HDR'],
    description: 'Pelé and Messi look back on their careers and ahead to the World Cup of Eras final.',
    longDescription:
      'A five-part series with Pelé and Lionel Messi, tracing two careers 50 years apart and the road to the final between 1970 Brazil and 2022 Argentina.',
    rating: 'TV-PG',
    year: '2030',
    duration: '5 episodes',
    specs: [
      { label: 'Type', value: 'Docuseries' },
      { label: 'Season', value: 'Season 1, 5 episodes' },
      { label: 'Format', value: 'Episodes 45 min' },
      { label: 'Narrated by', value: 'Pelé and Lionel Messi' },
    ],
    chapters: [
      { title: 'Episode 1: Santos and Rosario', meta: 'Beginnings', duration: '45m' },
      { title: 'Episode 2: Mexico 1970', meta: 'Brazil', duration: '46m' },
      { title: 'Episode 3: Qatar 2022', meta: 'Argentina', duration: '47m' },
      { title: 'Episode 4: The Long Wait', meta: 'Build-up', duration: '44m' },
      { title: 'Episode 5: The Final', meta: 'Finale', duration: '50m' },
    ],
    tags: ['Original', 'Soccer', 'Docuseries'],
  },
  {
    id: 'orig-dynasties',
    kind: 'original',
    title: 'Dynasties: Brady and Mahomes',
    short: 'Dynasties',
    sport: 'Football',
    image: IMG.patriotsChiefs,
    badge: 'ORIGINAL',
    meta: ['MSL ORIGINAL', 'Series', '4 Episodes', '4K HDR'],
    description: 'Two quarterbacks, two dynasties, and the game that puts them on the same field.',
    longDescription:
      'How the Patriots and Chiefs built their dynasties, told through the coaches and teammates who were there, leading up to the Matrix matchup.',
    rating: 'TV-PG',
    year: '2029',
    duration: '4 episodes',
    specs: [
      { label: 'Type', value: 'Docuseries' },
      { label: 'Season', value: 'Season 1, 4 episodes' },
      { label: 'Format', value: 'Episodes 50 min' },
      { label: 'Narrated by', value: 'Tom Brady and Patrick Mahomes' },
    ],
    chapters: [
      { title: 'Episode 1: The Sixth Round', meta: 'Brady', duration: '50m' },
      { title: 'Episode 2: The Heir', meta: 'Mahomes', duration: '49m' },
      { title: 'Episode 3: Building Around a Star', meta: 'Front offices', duration: '51m' },
      { title: 'Episode 4: Same Field', meta: 'Finale', duration: '53m' },
    ],
    tags: ['Original', 'Football', 'Docuseries'],
  },
  {
    id: 'orig-ice',
    kind: 'original',
    title: 'Ice: Gretzky to McDavid',
    short: 'Ice',
    sport: 'Hockey',
    image: IMG.gretzkyMcdavid,
    badge: 'ORIGINAL',
    meta: ['MSL ORIGINAL', 'Series', '3 Episodes', '4K HDR'],
    description: 'The story of the Edmonton Oilers across two golden eras.',
    longDescription:
      'From the 1980s Oilers dynasty to McDavid, a three-part series on how one franchise produced two of the greatest players in hockey history.',
    rating: 'TV-PG',
    year: '2030',
    duration: '3 episodes',
    specs: [
      { label: 'Type', value: 'Docuseries' },
      { label: 'Season', value: 'Season 1, 3 episodes' },
      { label: 'Format', value: 'Episodes 46 min' },
      { label: 'Narrated by', value: 'Wayne Gretzky' },
    ],
    chapters: [
      { title: 'Episode 1: The Boys on the Bus', meta: '1980s', duration: '46m' },
      { title: 'Episode 2: The Drought', meta: '1990s-2010s', duration: '45m' },
      { title: 'Episode 3: Connor', meta: 'Today', duration: '48m' },
    ],
    tags: ['Original', 'Hockey', 'Docuseries'],
  },
  {
    id: 'orig-octagon',
    kind: 'original',
    title: 'Undefeated: Inside the Octagon',
    short: 'Undefeated',
    sport: 'MMA',
    image: IMG.khabibGsp,
    badge: 'ORIGINAL',
    meta: ['MSL ORIGINAL', 'Series', '4 Episodes', '4K HDR'],
    description: 'Khabib and GSP open their training camps ahead of a fight neither has ever lost.',
    longDescription:
      'Two undefeated champions prepare for the fight of their lives. Access to both camps, their coaches and the families behind them.',
    rating: 'TV-14',
    year: '2030',
    duration: '4 episodes',
    specs: [
      { label: 'Type', value: 'Fight camp docuseries' },
      { label: 'Season', value: 'Season 1, 4 episodes' },
      { label: 'Format', value: 'Episodes 42 min' },
      { label: 'Narrated by', value: 'Jon Anik' },
    ],
    chapters: [
      { title: 'Episode 1: Dagestan', meta: 'Khabib', duration: '42m' },
      { title: 'Episode 2: Montreal', meta: 'GSP', duration: '41m' },
      { title: 'Episode 3: Game Plans', meta: 'Coaches', duration: '43m' },
      { title: 'Episode 4: Weigh-In', meta: 'Fight week', duration: '44m' },
    ],
    tags: ['Original', 'MMA', 'Docuseries'],
  },
  {
    id: 'orig-century',
    kind: 'original',
    title: 'A Century of Sluggers',
    short: 'A Century of Sluggers',
    sport: 'Baseball',
    image: IMG.ruthOhtani,
    badge: 'ORIGINAL',
    meta: ['MSL ORIGINAL', 'Documentary', '1h 12m', '4K HDR'],
    description: 'From Babe Ruth to Shohei Ohtani, how the two-way player changed baseball twice.',
    longDescription:
      'A feature documentary on the century between Ruth and Ohtani, and why the two-way star disappeared and then came back.',
    rating: 'TV-G',
    year: '2029',
    duration: '1h 12m',
    specs: [
      { label: 'Type', value: 'Feature documentary' },
      { label: 'Season', value: 'Standalone' },
      { label: 'Format', value: '1h 12m' },
      { label: 'Narrated by', value: 'Ken Burns' },
    ],
    chapters: [
      { title: 'Part 1: The Babe', meta: '1914-1935', duration: '24m' },
      { title: 'Part 2: The Split', meta: 'Why two-way players vanished', duration: '23m' },
      { title: 'Part 3: Shohei', meta: 'Today', duration: '25m' },
    ],
    tags: ['Original', 'Baseball', 'Documentary'],
  },
]

export const byId = (id: string) => TITLES.find((t) => t.id === id)!

export const MATCHUPS = TITLES.filter((t) => t.kind === 'matchup')
export const ORIGINALS = TITLES.filter((t) => t.kind === 'original')
const LIVE_ORDER = [
  'jordan-lebron',
  'brazil-argentina',
  'ali-tyson',
  'senna-verstappen',
  'bulls-warriors',
  'gretzky-mcdavid',
  'khabib-gsp',
]
export const LIVE = LIVE_ORDER.map(byId)

export const HERO_IDS = ['jordan-lebron', 'brazil-argentina', 'ali-tyson', 'senna-verstappen', 'patriots-chiefs']

export interface ContinueItem {
  id: string
  progress: number
  label: string
}

export const CONTINUE: ContinueItem[] = [
  { id: 'patriots-chiefs', progress: 30, label: 'Pre-game · kicks off 8:00 PM ET' },
  { id: 'orig-fight-camp', progress: 38, label: 'Episode 2 · 26m left' },
  { id: 'khabib-gsp', progress: 52, label: 'RD 3 2:37 · 14m left' },
  { id: 'orig-monaco', progress: 81, label: '16m left' },
  { id: 'gretzky-mcdavid', progress: 73, label: '3RD 6:10 · 19m left' },
  { id: 'orig-world-cup', progress: 22, label: 'Episode 1 · 35m left' },
  { id: 'brazil-argentina', progress: 86, label: "78' · 12m left" },
]

export const TOP10 = [
  'jordan-lebron',
  'brazil-argentina',
  'ali-tyson',
  'patriots-chiefs',
  'senna-verstappen',
  'orig-reborn',
  'gretzky-mcdavid',
  'khabib-gsp',
  'patriots-chiefs',
  'ruth-ohtani',
]

export interface ScheduleItem {
  id: string
  label: string
  live: boolean
  channel: string
}

export const SCHEDULE: ScheduleItem[] = [
  { id: 'jordan-lebron', label: 'LIVE', live: true, channel: 'MSL 1' },
  { id: 'ali-tyson', label: 'LIVE', live: true, channel: 'MSL Fight' },
  { id: 'senna-verstappen', label: 'LIVE', live: true, channel: 'MSL Motor' },
  { id: 'patriots-chiefs', label: 'TONIGHT 8:00 PM ET', live: false, channel: 'MSL 1' },
  { id: 'orig-film-room', label: 'TONIGHT 10:30 PM ET', live: false, channel: 'MSL Originals' },
  { id: 'ruth-ohtani', label: 'TOMORROW 7:30 PM ET', live: false, channel: 'MSL 2' },
  { id: 'orig-dynasties', label: 'WED 9:00 PM ET', live: false, channel: 'MSL Originals' },
]

export const UPCOMING: ScheduleItem[] = [
  { id: 'patriots-chiefs', label: 'TONIGHT 8:00 PM ET', live: false, channel: 'MSL 1' },
  { id: 'orig-film-room', label: 'TONIGHT 10:30 PM ET', live: false, channel: 'MSL Originals' },
  { id: 'ruth-ohtani', label: 'TOMORROW 7:30 PM ET', live: false, channel: 'MSL 2' },
  { id: 'orig-dynasties', label: 'WED 9:00 PM ET', live: false, channel: 'MSL Originals' },
  { id: 'orig-century', label: 'THU 8:00 PM ET', live: false, channel: 'MSL Originals' },
  { id: 'orig-ice', label: 'FRI 7:00 PM ET', live: false, channel: 'MSL Originals' },
]

/* ---------------- Game Hub (ESPN+ / NBA App style) data ---------------- */

export interface HubSide {
  name: string
  sub: string
  score?: string
}

export interface HubStat {
  label: string
  a: string
  b: string
  /** 0-100 share for side A, drives the comparison bar */
  aShare: number
}

export interface HubPlay {
  time: string
  text: string
  tag?: string
}

export interface GameHub {
  a: HubSide
  b: HubSide
  clock: string
  period: string
  statsTitle: string
  stats: HubStat[]
  plays: HubPlay[]
  /** Sport-specific names for the 4 broadcast feeds */
  feeds: [string, string, string, string]
}

const share = (a: number, b: number) => Math.round((a / (a + b)) * 100)

export const GAME_HUBS: Record<string, GameHub> = {
  'jordan-lebron': {
    a: { name: 'Jordan', sub: "'96 Bulls", score: '104' },
    b: { name: 'LeBron', sub: "'13 Heat", score: '101' },
    clock: '2:14',
    period: '4th Quarter',
    statsTitle: 'Team Stats',
    stats: [
      { label: 'Points', a: '104', b: '101', aShare: share(104, 101) },
      { label: 'FG%', a: '51.2%', b: '47.8%', aShare: share(51.2, 47.8) },
      { label: '3PT%', a: '33.3%', b: '41.7%', aShare: share(33.3, 41.7) },
      { label: 'Rebounds', a: '44', b: '38', aShare: share(44, 38) },
      { label: 'Assists', a: '27', b: '24', aShare: share(27, 24) },
      { label: 'Turnovers', a: '9', b: '12', aShare: share(9, 12) },
    ],
    plays: [
      { time: 'Q4 2:41', text: 'Jordan turnaround jumper over LeBron', tag: 'Jordan +2' },
      { time: 'Q4 3:05', text: 'LeBron coast-to-coast layup and foul', tag: 'LeBron +3' },
      { time: 'Q4 4:32', text: 'Pippen steal leads to a Rodman putback', tag: 'Jordan +2' },
      { time: 'Q4 6:10', text: 'LeBron step-back three from the wing', tag: 'LeBron +3' },
      { time: 'Q3 0:48', text: 'Jordan splits two defenders for the and-one', tag: 'Jordan +3' },
      { time: 'Q1 8:15', text: 'Opening tip won by the Bulls' },
    ],
    feeds: ['Main Broadcast · 4K HDR', 'Courtside Cam', 'Iso Cam · Jordan vs. LeBron', "Coach's Film Room"],
  },
  'bulls-warriors': {
    a: { name: "'96 Bulls", sub: 'Series tied 1-1', score: '82' },
    b: { name: "'17 Warriors", sub: 'Series tied 1-1', score: '79' },
    clock: '4:12',
    period: '3rd Quarter',
    statsTitle: 'Team Stats',
    stats: [
      { label: 'Points', a: '82', b: '79', aShare: share(82, 79) },
      { label: 'FG%', a: '49.3%', b: '46.1%', aShare: share(49.3, 46.1) },
      { label: '3PT%', a: '30.8%', b: '43.5%', aShare: share(30.8, 43.5) },
      { label: 'Rebounds', a: '36', b: '29', aShare: share(36, 29) },
      { label: 'Assists', a: '21', b: '25', aShare: share(21, 25) },
      { label: 'Turnovers', a: '7', b: '10', aShare: share(7, 10) },
    ],
    plays: [
      { time: 'Q3 4:40', text: 'Jordan baseline fadeaway over Klay Thompson', tag: 'Bulls +2' },
      { time: 'Q3 5:12', text: 'Curry pulls up from 30 feet', tag: 'Warriors +3' },
      { time: 'Q3 6:55', text: 'Rodman offensive rebound and kick-out to Kerr', tag: 'Bulls +3' },
      { time: 'Q2 1:02', text: 'Durant crossover into a mid-range jumper', tag: 'Warriors +2' },
      { time: 'Q1 9:30', text: 'Pippen blocks Durant at the rim' },
    ],
    feeds: ['Main Broadcast · 4K HDR', 'Courtside Cam', 'Iso Cam', "Coach's Film Room"],
  },
  'brazil-argentina': {
    a: { name: 'All-Time Brazil', sub: 'Fan-voted matchup', score: '2' },
    b: { name: 'All-Time Argentina', sub: 'Fan-voted matchup', score: '2' },
    clock: "78'",
    period: 'Second Half',
    statsTitle: 'Match Stats',
    stats: [
      { label: 'Possession', a: '54%', b: '46%', aShare: 54 },
      { label: 'Shots on Target', a: '7', b: '5', aShare: share(7, 5) },
      { label: 'Expected Goals (xG)', a: '2.3', b: '1.9', aShare: share(2.3, 1.9) },
      { label: 'Corners', a: '6', b: '4', aShare: share(6, 4) },
      { label: 'Fouls', a: '11', b: '13', aShare: share(11, 13) },
    ],
    plays: [
      { time: "78'", text: 'Messi curls a free kick off the crossbar', tag: 'Close call' },
      { time: "71'", text: "Di María finishes a counter for Argentina", tag: '2 - 2' },
      { time: "63'", text: 'Pelé chips the keeper after a Jairzinho cross', tag: '2 - 1' },
      { time: "55'", text: 'Messi free kick bends into the top corner', tag: '1 - 1' },
      { time: "23'", text: 'Jairzinho heads in from a Carlos Alberto cross', tag: '1 - 0' },
    ],
    feeds: ['Main Broadcast · 4K HDR', 'Pitchside Cam', 'Tactical Cam', "Coach's Film Room"],
  },
  'ali-tyson': {
    a: { name: 'Muhammad Ali', sub: '1974 · judges 86-85-86' , score: '86' },
    b: { name: 'Mike Tyson', sub: '1988 · judges 85-86-85', score: '85' },
    clock: '1:42',
    period: 'Round 9 of 12',
    statsTitle: 'Punch Stats',
    stats: [
      { label: 'Power Punches Landed', a: '78', b: '96', aShare: share(78, 96) },
      { label: 'Jabs Landed', a: '142', b: '71', aShare: share(142, 71) },
      { label: 'Total Punches Landed', a: '220', b: '167', aShare: share(220, 167) },
      { label: 'Accuracy', a: '38%', b: '44%', aShare: share(38, 44) },
      { label: 'Knockdowns', a: '0', b: '1', aShare: 30 },
    ],
    plays: [
      { time: 'RD 9 2:05', text: "Ali snaps Tyson's head back with a straight right", tag: 'Ali' },
      { time: 'RD 8 0:41', text: 'Tyson left hook finds the body', tag: 'Tyson' },
      { time: 'RD 7 1:18', text: 'Tyson drops Ali with a right uppercut', tag: 'Knockdown' },
      { time: 'RD 5 2:30', text: 'Ali lands a four-punch combination on the ropes', tag: 'Ali' },
      { time: 'RD 1 2:50', text: 'Ali opens with the jab and circles left' },
    ],
    feeds: ['Main Broadcast · 4K HDR', 'Ringside Cam', 'Corner Iso Cam', "Coach's Film Room"],
  },
  'senna-verstappen': {
    a: { name: 'Ayrton Senna', sub: "'88 McLaren MP4/4 · P1", score: 'P1' },
    b: { name: 'Max Verstappen', sub: "'23 Red Bull RB19 · P2", score: '+0.4s' },
    clock: 'Lap 58/78',
    period: 'Monaco Grand Prix',
    statsTitle: 'Race Stats',
    stats: [
      { label: 'Fastest Lap', a: '1:14.212', b: '1:14.088', aShare: 50 },
      { label: 'Top Speed', a: '291 km/h', b: '296 km/h', aShare: share(291, 296) },
      { label: 'Gap to Leader', a: 'Leader', b: '+0.4s', aShare: 55 },
      { label: 'Pit Stops', a: '1', b: '2', aShare: share(1, 2) },
      { label: 'Laps Led', a: '31', b: '27', aShare: share(31, 27) },
    ],
    plays: [
      { time: 'Lap 58', text: 'Verstappen closes to 0.4s through the tunnel', tag: 'Live' },
      { time: 'Lap 52', text: 'Senna sets the fastest lap of the race', tag: 'Senna' },
      { time: 'Lap 41', text: 'Senna passes Verstappen into the Nouvelle Chicane', tag: 'Lead change' },
      { time: 'Lap 19', text: 'Verstappen undercut works, takes P1', tag: 'Verstappen' },
      { time: 'Lap 1', text: 'Senna leads into Sainte Dévote from pole' },
    ],
    feeds: ['Main Broadcast · 4K HDR', 'Pit Wall Cam', 'Onboard Tactical Cam', "Team Radio & Film Room"],
  },
  'khabib-gsp': {
    a: { name: 'Khabib Nurmagomedov', sub: '2020 · judges 19-18-19', score: '19' },
    b: { name: 'Georges St-Pierre', sub: '2013 · judges 19-19-18', score: '18' },
    clock: '2:37',
    period: 'Round 3 of 5',
    statsTitle: 'Fight Stats',
    stats: [
      { label: 'Significant Strikes', a: '31', b: '44', aShare: share(31, 44) },
      { label: 'Takedowns', a: '4', b: '1', aShare: share(4, 1) },
      { label: 'Control Time', a: '4:52', b: '1:10', aShare: 80 },
      { label: 'Takedown Defense', a: '100%', b: '43%', aShare: 70 },
    ],
    plays: [
      { time: 'RD 3 3:10', text: 'Khabib chains a single-leg into top control', tag: 'Khabib' },
      { time: 'RD 2 1:44', text: 'GSP lands a clean jab-cross combination', tag: 'GSP' },
      { time: 'RD 1 0:58', text: 'Khabib drives GSP to the fence', tag: 'Khabib' },
    ],
    feeds: ['Main Broadcast · 4K HDR', 'Cage-side Cam', 'Octagon Overhead Cam', "Coach's Film Room"],
  },
  'gretzky-mcdavid': {
    a: { name: 'Gretzky', sub: "'85 Oilers", score: '4' },
    b: { name: 'McDavid', sub: "'23 Oilers", score: '4' },
    clock: '6:10',
    period: '3rd Period',
    statsTitle: 'Game Stats',
    stats: [
      { label: 'Shots on Goal', a: '29', b: '33', aShare: share(29, 33) },
      { label: 'Faceoff %', a: '52%', b: '48%', aShare: 52 },
      { label: 'Power Play', a: '2/3', b: '1/4', aShare: 65 },
      { label: 'Hits', a: '18', b: '22', aShare: share(18, 22) },
    ],
    plays: [
      { time: '3RD 7:02', text: 'McDavid splits the defense on a breakaway, saved', tag: 'Close call' },
      { time: '2ND 4:15', text: 'Gretzky no-look pass sets up the tying goal', tag: '4 - 4' },
      { time: '1ST 11:40', text: 'Gretzky scores from behind the net', tag: '1 - 0' },
    ],
    feeds: ['Main Broadcast · 4K HDR', 'Ice-level Cam', 'Overhead Tactical Cam', "Coach's Film Room"],
  },
  'patriots-chiefs': {
    a: { name: "'07 Patriots", sub: 'Undefeated regular season' },
    b: { name: "'22 Chiefs", sub: 'Super Bowl LIV champions' },
    clock: '8:00 PM ET',
    period: 'Tonight',
    statsTitle: 'Season Stats',
    stats: [
      { label: 'Points per Game', a: '36.8', b: '29.6', aShare: share(36.8, 29.6) },
      { label: 'Passing Yards per Game', a: '296', b: '303', aShare: share(296, 303) },
      { label: 'Points Allowed per Game', a: '17.1', b: '19.0', aShare: share(19.0, 17.1) },
    ],
    plays: [
      { time: '7:30 PM ET', text: 'Pregame show: Brady vs. Mahomes' },
      { time: '8:00 PM ET', text: 'Kickoff' },
    ],
    feeds: ['Main Broadcast · 4K HDR', 'Sideline Cam', 'All-22 Tactical Cam', "Coach's Film Room"],
  },
  'ruth-ohtani': {
    a: { name: 'Babe Ruth', sub: "'27 Yankees" },
    b: { name: 'Shohei Ohtani', sub: "'23 Angels" },
    clock: '7:30 PM ET',
    period: 'Tomorrow',
    statsTitle: 'Season Stats',
    stats: [
      { label: 'Home Runs', a: '60', b: '44', aShare: share(60, 44) },
      { label: 'Batting Average', a: '.356', b: '.304', aShare: share(356, 304) },
      { label: 'Pitching ERA', a: '2.28', b: '3.14', aShare: share(3.14, 2.28) },
    ],
    plays: [
      { time: '7:00 PM ET', text: 'Pregame show: Two-way legends' },
      { time: '7:30 PM ET', text: 'First pitch' },
    ],
    feeds: ['Main Broadcast · 4K HDR', 'Dugout Cam', 'Pitch Tracker Cam', "Coach's Film Room"],
  },
}

/* ---------------- v3 sports hub data ---------------- */

export const FAN_VOTED: Record<string, string> = {
  'brazil-argentina': 'Fan-Voted · 412K votes',
  'patriots-chiefs': 'Fan-Voted · 341K votes',
  'senna-verstappen': 'Fan-Voted · 288K votes',
}

export interface ScoreTile {
  id: string
  abbr: string
  sport: string
  status: string
  score: string
  viewers?: string
  odds?: string; live: boolean
}

export const SCORE_STRIP: ScoreTile[] = [
  { id: 'jordan-lebron', abbr: 'MJ vs LBJ', sport: 'Basketball', status: 'LIVE Q4 2:14', score: '104 - 101', viewers: '1.4M', odds: 'MJ -2.5 · O/U 209.5', live: true },
  { id: 'brazil-argentina', abbr: 'BRA vs ARG', sport: 'Soccer', status: "LIVE 78'", score: '2 - 2', viewers: '1.6M', odds: 'BRA -115 · O/U 4.5', live: true },
  { id: 'tendulkar-warne', abbr: 'IND vs AUS', sport: 'Cricket', status: 'LIVE OV 44.2', score: '268/4', viewers: '2.1M', odds: 'IND -130 · O/U 310.5', live: true },
  { id: 'ali-tyson', abbr: 'ALI vs TYS', sport: 'Boxing', status: 'LIVE RD 9', score: '1:42', viewers: '980K', odds: 'ALI -135 · O/U 9.5', live: true },
  { id: 'phelps-shark', abbr: 'PHELPS vs SHARK', sport: 'Swimming', status: 'LIVE 50M', score: '+0.2s', viewers: '1.1M', odds: 'SHARK -160 · O/U 46.5s', live: true },
  { id: 'miami-lsu', abbr: 'MIA vs LSU', sport: 'College Football', status: 'LIVE Q3 4:18', score: '28 - 24', viewers: '940K', odds: 'MIA -1.5 · O/U 61.5', live: true },
  { id: 'tiger-nicklaus', abbr: 'TIGER vs JACK', sport: 'Golf', status: 'LIVE HOLE 16', score: '-14 / -13', viewers: '890K', odds: 'TIGER -150', live: true },
  { id: 'senna-verstappen', abbr: 'SEN vs VER', sport: 'Formula 1', status: 'LIVE LAP 58', score: '+0.4s', viewers: '760K', odds: 'SEN -120 · VER +105', live: true },
  { id: 'patriots-chiefs', abbr: 'NE vs KC', sport: 'Football', status: 'TONIGHT', score: '8:00 PM', odds: 'NE -1.5 · O/U 54.5', live: false },
  { id: 'ruth-ohtani', abbr: 'RUTH vs OHT', sport: 'Baseball', status: 'TOMORROW', score: '7:30 PM', odds: 'OHT -125 · O/U 8.5', live: false },
]

export interface SportGroup { label: string; ids: string[] }

export const LIVE_GROUPS: SportGroup[] = [
  { label: 'Basketball', ids: ['jordan-lebron'] },
  { label: 'Combat Sports', ids: ['ali-tyson', 'khabib-gsp'] },
  { label: 'Soccer & Racing', ids: ['brazil-argentina', 'senna-verstappen'] },
  { label: 'Hockey', ids: ['gretzky-mcdavid'] },
  { label: 'Football', ids: ['patriots-chiefs'] },
]

export interface Multiview { id: string; title: string; ids: string[]; viewers: string }

export const MULTIVIEWS: Multiview[] = [
  { id: 'mv-hoops-boxing', title: 'Basketball + Boxing Multiview', ids: ['jordan-lebron', 'ali-tyson', 'brazil-argentina', 'khabib-gsp'], viewers: '212K watching' },
  { id: 'mv-soccer-f1', title: 'All-Time Soccer + Monaco F1 Multiview', ids: ['brazil-argentina', 'senna-verstappen'], viewers: '148K watching' },
  { id: 'mv-legends', title: 'Legends Quad: Hoops, Hockey, Soccer, F1', ids: ['jordan-lebron', 'patriots-chiefs', 'brazil-argentina', 'senna-verstappen'], viewers: '96K watching' },
]

export interface PollOption { id: string; title: string; sport: string; votes: number }

export const POLL: PollOption[] = [
  { id: 'bulls-lakers', title: "'96 Bulls vs. '01 Lakers", sport: 'Basketball', votes: 96400 },
  { id: 'tyson-jones', title: 'Prime Mike Tyson vs. Prime Jon Jones', sport: 'Boxing vs. MMA', votes: 71200 },
  { id: 'usa-world', title: 'All-Time USA vs. All-Time World', sport: 'Basketball', votes: 58900 },
  { id: 'federer-alcaraz', title: "Federer '06 vs. Alcaraz '24 · Wimbledon", sport: 'Tennis', votes: 47300 },
]

export interface BrowseIcon {
  id: string
  label: string
  icon: string
  group: 'Featured' | 'Sports' | 'Formats & Eras'
  filter: string
  colors: [string, string]
}

export const BROWSE_ICONS: BrowseIcon[] = [
  { id: 'f-live', label: 'Live Now', icon: 'live', group: 'Featured', filter: 'live', colors: ['#e50914', '#7f0a10'] },
  { id: 'f-fan', label: 'Fan-Voted', icon: 'vote', group: 'Featured', filter: 'fan', colors: ['#7c3aed', '#3b1d80'] },
  { id: 'f-classics', label: 'All-Time Classics', icon: 'trophy', group: 'Featured', filter: 'all', colors: ['#d4a017', '#7a5a08'] },
  { id: 'f-originals', label: 'MSL Originals', icon: 'film', group: 'Featured', filter: 'originals', colors: ['#0ea5e9', '#075985'] },
  { id: 's-bball', label: 'Basketball', icon: 'basketball', group: 'Sports', filter: 'Basketball', colors: ['#f97316', '#9a3412'] },
  { id: 's-soccer', label: 'Soccer', icon: 'soccer', group: 'Sports', filter: 'Soccer', colors: ['#16a34a', '#14532d'] },
  { id: 's-boxing', label: 'Boxing', icon: 'boxing', group: 'Sports', filter: 'Boxing', colors: ['#dc2626', '#7f1d1d'] },
  { id: 's-f1', label: 'Formula 1', icon: 'f1', group: 'Sports', filter: 'Formula 1', colors: ['#ef4444', '#1f2937'] },
  { id: 's-mma', label: 'MMA', icon: 'mma', group: 'Sports', filter: 'MMA', colors: ['#475569', '#0f172a'] },
  { id: 's-football', label: 'Football', icon: 'football', group: 'Sports', filter: 'Football', colors: ['#92400e', '#451a03'] },
  { id: 's-baseball', label: 'Baseball', icon: 'baseball', group: 'Sports', filter: 'Baseball', colors: ['#2563eb', '#1e3a8a'] },
  { id: 's-hockey', label: 'Hockey', icon: 'hockey', group: 'Sports', filter: 'Hockey', colors: ['#0891b2', '#164e63'] },
  { id: 's-tennis', label: 'Tennis', icon: 'tennis', group: 'Sports', filter: 'Tennis', colors: ['#84cc16', '#3f6212'] },
  { id: 's-cfb', label: 'College Football', icon: 'cfb', group: 'Sports', filter: 'College Football', colors: ['#1e3a8a', '#0f172a'] },
  { id: 's-cricket', label: 'Cricket', icon: 'cricket', group: 'Sports', filter: 'Cricket', colors: ['#1e3a8a', '#0f172a'] },
  { id: 's-golf', label: 'Golf', icon: 'golf', group: 'Sports', filter: 'Golf', colors: ['#1e3a8a', '#0f172a'] },
  { id: 's-swim', label: 'Swimming', icon: 'swimming', group: 'Sports', filter: 'Swimming', colors: ['#1e3a8a', '#0f172a'] },
  { id: 's-track', label: 'Track & Field', icon: 'track', group: 'Sports', filter: 'Track & Field', colors: ['#1e3a8a', '#0f172a'] },
  { id: 'e-eras', label: 'Cross-Era', icon: 'clock', group: 'Formats & Eras', filter: 'all', colors: ['#4f46e5', '#312e81'] },
  { id: 'e-teams', label: 'All-Time Teams', icon: 'shield', group: 'Formats & Eras', filter: 'teams', colors: ['#ca8a04', '#713f12'] },
  { id: 'e-replays', label: 'Replays', icon: 'replay', group: 'Formats & Eras', filter: 'replays', colors: ['#0d9488', '#134e4a'] },
  { id: 'e-multi', label: 'Multiviews', icon: 'grid', group: 'Formats & Eras', filter: 'multi', colors: ['#9333ea', '#581c87'] },
]

export interface ReplayItem { id: string; final: string; when: string; viewers: string }

export const REPLAYS: ReplayItem[] = [
  { id: 'bulls-warriors', final: 'Final · Bulls 108, Warriors 104', when: 'Last night', viewers: '3.2M views' },
  { id: 'ali-tyson', final: 'Final · Ali wins by split decision', when: 'Saturday', viewers: '4.1M views' },
  { id: 'brazil-argentina', final: 'Final · Brazil 3, Argentina 2 (AET)', when: 'Friday', viewers: '5.0M views' },
  { id: 'senna-verstappen', final: 'Final · Senna wins by 0.21s', when: 'Sunday', viewers: '1.9M views' },
  { id: 'gretzky-mcdavid', final: 'Final · McDavid 6, Gretzky 5 (OT)', when: 'Thursday', viewers: '1.4M views' },
  { id: 'khabib-gsp', final: 'Final · GSP wins by unanimous decision', when: 'Wednesday', viewers: '1.2M views' },
]
