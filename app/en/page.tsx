import Link from 'next/link'
import LogoIcon from '../components/LogoIcon'
import { UK_LINKS } from '../components/UkGuide'
import { CONTACT_EMAIL } from '../lib/site'
import { UK_RATES, UK_TOTALS, gbp } from '../lib/ukRates'

export default function HomeEN() {
  return (
    <main lang="en" className="min-h-screen bg-bg text-ink">

      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-bg/90 backdrop-blur-sm border-b border-line">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/en" className="flex items-center gap-0.5">
            <LogoIcon size={28} className="mr-2" />
            <span className="font-serif text-xl font-bold">Wyceń</span>
            <span className="font-serif text-xl font-bold text-accent-2">To</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm text-muted hover:text-ink transition-colors">How it works</a>
            <a href="#prices" className="text-sm text-muted hover:text-ink transition-colors">UK prices</a>
            <a href="/en/renovation-cost-calculator" className="text-sm text-muted hover:text-ink transition-colors">Calculator</a>
            <Link href="/" className="text-sm text-muted hover:text-ink transition-colors">🇵🇱 Polski</Link>
          </div>
          <div className="flex items-center gap-4">
            <a href="/en/login" className="hidden sm:inline text-sm text-muted hover:text-ink font-medium">Log in</a>
            <a href="/en/login?nowe=1" className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-accent-hover transition-all shadow-sm whitespace-nowrap">
              Try for free
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgb(255 255 255 / 0.06) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/60 to-bg" />

        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-16">
          <div className="inline-flex items-center gap-2 bg-surface border border-line rounded-full px-4 py-1.5 mb-10 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-400"></span>
            <span className="text-xs font-semibold text-muted">UK renovation prices 2026</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
                How much does<br />your renovation<br />
                <span className="text-accent-2 italic">really cost?</span>
              </h1>
              <p className="text-lg text-muted leading-relaxed mb-10 max-w-lg">
                Upload a photo of your room and enter your town. You get a min–max estimate in pounds, based on typical UK price guides and adjusted for your region, before you call a contractor.
              </p>
              <a href="/en/renovation-cost-calculator" className="mb-10 -mt-4 inline-block text-sm font-semibold text-accent-2 underline-offset-4 hover:underline">No photo to hand? Use the calculator, no sign-up →</a>
              <div className="flex items-center gap-6">
                <div><div className="font-serif text-2xl font-bold">30s</div><div className="text-xs text-muted">estimate time</div></div>
                <div className="w-px h-8 bg-surface-2" />
                <div><div className="font-serif text-2xl font-bold">min–max</div><div className="text-xs text-muted">price range</div></div>
                <div className="w-px h-8 bg-surface-2" />
                <div><div className="font-serif text-2xl font-bold">Free</div><div className="text-xs text-muted">to start</div></div>
              </div>
            </div>

            <a
              href="/en/login?nowe=1"
              className="group block bg-surface border border-line rounded-2xl p-7 shadow-xl shadow-black/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-2"
            >
              <div aria-hidden="true">
              <div className="flex gap-3 mb-5">
                <div className="flex-1 bg-bg border border-line rounded-xl px-4 py-3 text-sm text-muted">City (e.g. Leeds)</div>
                <div className="bg-bg border border-line rounded-xl px-3 py-3 text-sm text-ink-2">Bathroom ▾</div>
              </div>
              <div className="border-2 border-dashed border-line rounded-xl p-8 text-center group-hover:border-accent-2 group-hover:bg-surface-2 transition-all mb-5">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform inline-block">📷</div>
                <div className="text-sm font-semibold text-ink-2 mb-1">Add a photo of the room</div>
                <div className="text-xs text-muted">JPG or PNG · a phone photo is enough</div>
              </div>
              </div>

              <div className="w-full text-center bg-accent text-white py-3.5 rounded-xl font-semibold group-hover:bg-accent-hover transition-all shadow-lg shadow-accent/30 mb-4">
                Estimate my renovation →
              </div>
              <div className="flex justify-center gap-5 text-xs text-muted">
                <span>✓ 3 free estimates</span>
                <span>✓ No credit card</span>
                <span>✓ Result in 30s</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 bg-surface border-y border-line">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold text-accent-2 uppercase tracking-widest mb-3">How it works</p>
            <h2 className="font-serif text-4xl font-bold">Three steps to your estimate</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: '01', icon: '📸', title: 'Take a photo', desc: 'Photograph the room you want to renovate. The more visible, the better the estimate.' },
              { n: '02', icon: '📍', title: 'Enter your location', desc: 'Type your town or city. Labour in London usually costs about 20–30% more than the UK average, and we account for that.' },
              { n: '03', icon: '📋', title: 'Get your estimate', desc: 'A cost breakdown: labour, materials and extras such as waste removal.' },
            ].map((s) => (
              <div key={s.n} className="bg-bg border border-line rounded-2xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center text-2xl shadow-sm">{s.icon}</div>
                  <span className="font-serif text-4xl font-bold text-white/10">{s.n}</span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RATES */}
      <section id="prices" className="py-24">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-3 text-center font-serif text-4xl font-bold">Typical UK renovation prices, 2026</h2>
          <p className="mx-auto mb-10 max-w-2xl text-center text-sm text-muted">Guide prices outside London, compiled in December 2026 from public UK price guides including Checkatrade, MyBuilder and MyJobQuote. Your quotes may differ.</p>
          <div className="mb-10 grid gap-4 md:grid-cols-3">
            {UK_TOTALS.map((t) => (
              <div key={t.room} className="rounded-2xl border border-line bg-surface p-6">
                <div className="mb-2 text-sm font-semibold text-ink-2">{t.room}</div>
                <div className="mb-1 text-2xl font-bold">{gbp(t.min)} – {gbp(t.max)}</div>
                <div className="text-xs text-muted">{t.note}</div>
              </div>
            ))}
          </div>
          <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {UK_RATES.map((r) => (
              <div key={r.name} className="flex items-center justify-between gap-4 px-6 py-3.5 text-sm">
                <span className="text-ink-2">{r.name} <span className="block text-xs text-muted">{r.inc}</span></span>
                <span className="whitespace-nowrap font-semibold tabular-nums">{gbp(r.min)} – {gbp(r.max)}{r.unit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="border-t border-line py-24">
        <div className="mx-auto max-w-xl px-6 text-center">
          <h2 className="mb-4 font-serif text-4xl font-bold">3 free estimates</h2>
          <p className="mb-8 text-ink-2">No card needed. A paid plan is not available in the UK yet.</p>
          <a href="/en/login?nowe=1" className="inline-block rounded-xl bg-accent px-8 py-4 font-semibold text-white transition hover:bg-accent-hover hover:text-white">Start for free</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-surface border-t border-line">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-1">
            <LogoIcon size={24} className="mr-2" />
            <span className="font-serif text-lg font-bold">Wyceń</span>
            <span className="font-serif text-lg font-bold text-accent-2">To</span>
            <span className="text-muted text-sm ml-2">· Made in Poland 🇵🇱</span>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
            {UK_LINKS.map((l) => <a key={l.href} href={l.href} className="hover:text-ink">{l.label}</a>)}
            <a href="/en/terms" className="hover:text-ink">Terms</a>
            <a href="/en/privacy" className="hover:text-ink">Privacy</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-ink">Contact</a>
            <Link href="/" className="hover:text-ink">🇵🇱 Polski</Link>
          </div>
          <span className="text-sm text-muted">© 2026 WyceńTo</span>
        </div>
      </footer>
    </main>
  )
}
