// UK renovation calculator (GBP). Labour rates come from ukRates.js, the same source as the AI estimate,
// so the calculator and the photo estimate do not contradict each other.
// Check (mid-range, UK average): bathroom 5 m², kitchen 10 m² and room 16 m² must stay close to UK_TOTALS.
import { UK_RATES } from './ukRates'

export type UkRoom = 'bathroom' | 'kitchen' | 'room' | 'home'
export type UkRegion = 'london' | 'southeast' | 'middle' | 'north'
export type UkStandard = 'budget' | 'mid' | 'premium'
export type UkScope = 'full' | 'light'
export type UkLine = { name: string; min: number; max: number }

export const UK_REGIONS: { value: UkRegion; label: string; mult: [number, number]; diff: string }[] = [
  { value: 'london', label: 'London', mult: [1.2, 1.3], diff: '+20–30%' },
  { value: 'southeast', label: 'South East', mult: [1.05, 1.15], diff: '+5–15%' },
  { value: 'middle', label: 'Midlands, East, South West, Scottish Central Belt', mult: [0.95, 1.05], diff: 'about average' },
  { value: 'north', label: 'North of England, Wales, Northern Ireland, rest of Scotland', mult: [0.85, 0.95], diff: '−5–15%' },
]

export const UK_CALC_ROOMS: { value: UkRoom; label: string; defaultArea: number; minArea: number; maxArea: number }[] = [
  { value: 'bathroom', label: 'Bathroom', defaultArea: 5, minArea: 2, maxArea: 15 },
  { value: 'kitchen', label: 'Kitchen', defaultArea: 10, minArea: 5, maxArea: 30 },
  { value: 'room', label: 'Bedroom or living room', defaultArea: 16, minArea: 6, maxArea: 50 },
  { value: 'home', label: 'Whole flat or house', defaultArea: 70, minArea: 25, maxArea: 250 },
]

export const UK_STANDARDS: { value: UkStandard; label: string }[] = [
  { value: 'budget', label: 'Budget' },
  { value: 'mid', label: 'Mid-range' },
  { value: 'premium', label: 'Premium' },
]

const MATERIALS: Record<UkStandard, [number, number]> = { budget: [0.7, 0.75], mid: [1, 1], premium: [1.6, 1.9] }

export function calculateUk(input: { room: UkRoom; area: number; region: UkRegion; standard: UkStandard; scope: UkScope }) {
  const { room, area, standard, scope } = input
  const [kMin, kMax] = (UK_REGIONS.find((x) => x.value === input.region) ?? UK_REGIONS[2]).mult
  const [mMin, mMax] = MATERIALS[standard]
  const full = scope === 'full'

  // Labour takes the whole regional difference; supply-and-fit rates take half, because materials cost the same everywhere.
  const labour = (name: string, min: number, max: number): UkLine => ({ name, min: min * kMin, max: max * kMax })
  const mixed = (name: string, min: number, max: number): UkLine => ({ name, min: min * (1 + (kMin - 1) / 2), max: max * (1 + (kMax - 1) / 2) })
  const materials = (name: string, min: number, max: number): UkLine => ({ name, min: min * mMin, max: max * mMax })
  const rate = (rateName: string, qty = 1, label = rateName): UkLine => {
    const r = UK_RATES.find((x) => x.name === rateName)
    if (!r) throw new Error(`Unknown UK rate: ${rateName}`)
    return (r.inc === 'incl. materials' || r.inc.startsWith('incl. standard') || r.inc === 'supplied and fitted' ? mixed : labour)(label, r.min * qty, r.max * qty)
  }

  const lines: UkLine[] = []
  if (room === 'bathroom') {
    const side = Math.sqrt(area / 1.3)
    const tiled = area + Math.max(2 * (side + side * 1.3) * 2.4 - 2, area * 2)
    if (full) {
      lines.push(
        rate('Old bathroom removal'),
        rate(standard === 'premium' ? 'Tiling, large format or natural stone' : 'Tiling, standard tiles', tiled, `Tiling walls and floor, about ${Math.round(tiled)} m²`),
        materials('Tiles', 20 * tiled * 1.1, 45 * tiled * 1.1),
        materials('Adhesive, grout, tanking and trims', 300, 500),
        labour('Pipework and lighting changes', 400, 700),
      )
    }
    lines.push(
      rate('Toilet installation'),
      rate('Basin installation'),
      rate('Shower installation'),
      rate('Replacing an extractor fan'),
      materials('Toilet, basin, shower and taps', 1200, 2500),
      rate('Painting walls and ceilings, 2 coats', area, 'Painting the ceiling'),
    )
  } else if (room === 'kitchen') {
    const k = Math.max(area / 10, 0.6)
    if (full) {
      lines.push(
        rate('Kitchen fitting, average kitchen', k, 'Kitchen fitting'),
        labour('Plumbing', 200, 600),
        labour('Electrics', 300, 1000),
        materials('Kitchen units', 2500 * k, 6000 * k),
        materials('Worktop', 500 * k, 2000 * k),
        materials('Appliances', 1500, 4000),
      )
    }
    lines.push(
      rate('LVT flooring, supplied and fitted', area, 'LVT flooring, supplied and fitted'),
      rate('Painting walls and ceilings, 2 coats', area * 3.3, 'Painting walls and ceiling'),
    )
  } else if (room === 'room') {
    if (full) {
      lines.push(
        rate('Plaster skim over a sound wall', area * 3.3, 'Plaster skim, walls and ceiling'),
        rate('Laminate flooring, supplied and fitted', area),
      )
    }
    lines.push(rate('Painting walls and ceilings, 2 coats', area * 3.3, 'Painting walls and ceiling'))
  } else {
    const [a, b] = full ? [800, 1500] : [500, 800]
    const s = standard === 'premium' ? 1.3 : standard === 'budget' ? 0.9 : 1
    lines.push(mixed(full ? 'Full renovation, all trades and materials' : 'Light refurbishment, all trades and materials', a * area * s, b * area * s))
  }

  // Not every item lands at its lowest or highest price at once, so on longer lists
  // each range is pulled 15% towards its middle. Otherwise the total would be unrealistically wide.
  const pull = lines.length > 2 ? 0.15 : 0
  const step = room === 'home' ? 500 : 10
  const rounded = lines.map((l) => {
    const mid = (l.min + l.max) / 2
    const near = (n: number) => Math.round((n + (mid - n) * pull) / step) * step
    return { ...l, min: near(l.min), max: near(l.max) }
  })
  return {
    lines: rounded,
    min: rounded.reduce((s, l) => s + l.min, 0),
    max: rounded.reduce((s, l) => s + l.max, 0),
  }
}
