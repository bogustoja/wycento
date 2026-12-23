import { widelki } from '../lib/kwota'

// Pełna treść zapisanej wyceny (panel → historia).
export default function QuoteDetails({ wynik }) {
  const uk = wynik.rynek === 'uk'
  const list = (title, rows) => rows?.length > 0 && (
    <div>
      <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">{title}</div>
      <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-2">
        {rows.map((t, i) => <li key={i}>{t}</li>)}
      </ul>
    </div>
  )
  return (
    <div className="space-y-5 border-t border-line bg-bg px-6 py-5">
      {wynik.summary && <p className="text-sm leading-relaxed text-ink-2">{wynik.summary}</p>}
      <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
        {(wynik.items ?? []).map((item, i) => (
          <li key={i} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
            <span className="text-ink-2">{item.name}</span>
            <span className="whitespace-nowrap font-semibold tabular-nums text-ink">
              {widelki(wynik, item.min, item.max)}
            </span>
          </li>
        ))}
      </ul>
      {wynik.czas_realizacji && <p className="text-sm text-ink-2">{uk ? 'Duration' : 'Czas realizacji'}: <strong className="text-ink">{wynik.czas_realizacji}</strong></p>}
      <div className="grid gap-5 sm:grid-cols-2">
        {list(uk ? 'Watch out for' : 'Na co uważać', wynik.uwagi)}
        {list(uk ? 'Worth adding now' : 'Warto dodać przy okazji', wynik.co_warto_dodac)}
      </div>
    </div>
  )
}
