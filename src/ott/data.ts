// Matrix Sports League - consumer streaming TV platform catalog.
// Every image is one of the 9 photoreal JPEGs in public/images.

export const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export const IMG = {
  jordanLebron: 'hero-jordan-vs-lebron.jpg',
  bullsWarriors: 'basketball-96bulls-vs-17warriors.jpg',
  aliTyson: 'boxing-ali-vs-tyson.jpg',
  khabibGsp: 'mma-khabib-vs-gsp.jpg',
  brazilArgentina: 'soccer-brazil70-vs-argentina22.jpg',
  patriotsChiefs: 'football-07patriots-vs-20chiefs.jpg',
  sennaVerstappen: 'f1-senna-vs-verstappen.jpg',
  gretzkyMcdavid: 'hockey-gretzky-vs-mcdavid.jpg',
  ruthOhtani: 'baseball-ruth-vs-ohtani.jpg',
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

export type Sport = (typeof SPORTS)[number]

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
    title: 'Jordan vs. LeBron: Game 7',
    short: 'Jordan vs. LeBron',
    sport: 'Basketball',
    image: IMG.jordanLebron,
    badge: 'LIVE',
    meta: ['LIVE NOW', '4K HDR', 'Dolby Atmos', '1.4M watching'],
    description: 'The series is tied 3-3. Jordan and LeBron meet for one final game to settle who is the greatest.',
    longDescription:
      "Six games, three wins each. In Game 7, Michael Jordan and the 1996 Bulls face LeBron James and the 2016 Cavaliers on a neutral floor inside the Matrix. Every possession is replayed from four angles, with live win probability and a coach's film room you can switch to at any time.",
    viewers: '1.4M watching',
    scorebug: 'Q4 2:14  ·  JORDAN 104 - LEBRON 101',
    rating: 'TV-PG',
    year: '1996 vs 2016',
    duration: 'Live',
    specs: [
      { label: 'Venue', value: 'MSL Arena, neutral floor' },
      { label: 'Era', value: "Jordan '96 Bulls vs. LeBron '16 Cavs" },
      { label: 'Format', value: 'Best of 7, Game 7' },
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
    tags: ['Basketball', 'NBA Legends', 'Game 7', 'Live'],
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
    title: 'Senna vs. Verstappen: Monaco at Night',
    short: 'Senna vs. Verstappen',
    sport: 'Formula 1',
    image: IMG.sennaVerstappen,
    badge: 'LIVE',
    meta: ['LIVE NOW', '4K HDR', 'Dolby Atmos', '760K watching'],
    description: 'Senna in the McLaren MP4/4 against Verstappen in the RB19, wheel to wheel through the streets of Monaco.',
    longDescription:
      'The greatest qualifier of all time against the most dominant modern champion. Ayrton Senna and Max Verstappen race 78 laps at Monaco under lights, with onboard cameras, a timing tower and team radio.',
    viewers: '760K watching',
    scorebug: 'LAP 58/78  ·  SENNA P1  ·  VER +0.4s',
    rating: 'TV-PG',
    year: '1988 vs 2023',
    duration: 'Live',
    specs: [
      { label: 'Venue', value: 'Circuit de Monaco, night race' },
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
    title: "Brazil '70 vs. Argentina '22",
    short: "Brazil '70 vs. Argentina '22",
    sport: 'Soccer',
    image: IMG.brazilArgentina,
    badge: 'LIVE',
    meta: ['LIVE NOW', '4K HDR', 'Dolby Atmos', '1.6M watching'],
    description: 'Pelé and the 1970 Brazil side face Messi and the 2022 world champions in the World Cup of Eras final.',
    longDescription:
      'The team many call the greatest ever against the side that won Qatar 2022. Pelé, Jairzinho and Carlos Alberto face Messi, Di María and Álvarez over 90 minutes plus extra time if needed.',
    viewers: '1.6M watching',
    scorebug: "78'  ·  BRAZIL '70 2 - ARGENTINA '22 2",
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
    title: "'07 Patriots vs. '20 Chiefs",
    short: "'07 Patriots vs. '20 Chiefs",
    sport: 'Football',
    image: IMG.patriotsChiefs,
    badge: 'TONIGHT',
    when: 'TONIGHT 8:00 PM ET',
    meta: ['TONIGHT 8:00 PM ET', '4K HDR', 'Dolby Atmos'],
    description: 'The unbeaten 2007 Patriots take on the 2020 Super Bowl champion Chiefs.',
    longDescription:
      'Brady, Moss and the record-breaking 2007 Patriots offense against Mahomes, Kelce and the 2020 Chiefs. Kickoff tonight at 8:00 PM ET with the all-22 film room angle.',
    rating: 'TV-PG',
    year: '2007 vs 2020',
    duration: '3h 10m',
    specs: [
      { label: 'Venue', value: 'Gillette Stadium, night game' },
      { label: 'Era', value: "2007 Patriots vs. 2020 Chiefs" },
      { label: 'Format', value: 'Single game, Super Bowl rules' },
      { label: 'Broadcast crew', value: crew('Al Michaels', 'Kirk Herbstreit') },
    ],
    chapters: [
      { title: 'Pregame: Brady vs. Mahomes', meta: 'Starts 7:30 PM ET', duration: '30m' },
      { title: 'Kickoff', meta: 'Tonight 8:00 PM ET', duration: '3h 10m' },
    ],
    tags: ['Football', 'NFL Legends', 'Tonight'],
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
export const LIVE = TITLES.filter((t) => t.badge === 'LIVE')

export const HERO_IDS = ['jordan-lebron', 'ali-tyson', 'senna-verstappen', 'bulls-warriors']

export interface ContinueItem {
  id: string
  progress: number
  label: string
}

export const CONTINUE: ContinueItem[] = [
  { id: 'bulls-warriors', progress: 64, label: 'Q3 4:12 · 28m left' },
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
  'bulls-warriors',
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
