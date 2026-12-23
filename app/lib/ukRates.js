// Brytyjskie stawki orientacyjne 2026 (GBP). JEDNO miejsce: czyta je prompt AI i strona /en.
// Zebrane 23.12.2026 z publicznych cenników: Checkatrade, MyBuilder, MyJobQuote, Fantastic Services,
// BookaBuilderUK, Less.co.uk, bidmyjob. Tam, gdzie źródła się różnią, bierzemy przedział powtarzający się w kilku.
// Poziom: średnia UK poza Londynem. `inc` = czy cena zawiera materiał.
export const UK_RATES = [
  { name: 'Painting walls and ceilings, 2 coats', min: 10, max: 20, unit: '/m²', inc: 'incl. standard trade paint' },
  { name: 'Plaster skim over a sound wall', min: 15, max: 25, unit: '/m²', inc: 'incl. materials' },
  { name: 'Re-plaster (backing coat and skim)', min: 25, max: 45, unit: '/m²', inc: 'incl. materials' },
  { name: 'Tiling, standard tiles', min: 25, max: 55, unit: '/m²', inc: 'labour only' },
  { name: 'Tiling, large format or natural stone', min: 45, max: 90, unit: '/m²', inc: 'labour only' },
  { name: 'Laminate flooring, supplied and fitted', min: 25, max: 55, unit: '/m²', inc: 'incl. materials' },
  { name: 'LVT flooring, supplied and fitted', min: 40, max: 90, unit: '/m²', inc: 'incl. materials' },
  { name: 'Lifting old tiles or glued flooring', min: 10, max: 20, unit: '/m²', inc: 'labour only' },
  { name: 'Old bathroom removal', min: 600, max: 1000, unit: '', inc: 'whole room' },
  { name: 'Toilet installation', min: 175, max: 350, unit: '', inc: 'labour only' },
  { name: 'Basin installation', min: 100, max: 275, unit: '', inc: 'labour only' },
  { name: 'Bath installation', min: 250, max: 400, unit: '', inc: 'labour only' },
  { name: 'Shower installation', min: 250, max: 750, unit: '', inc: 'labour only' },
  { name: 'New double socket on an existing circuit', min: 80, max: 160, unit: '', inc: 'supplied and fitted' },
  { name: 'Replacing an extractor fan', min: 100, max: 250, unit: '', inc: 'supplied and fitted' },
  { name: 'Kitchen fitting, average kitchen', min: 1700, max: 3000, unit: '', inc: 'labour only' },
]

export const UK_TOTALS = [
  { room: 'Bathroom, 4–6 m²', min: 5000, max: 10000, note: 'full refit with materials, mid-range' },
  { room: 'Kitchen, about 10 m²', min: 8000, max: 18000, note: 'mid-range units, worktop and appliances, fitted' },
  { room: 'Room, 15–20 m²', min: 1500, max: 4000, note: 'skim, paint and new laminate floor' },
]

export const UK_ROOMS = ['Bathroom', 'Kitchen', 'Bedroom', 'Living room', 'Hallway', 'Whole flat or house']

export const gbp = (n) => `£${Number(n ?? 0).toLocaleString('en-GB')}`
