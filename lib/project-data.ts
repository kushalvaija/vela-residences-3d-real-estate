export type TowerId = 'north' | 'south'
export type Availability = 'available' | 'reserved' | 'sold'
export type PlanType = 'one-bed' | 'two-bed' | 'three-corner' | 'penthouse'

export interface Tower {
  id: TowerId
  name: string
  levels: number
  position: [number, number, number]
  size: [number, number]
  rotation: number
}

export interface Room {
  label: string
  x: number
  y: number
  w: number
  h: number
  kind?: 'wet' | 'outdoor' | 'service'
}

export interface PlanLayout {
  type: PlanType
  name: string
  bedrooms: number
  bathrooms: number
  balconies: number
  areaSqm: number
  terraceSqm: number
  basePrice: number
  rooms: Room[]
  width: number
  height: number
}

export interface Apartment {
  id: string
  code: string
  tower: TowerId
  level: number
  plan: PlanLayout
  orientation: string
  view: string
  availability: Availability
  price: number
  shape: { x: number; y: number; w: number; h: number }
  balcony: { x: number; y: number; w: number; h: number }
}

export const PROJECT = {
  name: 'Vela',
  fullName: 'Vela Residences',
  tagline: 'Two towers. One horizon over Marina Point.',
  location: 'Marina Point, Harbour District',
  completion: 'Q4 2028',
}

export const FLOOR_HEIGHT = 1

export const TOWERS: Tower[] = [
  { id: 'north', name: 'North Tower', levels: 24, position: [-5.2, 0, -2.2], size: [6.4, 6.4], rotation: 0.12 },
  { id: 'south', name: 'South Tower', levels: 18, position: [5.4, 0, 2.6], size: [6.4, 6.4], rotation: -0.12 },
]

export const PODIUM_HEIGHT = 1.2

export const PLANS: Record<PlanType, PlanLayout> = {
  'one-bed': {
    type: 'one-bed',
    name: '1 Bed + Study',
    bedrooms: 1,
    bathrooms: 1,
    balconies: 1,
    areaSqm: 64,
    terraceSqm: 8,
    basePrice: 610000,
    width: 100,
    height: 70,
    rooms: [
      { label: 'Living & Dining', x: 0, y: 0, w: 58, h: 42 },
      { label: 'Kitchen', x: 58, y: 0, w: 42, h: 22 },
      { label: 'Study', x: 58, y: 22, w: 42, h: 20 },
      { label: 'Bedroom', x: 0, y: 42, w: 46, h: 28 },
      { label: 'Bath', x: 46, y: 42, w: 22, h: 28, kind: 'wet' },
      { label: 'Entry', x: 68, y: 42, w: 32, h: 28, kind: 'service' },
    ],
  },
  'two-bed': {
    type: 'two-bed',
    name: '2 Bed Bay View',
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    areaSqm: 92,
    terraceSqm: 12,
    basePrice: 890000,
    width: 100,
    height: 70,
    rooms: [
      { label: 'Living & Dining', x: 0, y: 0, w: 56, h: 38 },
      { label: 'Kitchen', x: 56, y: 0, w: 22, h: 38 },
      { label: 'Bedroom 2', x: 78, y: 0, w: 22, h: 38 },
      { label: 'Primary Suite', x: 0, y: 38, w: 40, h: 32 },
      { label: 'Ensuite', x: 40, y: 38, w: 18, h: 32, kind: 'wet' },
      { label: 'Bath', x: 58, y: 38, w: 16, h: 32, kind: 'wet' },
      { label: 'Entry', x: 74, y: 38, w: 26, h: 32, kind: 'service' },
    ],
  },
  'three-corner': {
    type: 'three-corner',
    name: '3 Bed Corner',
    bedrooms: 3,
    bathrooms: 2,
    balconies: 2,
    areaSqm: 128,
    terraceSqm: 18,
    basePrice: 1340000,
    width: 100,
    height: 70,
    rooms: [
      { label: 'Living', x: 0, y: 0, w: 40, h: 40 },
      { label: 'Dining', x: 40, y: 0, w: 24, h: 40 },
      { label: 'Kitchen', x: 64, y: 0, w: 18, h: 26 },
      { label: 'Pantry', x: 64, y: 26, w: 18, h: 14, kind: 'service' },
      { label: 'Bedroom 3', x: 82, y: 0, w: 18, h: 40 },
      { label: 'Primary Suite', x: 0, y: 40, w: 34, h: 30 },
      { label: 'Ensuite', x: 34, y: 40, w: 16, h: 30, kind: 'wet' },
      { label: 'Bedroom 2', x: 50, y: 40, w: 24, h: 30 },
      { label: 'Bath', x: 74, y: 40, w: 12, h: 30, kind: 'wet' },
      { label: 'Entry', x: 86, y: 40, w: 14, h: 30, kind: 'service' },
    ],
  },
  penthouse: {
    type: 'penthouse',
    name: '4 Bed Sky Penthouse',
    bedrooms: 4,
    bathrooms: 4,
    balconies: 3,
    areaSqm: 286,
    terraceSqm: 64,
    basePrice: 3950000,
    width: 100,
    height: 70,
    rooms: [
      { label: 'Grand Living', x: 0, y: 0, w: 42, h: 36 },
      { label: 'Dining', x: 42, y: 0, w: 22, h: 36 },
      { label: 'Chef Kitchen', x: 64, y: 0, w: 18, h: 24 },
      { label: 'Scullery', x: 64, y: 24, w: 18, h: 12, kind: 'service' },
      { label: 'Media', x: 82, y: 0, w: 18, h: 36 },
      { label: 'Primary Suite', x: 0, y: 36, w: 28, h: 34 },
      { label: 'Spa Ensuite', x: 28, y: 36, w: 14, h: 34, kind: 'wet' },
      { label: 'Bedroom 2', x: 42, y: 36, w: 18, h: 34 },
      { label: 'Bedroom 3', x: 60, y: 36, w: 16, h: 34 },
      { label: 'Bath', x: 76, y: 36, w: 10, h: 34, kind: 'wet' },
      { label: 'Bedroom 4', x: 86, y: 36, w: 14, h: 34 },
    ],
  },
}

export const TOUR_ROOMS = [
  { id: 'living', name: 'Living Room', src: '/panoramas/lebombo.jpg', note: 'Full-height glazing facing the marina' },
  { id: 'kitchen', name: 'Kitchen & Lounge', src: '/panoramas/kiara_interior.jpg', note: 'Open kitchen with breakfast bar' },
  { id: 'bedroom', name: 'Primary Bedroom', src: '/panoramas/hotel_room.jpg', note: 'Blackout drapery and walk-in wardrobe' },
] as const

function hash(input: string) {
  let h = 2166136261
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0) / 4294967295
}

function availabilityFor(seed: string): Availability {
  const r = hash(seed)
  if (r < 0.58) return 'available'
  if (r < 0.8) return 'reserved'
  return 'sold'
}

export function isPenthouseLevel(tower: Tower, level: number) {
  return level > tower.levels - 2
}

export function getTower(id: TowerId) {
  return TOWERS.find((t) => t.id === id) ?? TOWERS[0]
}

export function levelLabel(level: number) {
  return `Level ${level}`
}

const STANDARD_UNITS: Array<{
  suffix: string
  type: PlanType
  orientation: string
  view: string
  shape: Apartment['shape']
  balcony: Apartment['balcony']
}> = [
  { suffix: 'A', type: 'three-corner', orientation: 'North-west', view: 'Harbour & city', shape: { x: 0, y: 0, w: 210, h: 170 }, balcony: { x: -14, y: 20, w: 14, h: 120 } },
  { suffix: 'B', type: 'two-bed', orientation: 'North-east', view: 'Open bay', shape: { x: 210, y: 0, w: 190, h: 170 }, balcony: { x: 240, y: -14, w: 130, h: 14 } },
  { suffix: 'C', type: 'three-corner', orientation: 'South-east', view: 'Gardens & bay', shape: { x: 190, y: 230, w: 210, h: 170 }, balcony: { x: 400, y: 260, w: 14, h: 120 } },
  { suffix: 'D', type: 'one-bed', orientation: 'South-west', view: 'Landscaped podium', shape: { x: 0, y: 230, w: 190, h: 170 }, balcony: { x: 30, y: 400, w: 130, h: 14 } },
]

const PENTHOUSE_UNITS: typeof STANDARD_UNITS = [
  { suffix: 'PH1', type: 'penthouse', orientation: 'West', view: 'Panoramic harbour', shape: { x: 0, y: 0, w: 170, h: 400 }, balcony: { x: -14, y: 30, w: 14, h: 340 } },
  { suffix: 'PH2', type: 'penthouse', orientation: 'East', view: 'Panoramic bay', shape: { x: 230, y: 0, w: 170, h: 400 }, balcony: { x: 400, y: 30, w: 14, h: 340 } },
]

export function getApartments(towerId: TowerId, level: number): Apartment[] {
  const tower = getTower(towerId)
  const units = isPenthouseLevel(tower, level) ? PENTHOUSE_UNITS : STANDARD_UNITS
  const floorPremium = 1 + level * 0.012
  return units.map((u) => {
    const plan = PLANS[u.type]
    const code = `${towerId === 'north' ? 'N' : 'S'}${String(level).padStart(2, '0')}-${u.suffix}`
    return {
      id: code,
      code,
      tower: towerId,
      level,
      plan,
      orientation: u.orientation,
      view: u.view,
      availability: availabilityFor(code),
      price: Math.round((plan.basePrice * floorPremium) / 5000) * 5000,
      shape: u.shape,
      balcony: u.balcony,
    }
  })
}

export function availableCount(towerId: TowerId, level: number) {
  return getApartments(towerId, level).filter((a) => a.availability === 'available').length
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
}

export function sqmToSqft(sqm: number) {
  return Math.round(sqm * 10.7639)
}

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  available: 'Available',
  reserved: 'Reserved',
  sold: 'Sold',
}
