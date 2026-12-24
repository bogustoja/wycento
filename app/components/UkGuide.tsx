import Link from 'next/link'
import Brand from './Brand'
import UkCalculator from './UkCalculator'
import { FaqJsonLd, type Faq } from './SeoLanding'
import { CONTACT_EMAIL } from '../lib/site'
import { gbp, UK_RATES } from '../lib/ukRates'
import { UK_REGIONS, type UkRoom } from '../lib/ukCalc'

export const UK_LINKS = [
  { href: '/en/renovation-cost-calculator', label: 'Cost calculator' },
  { href: '/en/bathroom-renovation-cost', label: 'Bathroom costs' },
  { href: '/en/kitchen-renovation-cost', label: 'Kitchen costs' },
]

type Props = { path: string; h1: string; intro: string; room: UkRoom; calcTitle: string; rates: string[]; tipsTitle: string; tips: string[]; faq: Faq[] }

// Shared layout of the English price pages. Every page brings its own text, rates and questions.
export default function UkGuide(p: Props) {
  const rows = p.rates.map((n) => {
    const r = UK_RATES.find((x) => x.name === n)
    if (!r) throw new Error(`Unknown UK rate: ${n}`)
    return r
  })
  return (
    <main lang="en" className="flex min-h-screen flex-col bg-bg text-ink">
      <FaqJsonLd faq={p.faq} />
      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Brand href="/en" />
          <a href="/en/login?nowe=1" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-bg hover:bg-white hover:text-bg">Try for free</a>
        </div>
      </header>
      <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
        <h1 className="mb-5 max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">{p.h1}</h1>
        <p className="mb-10 max-w-2xl text-lg leading-relaxed text-ink-2">{p.intro}</p>

        <UkCalculator initialRoom={p.room} title={p.calcTitle} />

        <section className="mb-12">
          <h2 className="mb-2 text-2xl font-bold">Typical rates in 2026</h2>
          <p className="mb-6 text-sm text-muted">UK average outside London, compiled in December 2026 from public price guides including Checkatrade, MyBuilder and MyJobQuote.</p>
          <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {rows.map((r) => (
              <div key={r.name} className="flex items-center justify-between gap-4 px-6 py-3.5 text-sm">
                <span className="text-ink-2">{r.name} <span className="block text-xs text-muted">{r.inc}</span></span>
                <span className="whitespace-nowrap font-semibold tabular-nums">{gbp(r.min)} – {gbp(r.max)}{r.unit}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-2 text-2xl font-bold">How labour costs vary by region</h2>
          <p className="mb-6 text-sm text-muted">Compared with the UK average outside London. Materials cost about the same everywhere.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {UK_REGIONS.map((r) => (
              <div key={r.value} className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface px-5 py-4">
                <span className="text-sm text-ink-2">{r.label}</span>
                <span className="whitespace-nowrap font-bold">{r.diff}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-bold">{p.tipsTitle}</h2>
          <ul className="max-w-3xl list-disc space-y-3 pl-5 text-sm leading-relaxed text-ink-2">{p.tips.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold">Common questions</h2>
          <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {p.faq.map((f) => (
              <div key={f.q} className="px-6 py-5">
                <h3 className="mb-2 font-semibold">{f.q}</h3>
                <p className="max-w-3xl text-sm leading-relaxed text-ink-2">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <footer className="mt-auto border-t border-line bg-surface">
        <nav aria-label="Footer" className="mx-auto flex max-w-5xl flex-wrap gap-x-6 gap-y-3 px-4 py-8 text-sm sm:px-6">
          {UK_LINKS.filter((l) => l.href !== p.path).map((l) => <a key={l.href} href={l.href} className="text-ink-2 hover:text-accent-2">{l.label}</a>)}
          <a href="/en/terms" className="text-muted hover:text-ink">Terms</a>
          <a href="/en/privacy" className="text-muted hover:text-ink">Privacy</a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-muted hover:text-ink">Contact</a>
          <Link href="/" lang="pl" className="text-muted hover:text-ink">Polski</Link>
        </nav>
      </footer>
    </main>
  )
}
