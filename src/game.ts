import { Count, courtyard } from './count.ts'
import { defend, keeperPose, type Save, type Challenge } from './defense.ts'
export type GameEvent =
  | 'jump'
  | 'flag'
  | 'enter'
  | 'spring'
  | 'win'
  | 'goal'
  | 'save'
  | 'fall'
  | 'biscuit'
  | 'stomp'
  | 'ignite'
  | 'fireKick'
  | 'blast'
  | 'kick'
  | 'tackle'
  | 'block'
  | 'shower'
  | 'kite'
  | 'horn'
  | 'bridge'
  | 'bell'
  | 'honk'
  | 'crystal'
  | 'launch'
  | 'shatter'
  | 'saltDust'
  | 'rewind'
  | 'projector'
  | 'chime'
  | 'duel'
  | 'cast'
  | 'rush'
  | 'open'
  | 'breakArmor'
type Notify = (event: GameEvent, x?: number, y?: number) => void
export interface Platform {
  x: number
  y: number
  w: number
  type: 'tram' | 'boat' | 'dock' | 'cycle' | 'quay' | 'belt' | 'pitch' | 'tile' | 'pontoon' | 'salt' | 'lift'
  lift?: { center: number; range: number }
  previousY?: number
  crackedAt?: number
  speed?: number
  stop?: number
  active?: boolean
}
export type Place =
  | 'baule'
  | 'commerce'
  | 'beaujoire'
  | 'lu'
  | 'navibus'
  | 'machines'
  | 'nazaire'
  | 'guerande'
  | 'brevin'
  | 'castle'
interface ScooterRoute {
  trigger: number
  from: number
  to: number
  speed: number
}
interface Stage {
  place: Place
  name: string
  end: number
  restart: number
  platforms: Platform[]
  biclown?: { pickup: number; dropoff: number; traffic: ScooterRoute[] }
  waves?: [number, number][]
  presses?: [x: number, offset: number][]
  springs?: [number, number][]
  enemies: [kind: EnemyKind, x: number, y: number, range: number][]
  fireballs?: [number, number][]
  crystals?: [number, number][]
  biscuits: [number, number][]
}
export type EnemyKind =
  | 'defender'
  | 'crab'
  | 'worm'
  | 'gull'
  | 'fish'
  | 'shrimp'
  | 'forklift'
  | 'gear'
  | 'wasp'
  | 'pigeon'
  | 'cone'
  | 'roller'
  | 'cookie'
  | 'bat'
  | 'gargoyle'
  | 'specter'
  | 'serpent'
  | 'guard'
export function armored(kind: EnemyKind) {
  return kind === 'crab' || kind === 'gear' || kind === 'roller' || kind === 'wasp'
}
export interface Enemy {
  kind: EnemyKind
  homeY: number
  facing: number
  tilt?: number
  start: number
  range: number
  x: number
  y: number
  dead?: boolean
  fleeing?: boolean
  challenge?: Challenge
  retreatTo?: number
  blockedAt?: number
  launched?: { at: number; direction: number; fire: boolean }
}
interface Shot {
  x: number
  y: number
  vy: number
  direction: number
  age: number
  fire: boolean
  clearance?: { x: number; y: number; target: number }
  exposed?: Enemy
  rebound?: { x: number; y: number; time: number }
}
interface Item {
  x: number
  y: number
  taken: boolean
}
// Coordinates are in pixels relative to the quay. A normal leap is 86 px high
// and covers 148 px; red springs reach 174 px. Platforms are one-way.
const floor = (x: number, end: number, y = 0, type: Platform['type'] = 'quay', speed = 0): Platform => ({
  x,
  w: end - x,
  y,
  type,
  speed,
})
const ride = (x: number, y: number, w: number, stop: number, type: 'tram' | 'boat'): Platform => ({
  x,
  y,
  w,
  stop,
  type,
})
const lift = (x: number, end: number, y: number, range: number): Platform => ({
  ...floor(x, end, y, 'lift'),
  lift: { center: y, range },
})
const salt = (x: number, end: number, y: number) => floor(x, end, y, 'salt')
// Foreground waterline below the quays, shared by swimming enemies and their rendering.
export const channelY = 17
export const saltDelay = 0.38
export const stages: Stage[] = [
  {
    place: 'baule',
    name: 'La Baule',
    end: 2240,
    restart: 840,
    platforms: [
      floor(-20, 308),
      floor(376, 511, -24),
      floor(581, 690, -53),
      floor(760, 1090),
      floor(1160, 1290, -110),
      floor(1350, 1520, -56),
      floor(1585, 1920),
      floor(1990, 2090, -38),
      floor(2168, 2530),
    ],
    springs: [[1042, 0]],
    enemies: [
      ['worm', 291, 0, 6],
      ['gull', 536, -42, 23],
      ['crab', 918, 0, 22],
      ['crab', 1492, -56, 18],
      ['worm', 1734, 0, 32],
      ['gull', 2120, -38, 30],
    ],
    biscuits: [
      [190, -24],
      [252, -24],
      [304, -103],
      [342, -105],
      [385, -54],
      [533, -133],
      [700, -151],
      [745, -158],
      [916, -109],
      [1104, -185],
      [1180, -162],
      [1724, -110],
      [1947, -109],
      [2127, -148],
    ],
  },
  {
    place: 'guerande',
    name: 'Marais de Guérande',
    end: 2850,
    restart: 900,
    platforms: [
      floor(-20, 240),
      salt(340, 406, -30),
      salt(500, 566, -80),
      salt(669, 732, -52),
      floor(852, 1052),
      salt(1150, 1212, -52),
      salt(1316, 1372, -88),
      salt(1480, 1540, -52),
      floor(1660, 1960),
      floor(2044, 2320),
      salt(2418, 2490, -43),
      salt(2582, 2650, -70),
      floor(2755, 2980),
    ],
    crystals: [[1697, -30]],
    enemies: [
      ['shrimp', 292, channelY + 32, 10],
      ['gull', 620, -76, 18],
      ['crab', 1806, 0, 24],
      ['crab', 2173, 0, 23],
      ['shrimp', 2538, channelY + 32, 15],
      ['gull', 2710, -43, 18],
    ],
    biscuits: [
      [155, -24],
      [292, -110],
      [455, -138],
      [612, -188],
      [760, -152],
      [970, -24],
      [1093, -104],
      [1138, -100],
      [1264, -162],
      [1434, -198],
      [1798, -108],
      [2014, -110],
      [2173, -110],
      [2701, -180],
    ],
  },
  {
    place: 'nazaire',
    name: 'Saint-Nazaire',
    end: 3010,
    restart: 1291,
    platforms: [
      floor(-20, 629, 0, 'dock'),
      lift(719, 795, -36, 25),
      lift(894, 974, -53, 31),
      lift(1081, 1151, -48, 32),
      floor(1244, 1480),
      lift(1578, 1650, -51, 25),
      lift(1750, 1813, -94, 32),
      lift(1918, 1984, -65, 30),
      floor(2090, 2380),
      lift(2471, 2563, -36, 22),
      lift(2649, 2733, -54, 23),
      floor(2827, 3265, 0, 'dock'),
    ],
    enemies: [
      ['forklift', 402, 0, 30],
      ['gull', 837, -35, 19],
      ['gull', 1525, -22, 12],
      ['forklift', 2231, 0, 38],
      ['gull', 2428, -35, 20],
    ],
    biscuits: [
      [402, -110],
      [675, -110],
      [840, -149],
      [1034, -173],
      [1360, -24],
      [1533, -110],
      [1715, -182],
      [1870, -213],
      [2035, -172],
      [2231, -109],
      [2425, -110],
      [2597, -149],
      [2773, -163],
    ],
  },
  {
    place: 'brevin',
    name: 'Saint-Brevin',
    end: 2520,
    restart: 921,
    platforms: [
      floor(-20, 248),
      floor(346, 446, -44, 'pontoon'),
      floor(544, 752, -8),
      floor(853, 1090),
      floor(1184, 1254, -118, 'pontoon'),
      floor(1368, 1556, -55),
      floor(1663, 1935),
      floor(2034, 2140, -45, 'pontoon'),
      floor(2230, 2600),
    ],
    springs: [[1042, 0]],
    waves: [
      [648, 0],
      [1462, 1.1],
      [1790, 0.5],
      [2380, 1.3],
    ],
    crystals: [
      [395, -75],
      [2080, -76],
    ],
    enemies: [
      ['fish', 290, channelY + 34, 18],
      ['crab', 663, -8, 28],
      ['gull', 815, -32, 23],
      ['fish', 1598, channelY + 34, 22],
      ['gull', 1990, -38, 22],
      ['crab', 2378, 0, 32],
    ],
    biscuits: [
      [143, -24],
      [289, -108],
      [494, -153],
      [648, -118],
      [804, -118],
      [963, -72],
      [1090, -170],
      [1138, -197],
      [1462, -163],
      [1790, -110],
      [1983, -110],
      [2186, -155],
      [2374, -110],
    ],
  },
  {
    place: 'navibus',
    name: 'Navibus Loire',
    end: 2818,
    restart: 1112,
    platforms: [
      floor(-20, 253),
      floor(325, 411, -35, 'pontoon'),
      ride(478, -7, 130, 890, 'boat'),
      floor(1084, 1247),
      floor(1324, 1432, -51, 'pontoon'),
      floor(1518, 1840, -37, 'pontoon'),
      floor(1924, 2248),
      ride(2318, -28, 118, 2528, 'boat'),
      floor(2718, 2938),
    ],
    crystals: [[1565, -70]],
    enemies: [
      ['fish', 290, channelY + 34, 12],
      ['gull', 759, -30, 12],
      ['fish', 1288, channelY + 34, 14],
      ['crab', 1691, -37, 26],
      ['crab', 2090, 0, 28],
      ['fish', 2288, channelY + 34, 12],
      ['gull', 2666, -30, 18],
    ],
    biscuits: [
      [158, -24],
      [284, -109],
      [445, -144],
      [577, -31],
      [731, -111],
      [780, -103],
      [984, -81],
      [1280, -110],
      [1458, -160],
      [1691, -146],
      [2090, -110],
      [2284, -107],
      [2672, -136],
    ],
  },
  {
    place: 'machines',
    name: 'Les Machines de l’île',
    end: 2060,
    restart: 805,
    platforms: [
      floor(-20, 309),
      floor(389, 499, -120),
      floor(578, 680, -57),
      floor(759, 1000),
      floor(1083, 1210, -112),
      floor(1288, 1580, -57),
      floor(1672, 1790, -159),
      floor(1886, 2350, -57),
    ],
    springs: [
      [259, 0],
      [956, 0],
      [1545, -57],
    ],
    crystals: [
      [777, -35],
      [1724, -190],
    ],
    enemies: [
      ['wasp', 343, -45, 11],
      ['gear', 879, 0, 22],
      ['wasp', 1041, -45, 10],
      ['gear', 1418, -57, 34],
      ['wasp', 1631, -102, 10],
      ['gear', 2013, -57, 15],
    ],
    biscuits: [
      [175, -24],
      [300, -160],
      [346, -197],
      [538, -230],
      [696, -165],
      [882, -110],
      [1026, -177],
      [1168, -145],
      [1248, -221],
      [1415, -167],
      [1617, -249],
      [1832, -269],
      [2013, -162],
    ],
  },
  {
    place: 'beaujoire',
    name: 'La Beaujoire',
    end: 2320,
    restart: 915,
    fireballs: [[1120, -68]],
    platforms: [floor(-20, 2480, 0, 'pitch')],
    enemies: [
      ['defender', 332, 0, 30],
      ['defender', 568, 0, 22],
      ['defender', 820, 0, 29],
      ['defender', 1060, 0, 38],
      ['defender', 1308, 0, 31],
      ['defender', 1550, 0, 32],
      ['defender', 1790, 0, 33],
      ['defender', 2040, 0, 32],
    ],
    biscuits: [
      [170, -24],
      [332, -110],
      [568, -110],
      [782, -98],
      [820, -110],
      [1060, -110],
      [1308, -110],
      [1550, -110],
      [1750, -96],
      [1790, -110],
      [1920, -24],
      [2040, -110],
      [2080, -88],
    ],
  },
  {
    place: 'commerce',
    name: 'Commerce',
    end: 4020,
    restart: 1130,
    biclown: {
      pickup: 1210,
      dropoff: 3300,
      traffic: [
        { trigger: 1280, from: 1710, to: 1084, speed: 304 },
        { trigger: 2978, from: 3360, to: 2670, speed: 286 },
      ],
    },
    platforms: [
      floor(-20, 276),
      ride(332, -34, 180, 838, 'tram'),
      floor(1060, 1995, 0, 'cycle'),
      floor(2105, 2535, 0, 'cycle'),
      floor(2645, 3470, 0, 'cycle'),
      ride(3550, -42, 180, 3670, 'tram'),
      floor(3924, 4140),
    ],
    enemies: [
      ['pigeon', 323, -24, 14],
      ['pigeon', 725, -48, 19],
      ['cone', 1770, 0, 0],
      ['pigeon', 2302, -15, 10],
      ['pigeon', 2339, -17, 10],
      ['cone', 2845, 0, 0],
      ['pigeon', 3525, -32, 12],
      ['pigeon', 3895, -36, 15],
    ],
    biscuits: [
      [222, -24],
      [318, -110],
      [548, -58],
      [729, -142],
      [1022, -144],
      [1470, -110],
      [2048, -110],
      [2318, -110],
      [2590, -110],
      [3150, -110],
      [3518, -110],
      [3740, -66],
      [3894, -152],
    ],
  },
  {
    place: 'lu',
    name: 'Biscuiterie LU',
    end: 4820,
    restart: 2230,
    platforms: [
      floor(-20, 254, 0, 'tile'),
      floor(318, 521, -35, 'belt', 60),
      floor(592, 762, -67, 'belt', -55),
      floor(841, 1112, 0, 'tile'),
      floor(1190, 1340, -126, 'belt', 65),
      floor(1420, 1530, -62, 'belt', -60),
      floor(1610, 1880, 0, 'tile'),
      floor(1972, 2085, -50, 'belt', -54),
      floor(2185, 2670, 0, 'tile'),
      floor(2742, 2816, -56, 'belt', -78),
      floor(2885, 2964, -126, 'belt', 72),
      floor(3054, 3158, -71, 'belt', 65),
      floor(3248, 3620, 0, 'tile'),
      floor(3690, 3765, -139, 'belt', 82),
      floor(3858, 3950, -85, 'belt', -72),
      floor(4035, 5060, 0, 'tile'),
    ],
    springs: [
      [1078, 0],
      [3580, 0],
    ],
    presses: [
      [2360, 0],
      [2540, 0.65],
      [4220, 1.05],
      [4380, 0.35],
    ],
    crystals: [
      [209, -30],
      [3304, -30],
    ],
    enemies: [
      ['roller', 421, -35, 39],
      ['cookie', 709, -67, 12],
      ['roller', 978, 0, 21],
      ['cookie', 1758, 0, 18],
      ['roller', 3415, 0, 22],
      ['roller', 4570, 0, 22],
      ['cookie', 4748, 0, 12],
    ],
    biscuits: [
      [150, -24],
      [415, -141],
      [738, -172],
      [996, -110],
      [1375, -236],
      [1756, -110],
      [2142, -160],
      [2450, -24],
      [2874, -159],
      [3020, -235],
      [3668, -189],
      [4296, -24],
      [4570, -110],
    ],
  },
  {
    place: 'castle',
    name: 'Château des ducs de Bretagne',
    end: courtyard.right - 70,
    restart: 2140,
    platforms: [
      floor(-20, 260),
      floor(361, 436, -48),
      floor(537, 617, -92),
      floor(722, 1028),
      floor(1112, 1226, -125),
      floor(1333, 1410, -68),
      floor(1528, 1800),
      floor(1894, 1978, -46),
      floor(2082, 2460),
      floor(2548, 2630, -55),
      floor(2729, 2804, -98),
      floor(2922, 3370),
      floor(3460, 3533, -129),
      floor(3650, 3716, -72),
      floor(3835, courtyard.right + 380),
    ],
    springs: [
      [986, 0],
      [3326, 0],
    ],
    enemies: [
      ['bat', 310, -32, 13],
      ['serpent', 494, 22, 164],
      ['guard', 772, 0, 23],
      ['bat', 1058, -97, 22],
      ['serpent', 1276, 22, 232],
      ['gargoyle', 1656, 0, 22],
      ['bat', 1868, -38, 17],
      ['specter', 2300, 0, 14],
      ['serpent', 2506, 22, 116],
      ['bat', 2682, -85, 15],
      ['gargoyle', 3060, 0, 21],
      ['guard', 3236, 0, 12],
      ['bat', 3410, -105, 18],
      ['serpent', 3594, 22, 238],
      ['specter', 3940, 0, 18],
      ['gargoyle', 4150, 0, 22],
    ],
    biscuits: [
      [152, -24],
      [495, -157],
      [665, -201],
      [1040, -177],
      [1294, -232],
      [1656, -110],
      [2035, -156],
      [2512, -110],
      [2678, -161],
      [3057, -110],
      [3420, -186],
      [3770, -175],
      [4150, -110],
    ],
  },
]
export const total = stages.reduce((n, s) => n + s.biscuits.length, 0)
// The blade sweep is wider than the body. Keep its silhouette and hit area in sync.
export const rotor = { radius: 28, height: 33, halfThickness: 4 }
function touchesWasp(dx: number, feet: number) {
  const head = feet - 30
  const blades =
    dx <= rotor.radius + 9 &&
    feet >= -rotor.height - rotor.halfThickness &&
    head <= -rotor.height + rotor.halfThickness
  const body = dx <= 26 && feet >= -24 && head <= -2
  const shaft = dx <= 11 && feet >= -rotor.height && head <= -22
  return blades || body || shaft
}
// One thrust per patrol pass. Draw the point back before turning around.
export const lance = { height: 15, halfBlade: 5 }
export function lanceReach(e: Enemy, t: number) {
  const stride = Math.abs(Math.cos(t * 2 + e.start))
  const thrust = Math.max(0, Math.min(1, (stride - 0.74) * 6))
  return 24 + Math.round(26 * thrust)
}
function moveEnemy(e: Enemy, t: number) {
  if (e.kind === 'wasp') {
    // Patrol through the arc of the spring, then dip into the gap below it.
    const angle = Math.PI * (t - e.start / 170 + 0.38)
    e.x = e.start + e.range * Math.sin(angle)
    e.y = e.homeY - 98 * ((1 - Math.cos(angle)) / 2) ** 3
    e.facing = Math.cos(angle) < 0 ? -1 : 1
    return
  }
  if (e.kind === 'serpent') {
    const phase = (t + e.start * 0.013) % 2.65
    e.y = e.homeY - (phase < 1.26 ? e.range * Math.sin((phase * Math.PI) / 1.26) : 0)
    return
  }
  if (e.kind === 'specter') {
    e.x = e.start + e.range * Math.sin(t * 3)
    e.y = e.homeY - 76 + 72 * Math.cos(t * 2.7 + e.start)
    return
  }
  if (e.fleeing) {
    e.x += e.facing * 165 * dt
    e.y -= 290 * dt
    if (e.y < -480) e.dead = true
    return
  }
  const phase = t * 2 + e.start
  const flight = e.kind === 'gull' || e.kind === 'bat' || e.kind === 'pigeon'
  const stride =
    e.kind === 'worm'
      ? phase * 0.53
      : e.kind === 'gear'
        ? phase * 1.35
        : e.kind === 'gargoyle'
          ? phase * 1.95
          : phase
  e.x = e.start + e.range * Math.sin(stride)
  e.facing = Math.cos(stride) < 0 ? -1 : 1
  if (flight) {
    const dive = e.kind === 'bat' ? 20 : 15
    e.y = e.homeY + dive * Math.sin(phase * 1.4)
  } else if (e.kind === 'shrimp') {
    // Swim between the banks. Breach in a short arc, never stop at the surface.
    const swim = (t + e.start * 0.017) / 2.2
    const jump = ((swim % 1) - 0.5) * 5
    e.x = e.start + e.range * Math.cos(swim * Math.PI)
    e.facing = Math.sin(swim * Math.PI) > 0 ? -1 : 1
    e.y = e.homeY - 70 * Math.max(0, 1 - jump * jump) + 2 * Math.sin(phase * 2)
  } else if (e.kind === 'fish') {
    // Three passes per cycle. Breach on the middle pass, never turn in mid-air.
    const cycle = (t + e.start * 0.013) / (2.6 + (e.start % 7) * 0.08)
    const swim = (cycle - 0.5) * 3 * Math.PI
    const jump = ((cycle % 1) - 0.5) / 0.14
    e.x = e.start + e.range * Math.sin(swim)
    e.facing = Math.cos(swim) < 0 ? -1 : 1
    e.y = e.homeY + 2 * Math.sin(swim * 2) - 84 * Math.max(0, 1 - jump * jump)
    e.tilt = Math.abs(jump) < 1 ? 0.78 * Math.sin(Math.PI * jump) : 0
  } else if (e.kind === 'cookie') {
    e.y = e.homeY - 22 * Math.max(0, Math.sin(phase * 1.25))
  }
}
export const dt = 1 / 120
// From the pickup at full speed the third defender comes within range at
// about 1.9 s. The fourth remains out of reach until just over 3 s.
const fireDurationTicks = Math.round(2.75 / dt)
const shotSpeed = 600,
  ballGravity = 1250
// The muzzle of the salt gun, relative to the player's feet.
export const saltMuzzle = { x: 43, y: -15 }
// A fixed fan: the central grain keeps its original trajectory, the edges
// spread by 37.5 pixels either way over half a second. No target sampling.
const saltFan = [
  [560, 0],
  [515, -36],
  [530, 36],
  [490, -75],
  [475, 75],
] as const
const saltDurationTicks = Math.round(3 / dt)
export const passageDuration = { rewind: 5.4, forward: 2.25, bridge: 4.5 }
export const stageLives = 3
export class Run {
  private emit: Notify
  score = 0
  elapsed = 0
  falls = 0
  lives = stageLives
  finished = false
  shower = 0
  kite = 0
  private departed = false
  passage?: { kind: keyof typeof passageDuration; age: number }
  // Traffic is not an enemy: no stomp, targeting or horn response.
  scooters: (ScooterRoute & { x: number })[] = []
  bikeDock?: number
  honkedAt = -Infinity
  get nearbyDock() {
    const lane = this.stage.biclown
    if (!lane || this.support?.type !== 'cycle' || this.wait || this.gameOver) return undefined
    return [lane.pickup, lane.dropoff].find((x) => Math.abs(this.x - x) <= 52)
  }
  get onBike() {
    return !!this.stage.biclown && this.bikeDock === undefined
  }
  index = 0
  stage = stages[0]
  clock = 0
  checkpoint = false
  count?: Count
  goalTime: number | null = null
  goalFrom = { x: 0, y: 0 }
  fireballs: Item[] = []
  private fireTicks = 0
  get fireReady() {
    return this.fireTicks > 0
  }
  private lastSave?: Save
  get keeper() {
    return keeperPose(this.goalX, this.goalTime ?? this.clock, this.lineup, this.lastSave)
  }
  shot?: Shot
  private kickRequested = false
  crystals: Item[] = []
  private saltTicks = 0
  private lastLaunch = -Infinity
  get recoil() {
    return Math.max(0, 1 - (this.clock - this.lastLaunch) / 0.12)
  }
  shards: { x: number; y: number; readonly vx: number; readonly vy: number; ticks: number }[] = []
  get saltPower() {
    return this.saltTicks / saltDurationTicks
  }
  items: Item[] = []
  platforms: Platform[] = []
  enemies: Enemy[] = []
  support?: Platform
  x = 0
  y = 0
  vx = 0
  vy = 0
  face = 1
  wait = 0
  private buffer = 0
  private grace = 0
  lastSpring?: { x: number; y: number; time: number }
  private spring = false
  private carrier?: Platform
  readonly lineup: number
  constructor(emit: Notify = () => {}, initialStage = 0, lineup = 0) {
    this.lineup = lineup
    this.emit = emit
    this.enter(initialStage)
  }
  get gameOver() {
    return this.lives === 0 && !this.wait
  }
  retry() {
    if (!this.gameOver) return
    // Replay only this stage: its biscuits become available again, not duplicates.
    this.score -= this.items.length - this.remaining
    this.enter(this.index, true)
  }
  enter(index: number, retry = false) {
    this.lives = stageLives
    this.shower = 0
    this.kite = 0
    this.departed = false
    this.index = index
    this.stage = stages[index]
    this.passage = !retry && this.stage.place === 'lu' ? { kind: 'rewind', age: 0 } : undefined
    this.clock = 0
    this.checkpoint = false
    this.count = undefined
    this.items = this.stage.biscuits.map(([x, y]) => ({ x, y, taken: false }))
    this.spawn()
    this.emit('enter')
  }
  spawn() {
    this.crystals = (this.stage.crystals ?? []).map(([x, y]) => ({ x, y, taken: false }))
    this.saltTicks = 0
    this.lastLaunch = -Infinity
    this.shards = []
    this.honkedAt = -Infinity
    this.scooters = (this.stage.biclown?.traffic ?? []).map((route) => ({ ...route, x: route.from }))
    this.bikeDock = this.stage.biclown?.pickup
    this.lastSpring = undefined
    this.fireballs = (this.stage.fireballs ?? []).map(([x, y]) => ({ x, y, taken: false }))
    this.fireTicks = 0
    this.lastSave = undefined
    this.goalTime = null
    this.shot = undefined
    this.kickRequested = false
    this.platforms = this.stage.platforms.map((p) => ({ ...p }))
    this.enemies = this.stage.enemies.map(([kind, start, y, range]) => ({
      kind,
      x: start,
      start,
      y,
      homeY: y,
      facing: -1,
      range,
    }))
    if (this.count) {
      this.count = new Count()
      this.enemies = []
    }
    this.x = this.count ? courtyard.left : this.checkpoint ? this.stage.restart : 76
    this.y = 0
    this.vx = 0
    this.vy = 0
    this.face = 1
    this.support = this.platforms.find((p) => p.x <= this.x && p.x + p.w >= this.x)
    this.buffer = 0
    this.grace = 0
    this.spring = false
    this.wait = 0
    this.carrier = undefined
  }
  get goalX() {
    return this.stage.end - 70
  }
  get onPitch() {
    return this.stage.platforms[0].type === 'pitch'
  }
  isTackling(enemy: Enemy) {
    return !enemy.dead && enemy.challenge?.pose === 'slide'
  }
  action() {
    if (this.passage || this.wait || this.gameOver || this.finished || this.shower) return
    if (this.saltTicks) return this.fireSalt()
    if (this.onPitch && !this.shot && this.goalTime === null) this.kickRequested = true
    const lane = this.stage.biclown
    if (!lane) return
    const dock = this.nearbyDock
    if (this.onBike) {
      if (dock !== lane.dropoff) return this.honk()
      this.bikeDock = dock
    } else if (dock !== undefined && dock === this.bikeDock) {
      this.bikeDock = undefined
    } else return
    this.emit('bell', this.x, this.y - 32)
  }
  private honk() {
    const x = this.x + this.face * 23,
      y = this.y - 34
    this.honkedAt = this.clock
    this.emit('honk', x, y)
    // One short pulse from the horn, not a moving shield around the rider.
    for (const e of this.enemies) {
      if (e.kind !== 'pigeon' || e.dead || e.fleeing || Math.hypot(e.x - x, e.y - 12 - y) > 96) continue
      e.fleeing = true
      e.facing = e.x < x ? -1 : 1
    }
  }
  private fireSalt() {
    if (this.clock - this.lastLaunch < 0.16) return
    this.lastLaunch = this.clock
    const x = this.x + this.face * saltMuzzle.x,
      y = this.y + saltMuzzle.y
    for (const [speed, vy] of saltFan) this.shards.push({ x, y, vx: speed * this.face, vy, ticks: 0 })
    this.emit('launch', x, y)
  }
  private advanceShards() {
    for (let i = this.shards.length - 1; i >= 0; i--) {
      const shot = this.shards[i]
      // On the first tick include the length of the barrel for point-blank shots.
      const from = shot.x - (shot.ticks === 0 ? Math.sign(shot.vx) * saltMuzzle.x : 0)
      const oldY = shot.y
      shot.x += shot.vx * dt
      shot.y += shot.vy * dt
      shot.ticks++
      // Like the player's feet, descending grains land on one-way platforms.
      if (shot.vy > 0) {
        const floor = this.platforms.find(
          (p) =>
            shot.x >= p.x &&
            shot.x <= p.x + p.w &&
            oldY < p.y &&
            shot.y >= p.y &&
            (p.crackedAt === undefined || this.clock - p.crackedAt < saltDelay),
        )
        if (floor) {
          this.shards.splice(i, 1)
          this.emit('saltDust', shot.x, floor.y)
          continue
        }
      }
      const left = Math.min(from, shot.x),
        right = Math.max(from, shot.x)
      const boss = this.count
      if (boss && boss.x >= left - 22 && boss.x <= right + 22 && shot.y >= -boss.height - 4 && shot.y <= 4) {
        this.shards.splice(i, 1)
        if (this.damageCount(boss)) return
        if (shot.vy === 0) this.emit('block', shot.x, shot.y)
        continue
      }
      const hit = this.enemies.find((e) => {
        if (e.dead || e.fleeing) return false
        const dx = Math.max(0, left - e.x, e.x - right),
          dy = shot.y - e.y
        if (e.kind === 'wasp')
          return (
            (dx <= 23 && dy >= -28 && dy <= 2) ||
            (dx <= rotor.radius && Math.abs(dy + rotor.height) <= rotor.halfThickness + 4)
          )
        return dx <= 15 && dy >= (armored(e.kind) ? -35 : -25) && dy <= 4
      })
      if (hit) {
        hit.dead = true
        this.emit('shatter', hit.x, hit.y - 14)
      }
      if (hit || shot.ticks >= 0.5 / dt) this.shards.splice(i, 1)
    }
  }
  private damageCount(boss: Count) {
    if (!boss.hit()) return false
    this.crystals = []
    this.shards = []
    this.saltTicks = 0
    this.emit(boss.beaten ? 'blast' : 'breakArmor', boss.x, -32)
    return true
  }
  private duel(oldY: number) {
    if (!this.count) {
      if (this.x < courtyard.left) return
      this.count = new Count()
      this.enemies = []
      this.checkpoint = true
      this.emit('duel', courtyard.left, -32)
    }
    const boss = this.count
    this.x = Math.max(courtyard.left, Math.min(courtyard.right, this.x))
    const cue = boss.advance(dt)
    if (cue) {
      if (cue === 'open') {
        // One fresh crystal per opening, on the safe side of the courtyard.
        this.crystals = [{ x: boss.crystalX, y: -32, taken: false }]
      }
      this.emit(cue, boss.x, -24)
    }
    if (
      boss.vulnerable &&
      this.vy > 0 &&
      oldY <= -boss.height &&
      this.y >= -boss.height &&
      Math.abs(this.x - boss.x) < 31
    ) {
      this.damageCount(boss)
      this.vy = -310
      this.spring = true
      this.y = -boss.height
    }
    if (boss.touches(this.x, this.y)) this.fall()
  }
  private scoreGoal(x: number, y: number) {
    if (this.shot?.fire) this.emit('blast', this.goalX + 18, -26)
    this.fireTicks = 0
    this.goalTime = this.clock
    this.vx = 0
    this.face = 1
    this.goalFrom = { x, y }
    this.shot = undefined
    this.emit('goal', this.goalX + 20, -29)
  }
  private trySave(x: number, y: number) {
    if (x < this.goalX - 60) return false
    const keeper = this.keeper
    if (!keeper.ready || x < keeper.x - 16 || x > keeper.x + 12 || y < -51 + 16 * keeper.low) return false
    this.lastSave = { at: this.clock, x: keeper.x, low: keeper.low }
    // The beaten defender tracks back, leaving room to chase the clearance.
    const target = this.x - 76
    for (const e of this.enemies) {
      if (e.dead || Math.abs(target - e.start) >= 60) continue
      e.retreatTo = Math.min(e.x, target - 68)
      e.challenge = undefined
    }
    this.shot = { x, y, vy: 0, age: 0, direction: -1, fire: false, clearance: { x, y, target } }
    this.emit('save', x, y)
    return true
  }
  // Unlike a rebound off a defender, this ball stays loose until retrieved.
  private advanceClearance(ball: Shot, clearance: NonNullable<Shot['clearance']>) {
    const { x, y, target } = clearance
    const p = Math.min(1, ball.age / 0.64)
    ball.x = x + (target - x) * p * (2 - p)
    if (p === 1) ball.y = -10
    else if (p < 0.6) {
      const arc = p / 0.6
      ball.y = y + (-10 - y) * arc - 47 * 4 * arc * (1 - arc)
    } else {
      ball.y = -10 - 12 * Math.sin((Math.PI * (p - 0.6)) / 0.4)
    }
    if (p >= 0.6 && Math.abs(ball.x - this.x) < 20 && Math.abs(ball.y - this.y + 12) < 21)
      this.shot = undefined
  }
  private kickSpeedY(x: number, y: number) {
    const distance = this.goalX - x
    if (this.face < 0 || distance > 158 || distance <= 0) return this.support ? -110 : 60
    // In the box a standing kick lifts over a crouching keeper. A volley
    // from above the crossbar dips back under it, with no extra control.
    if (this.support) return -305
    const flight = Math.ceil(distance / (shotSpeed * dt)) * dt
    return (-53 - y) / flight - (ballGravity / 2) * (flight + dt)
  }
  private advanceBall() {
    if (this.goalTime !== null) return
    const footX = this.x + this.face * 20,
      footY = this.y - 11
    if (this.kickRequested) {
      this.kickRequested = false
      // Judge the timing at the kick, not after Mario runs closer to the defender.
      this.shot = {
        x: footX,
        y: footY,
        fire: this.fireReady,
        vy: this.kickSpeedY(footX, footY),
        direction: this.face,
        age: 0,
        exposed: this.enemies.find(
          (e) => this.isTackling(e) && Math.abs(e.x - this.x) < 145 && (e.x - this.x) * this.face > 0,
        ),
      }
      this.emit(this.shot.fire ? 'fireKick' : 'kick', footX, footY)
    }
    const ball = this.shot
    if (!ball) {
      if (this.face > 0 && this.trySave(footX, footY)) return
      if (footX >= this.goalX && footY >= -61) this.scoreGoal(footX, footY)
      return
    }
    ball.age += dt
    if (ball.clearance) return this.advanceClearance(ball, ball.clearance)
    if (ball.rebound) {
      const { x, y, time } = ball.rebound
      const p = Math.min(1, (ball.age - time) / 0.32)
      ball.x = x + (footX - x) * p
      ball.y = y + (footY - y) * p - 45 * Math.sin(p * Math.PI)
      if (p === 1) this.shot = undefined
      return
    }
    ball.x += ball.direction * shotSpeed * dt
    if (ball.fire) {
      // Even in midair the charged kick dives towards the first defender.
      ball.y += Math.max(-480 * dt, Math.min(480 * dt, -18 - ball.y))
    } else {
      ball.vy += ballGravity * dt
      ball.y += ball.vy * dt
      if (ball.y >= -10) {
        ball.y = -10
        ball.vy = -Math.min(105, ball.vy * 0.65)
      }
    }
    if (ball.direction > 0 && this.trySave(ball.x, ball.y)) return
    if (ball.direction > 0 && ball.x >= this.goalX && ball.y >= -61) {
      this.scoreGoal(ball.x, ball.y)
      return
    }
    const hit = this.enemies.find(
      (e) =>
        !e.dead &&
        Math.abs(e.x - ball.x) < (ball.fire ? 32 : 23) &&
        Math.abs(e.y - 14 - ball.y) < (ball.fire ? 36 : 22),
    )
    if (hit && (ball.fire || hit === ball.exposed)) {
      hit.dead = true
      hit.launched = { at: this.clock, direction: ball.direction, fire: ball.fire }
      this.emit(ball.fire ? 'blast' : 'tackle', hit.x, hit.y - 16)
    } else if (hit) {
      hit.blockedAt = this.clock
      this.emit('block', ball.x, ball.y)
    }
    // Fire beats a block, but still rebounds at the first contact.
    if (hit || ball.age >= 0.48 || ball.x <= 10 || ball.x >= this.goalX + 50) {
      ball.rebound = { x: ball.x, y: ball.y, time: ball.age }
    }
  }
  get perfect() {
    return this.score === total
  }
  get remaining() {
    return this.items.filter((item) => !item.taken).length
  }
  private collect(items: Item[], kind: 'crystal' | 'biscuit' | 'ignite') {
    for (const item of items) {
      if (item.taken || Math.abs(item.x - this.x) >= 19 || Math.abs(item.y - this.y + 15) >= 24) continue
      item.taken = true
      if (kind === 'crystal') this.saltTicks = saltDurationTicks
      else if (kind === 'ignite') this.fireTicks = fireDurationTicks
      else this.score++
      this.emit(kind, item.x, item.y)
    }
  }
  private movePlatforms(axis: number) {
    for (const p of this.platforms) {
      if (p.lift) {
        p.previousY = p.y
        p.y = p.lift.center + Math.sin(this.clock * 2.7 + p.x * 0.018) * p.lift.range
        if (this.support === p) this.y = p.y
      }
      if (this.support === p && p.crackedAt !== undefined && this.clock - p.crackedAt >= saltDelay)
        this.support = undefined
      if (!p.stop || !p.active) continue
      const dx = Math.min(p.stop - p.x, dt * 114)
      p.x += dx
      if (this.support === p || (this.carrier === p && !axis)) this.x += dx
    }
  }
  // Clearance under each die, shared by the animation and collision checks.
  get presses() {
    return (this.stage.presses ?? []).map(([x, offset]) => {
      const phase = (this.clock + offset) % 2.4
      const lift = Math.min(1, Math.max(0, (phase - 0.58) / 0.44), Math.max(0, (2.4 - phase) / 0.32))
      return { x, clearance: Math.round(104 * lift * lift), phase }
    })
  }
  // The foam at the base warns of the next wave. Both drawing and collision
  // use the same height, including while it recedes.
  get waves() {
    if (!this.stage.waves) return []
    return this.stage.waves.map(([x, offset]) => {
      const y = this.platforms.find((p) => p.x <= x && x < p.x + p.w)!.y
      const phase = (this.clock + offset) % 2.5
      const height = phase < 1 ? 68 * Math.sin(phase * Math.PI) : 0
      return { x, y, height, warning: phase > 1.92 }
    })
  }
  jump() {
    if (!this.passage) this.buffer = 0.13
  }
  fall() {
    if (this.passage || this.wait || !this.lives || this.finished) return
    this.lives--
    this.wait = 0.42
    this.falls++
    this.emit('fall', this.x, Math.min(33, this.y))
  }
  tick(axis: number, held: boolean) {
    if (this.finished || this.gameOver) return
    // Run the travel sequences on fixed ticks, independently of the stage timer and physics.
    if (this.passage) {
      const reel = this.passage
      reel.age += dt
      if (reel.kind === 'rewind' && reel.age >= 0.65 && reel.age - dt < 0.65) this.emit('rewind')
      if (reel.age >= passageDuration[reel.kind]) {
        this.passage = undefined
        if (reel.kind === 'rewind') this.emit('projector')
        else this.enter(this.index + 1)
      }
      return
    }
    if (this.goalTime !== null) {
      this.clock += dt
      // A volley can score in midair. Finish the landing before leaving the pitch.
      if (!this.support) {
        this.vy += 860 * dt
        this.y = Math.min(0, this.y + this.vy * dt)
        if (this.y === 0) this.support = this.platforms[0]
      }
      if (this.clock - this.goalTime >= 2.4) this.enter(this.index + 1)
      return
    }
    if (this.kite > 0) {
      this.kite += dt
      if (this.kite >= 1.8) this.enter(this.index + 1)
      return
    }
    if (this.saltTicks > 0) this.saltTicks--
    if (this.fireTicks > 0) this.fireTicks--
    if (this.shower > 0) {
      this.shower += dt
      if (this.shower >= 3.2) this.enter(this.index + 1)
      return
    }
    this.clock += dt
    this.elapsed += dt
    if (this.wait > 0) {
      this.wait = Math.max(0, this.wait - dt)
      if (!this.wait && this.lives) this.spawn()
      return
    }
    if (this.count?.beaten) {
      axis = this.count.pose === 'gone' ? Math.sign(this.stage.end - this.x) : 0
      this.buffer = 0
    }
    const oldY = this.y
    this.movePlatforms(axis)
    if (axis) this.face = axis
    const accel = this.onBike ? (this.support ? 1050 : 710) : this.support ? 1740 : 1110
    const target = axis * (this.onBike ? 244 : this.onPitch ? 195 : 166)
    this.vx += Math.max(-accel * dt, Math.min(accel * dt, target - this.vx))
    if (this.shot?.clearance && this.x >= this.goalX - 66) this.vx = Math.min(0, this.vx)
    if (this.support) this.grace = 0.095
    if (this.buffer > 0 && this.grace > 0) {
      this.carrier = this.support?.stop ? this.support : undefined
      this.vy = -388
      this.support = undefined
      this.buffer = 0
      this.grace = 0
      this.spring = false
      this.emit('jump', this.x, this.y)
    }
    this.buffer -= dt
    this.grace -= dt
    const previousX = this.x
    this.x = Math.max(10, this.x + dt * (this.vx + (this.support?.speed || 0)))
    this.x = Math.min(this.x, this.count ? courtyard.right : this.stage.end + 24)
    // Prevent walking off a moving vehicle by accident. Jumping is still free.
    if (this.support?.stop && this.support.x < this.support.stop)
      this.x = Math.min(this.x, this.support.x + this.support.w - 12)
    if (!held && !this.spring && this.vy < -210) this.vy = -210
    this.vy += 860 * dt
    this.y += this.vy * dt
    this.support = undefined
    for (const p of this.platforms) {
      if (this.x < p.x - 6 || this.x > p.x + p.w + 6) continue
      // Compare feet and roof at matching instants, even when both moved this tick.
      if (oldY > (p.previousY ?? p.y) || this.y < p.y) continue
      if (p.crackedAt !== undefined && this.clock - p.crackedAt >= saltDelay) continue
      if (p.type === 'salt') p.crackedAt ??= this.clock
      this.y = p.y
      this.vy = 0
      this.support = p
      this.carrier = undefined
      p.active = true
    }
    if (this.support) {
      if (!this.checkpoint && this.x >= this.stage.restart) {
        this.checkpoint = true
        this.emit('flag', this.stage.restart, -30)
      }
      for (const [x, y] of this.stage.springs ?? []) {
        if (this.y === y && Math.abs(this.x - x) < 16) {
          this.vy = -550
          this.support = undefined
          this.spring = true
          this.grace = 0
          this.lastSpring = { x, y, time: this.clock }
          this.emit('spring', x, y)
        }
      }
    }
    if (this.stage.place === 'nazaire' && !this.departed && previousX < 125 && this.x >= 125) {
      this.departed = true
      this.emit('horn')
    }
    this.collect(this.crystals, 'crystal')
    this.collect(this.items, 'biscuit')
    this.collect(this.fireballs, 'ignite')
    if (
      this.y > 52 ||
      (this.stage.presses &&
        this.presses.some((p) => Math.abs(p.x - this.x) < 37 && this.y - 32 < -p.clearance)) ||
      (this.stage.waves &&
        this.waves.some((w) => w.height > 4 && Math.abs(w.x - this.x) < 19 && this.y > w.y - w.height))
    ) {
      this.fall()
      return
    }
    for (const [index, e] of this.enemies.entries()) {
      if (e.dead) continue
      if (e.kind === 'defender') defend(e, index, this)
      else moveEnemy(e, this.clock)
    }
    // Resolve a last-moment shot before checking the sliding tackle.
    if (this.onPitch) {
      this.advanceBall()
      if (this.goalTime !== null) return
    }
    if (this.stage.place === 'castle') {
      this.duel(oldY)
      if (this.wait) return
    }
    this.advanceShards()
    for (const rider of this.scooters) {
      if (rider.x <= rider.to || (rider.x === rider.from && (this.x < rider.trigger || this.x > rider.from)))
        continue
      rider.x -= rider.speed * dt
      const dx = Math.abs(this.x - rider.x)
      if (rider.x > rider.to && this.y >= -45 && this.y < 24 && dx <= (this.onBike ? 34 : 22)) {
        this.fall()
        return
      }
    }
    for (const e of this.enemies) {
      if (e.dead || e.fleeing) continue
      if (e.kind === 'guard') {
        const ahead = (this.x - e.x) * e.facing
        const feet = this.y - e.y + lance.height
        // The helmet remains stompable. Only the forward lance extends the body hitbox.
        if (
          ahead > 19 &&
          ahead <= lanceReach(e, this.clock) + 8 &&
          feet >= -lance.halfBlade &&
          feet <= 30 + lance.halfBlade
        ) {
          this.fall()
          return
        }
      }
      if (e.kind === 'serpent' || e.kind === 'specter' || e.kind === 'gargoyle') {
        const serpent = e.kind === 'serpent'
        if (
          Math.abs(this.x - e.x) < (serpent ? 22 : 24) &&
          this.y > e.y - (serpent ? 17 : 36) &&
          this.y < (serpent ? 25 : e.y + 29)
        ) {
          this.fall()
          return
        }
        continue
      }
      if (e.kind === 'wasp') {
        if (touchesWasp(Math.abs(this.x - e.x), this.y - e.y)) {
          this.fall()
          return
        }
        continue
      }
      const height = this.onPitch
        ? this.isTackling(e)
          ? 31
          : 40
        : e.kind === 'fish'
          ? 30
          : armored(e.kind)
            ? 31
            : 20
      if (e.kind === 'fish' && e.y - height >= channelY) continue
      // A worm's low, segmented tail extends beyond the usual stomp box.
      // Count a landing even when the sand caught our feet on this same tick.
      const ontoWorm = e.kind === 'worm' && oldY < e.y && this.vy >= 0
      if (
        Math.abs(this.x - e.x) > (ontoWorm ? 27 : this.onBike ? 26 : 19) ||
        this.y < e.y - height ||
        this.y > e.y + (this.onBike ? 40 : 24)
      )
        continue
      if (ontoWorm || (oldY <= e.y - 14 && this.vy >= 0 && !this.onPitch && !armored(e.kind))) {
        e.dead = true
        this.support = undefined
        this.vy = -285
        this.spring = true
        this.emit('stomp', e.x, e.y - 10)
      } else {
        this.fall()
        return
      }
    }
    if (
      !this.onPitch &&
      this.support &&
      (this.count ? Math.abs(this.x - this.stage.end) < 2 : this.x >= this.stage.end)
    ) {
      if (this.index === stages.length - 1) {
        if (this.count?.pose !== 'gone') return
        this.x = this.stage.end
        this.face = 1
        this.finished = true
        this.emit('win', this.x, this.y - 32)
      } else if (this.stage.place === 'lu') {
        this.passage = { kind: 'forward', age: 0 }
        this.face = 1
        this.vx = 0
        this.shards = []
        this.saltTicks = 0
        this.emit('chime')
      } else if (this.stage.place === 'baule') {
        this.kite = dt
        this.vx = 0
        this.emit('kite', this.x, this.y - 32)
      } else if (this.stage.place === 'nazaire') {
        this.passage = { kind: 'bridge', age: 0 }
        this.vx = 0
        this.emit('bridge')
      } else if (this.stage.place === 'machines') {
        this.shower = dt
        this.vx = 0
        this.emit('shower', this.x, this.y - 32)
      } else this.enter(this.index + 1)
    }
  }
}
