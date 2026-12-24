'use client'

import { useState } from 'react'
import { calculateUk, UK_CALC_ROOMS, UK_REGIONS, UK_STANDARDS, type UkRegion, type UkRoom, type UkScope, type UkStandard } from '../lib/ukCalc'
import { gbp } from '../lib/ukRates'

const LABEL = 'mb-2 block text-xs font-semibold uppercase tracking-widest text-muted'
const FIELD = 'w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-base text-ink outline-none focus:border-accent-2'
const range = (a: number, b: number) => `${gbp(a)} – ${gbp(b)}`

export default function UkCalculator({ initialRoom = 'bathroom', title = 'Work out your renovation cost' }: { initialRoom?: UkRoom; title?: string }) {
  const [room, setRoom] = useState<UkRoom>(initialRoom)
  const def = UK_CALC_ROOMS.find((r) => r.value === room) ?? UK_CALC_ROOMS[0]
  const [area, setArea] = useState(String(def.defaultArea))
  const [region, setRegion] = useState<UkRegion>('middle')
  const [standard, setStandard] = useState<UkStandard>('mid')
  const [scope, setScope] = useState<UkScope>('full')

  const num = Number(area.replace(',', '.'))
  const ok = area.trim() !== '' && num >= def.minArea && num <= def.maxArea
  const result = ok ? calculateUk({ room, area: num, region, standard, scope }) : null
  // Painting and basic flooring do not depend on the finish level.
  const showStandard = room === 'home' || room === 'bathroom' || (room === 'kitchen' && scope === 'full')
  const light = { bathroom: 'New fittings, keep the tiles', kitchen: 'New floor and paint', room: 'Paint only', home: 'Light refurbishment' }[room]

  const pill = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${active ? 'border-accent-2 bg-accent text-white' : 'border-line-strong bg-surface-2 text-ink-2 hover:border-accent-2'}`

  return (
    <section id="calculator" aria-labelledby="calc-title" className="mb-12 rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent-2">Free · no sign-up</div>
      <h2 id="calc-title" className="mb-6 text-2xl font-bold sm:text-3xl">{title}</h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-5">
          <fieldset>
            <legend className={LABEL}>What are you renovating?</legend>
            <div className="flex flex-wrap gap-2">
              {UK_CALC_ROOMS.map((r) => (
                <button key={r.value} type="button" aria-pressed={room === r.value} onClick={() => { setRoom(r.value); setArea(String(r.defaultArea)) }} className={pill(room === r.value)}>{r.label}</button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="uk-area" className={LABEL}>Floor area (m²)</label>
            <input id="uk-area" type="number" inputMode="decimal" min={def.minArea} max={def.maxArea} step="0.5" value={area} onChange={(e) => setArea(e.target.value)} aria-invalid={!ok} aria-describedby="uk-area-hint" className={FIELD} />
            <p id="uk-area-hint" className={`mt-1 text-xs ${ok ? 'text-muted' : 'text-red-400'}`}>{ok ? `${def.minArea} to ${def.maxArea} m²` : `Enter a value from ${def.minArea} to ${def.maxArea} m²`}</p>
          </div>
          <div>
            <label htmlFor="uk-region" className={LABEL}>Region</label>
            <select id="uk-region" value={region} onChange={(e) => setRegion(e.target.value as UkRegion)} className={FIELD}>
              {UK_REGIONS.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>
          </div>
          <fieldset>
            <legend className={LABEL}>Scope</legend>
            <div className="flex flex-wrap gap-2">
              <button type="button" aria-pressed={scope === 'full'} onClick={() => setScope('full')} className={pill(scope === 'full')}>Full renovation</button>
              <button type="button" aria-pressed={scope === 'light'} onClick={() => setScope('light')} className={pill(scope === 'light')}>{light}</button>
            </div>
          </fieldset>
          {showStandard && (
            <fieldset>
              <legend className={LABEL}>Finish</legend>
              <div className="flex flex-wrap gap-2">
                {UK_STANDARDS.map((s) => <button key={s.value} type="button" aria-pressed={standard === s.value} onClick={() => setStandard(s.value)} className={pill(standard === s.value)}>{s.label}</button>)}
              </div>
            </fieldset>
          )}
        </div>

        <div aria-live="polite">
          {result ? (
            <div className="rounded-2xl border border-accent bg-surface-2 p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-muted">Estimated cost with materials</div>
              <div data-testid="uk-total" className="mt-1 whitespace-nowrap text-[clamp(1.3rem,5.9vw,1.875rem)] font-extrabold tabular-nums">{range(result.min, result.max)}</div>
              <ul className="mt-5 divide-y divide-line text-sm">
                {result.lines.map((l) => (
                  <li key={l.name} className="flex justify-between gap-4 py-2">
                    <span className="text-ink-2">{l.name}</span>
                    <span className="whitespace-nowrap font-semibold tabular-nums">{range(l.min, l.max)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-xl border border-line bg-surface p-4">
                <div className="font-semibold">Want a figure for your own room?</div>
                <p className="mt-1 text-sm text-muted">Add a photo and get a breakdown of the work it needs. 3 free estimates.</p>
                <a href="/en/login?nowe=1&utm_source=calculator" className="mt-3 inline-block rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-hover hover:text-white">Estimate from a photo →</a>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-line bg-surface-2 p-6 text-sm text-muted">Enter the floor area to see the cost.</div>
          )}
          <p className="mt-3 text-xs leading-relaxed text-muted">For guidance only, not a quote. Based on typical UK price guides for 2026. Check whether the quotes you receive include VAT, and keep a 10–15% contingency.</p>
        </div>
      </div>
    </section>
  )
}
