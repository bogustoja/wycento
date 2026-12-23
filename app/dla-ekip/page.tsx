import type { Metadata } from 'next'
import SiteHeader from '../components/SiteHeader'
import { FaqJsonLd, SeoFooter } from '../components/SeoLanding'
import { SITE_URL } from '../lib/site'

const PATH = '/dla-ekip'
const CTA = '/login?nowe=1&utm_source=dla-ekip'

export const metadata: Metadata = {
  title: 'Program do wyceny remontów dla ekip — wycena ze zdjęcia | WyceńTo',
  description:
    'Klient wysyła zdjęcie i pyta o cenę? Zrób wstępną wycenę remontu w ok. 30 sekund i wyślij PDF z nazwą swojej firmy. 3 wyceny za darmo, bez karty.',
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: {
    title: 'Wstępna wycena remontu ze zdjęcia — dla ekip',
    description: 'PDF z nazwą Twojej firmy i cenami dopasowanymi do Twoich stawek. 3 wyceny za darmo.',
    url: `${SITE_URL}${PATH}`,
  },
}

const KROKI = [
  { t: 'Klient przysyła zdjęcie', d: 'Wrzucasz je do WyceńTo, wybierasz pomieszczenie i miasto. W opisie dopisujesz metraż i zakres, jeśli je znasz.' },
  { t: 'Dostajesz listę prac z widełkami', d: 'Robocizna, materiały, gruz, chemia i przygotowanie podłoża. Zajmuje to około 30 sekund.' },
  { t: 'Wysyłasz PDF ze swoją firmą', d: 'W planie Pro raport ma nazwę i kontakt Twojej firmy, a ceny podnosisz lub obniżasz o wybrany procent.' },
]

const FAQ = [
  {
    q: 'Czy mogę ustawić własne ceny?',
    a: 'Możesz podnieść lub obniżyć wszystkie pozycje w PDF o ten sam procent, od −30% do +50%. Pojedynczych pozycji nie da się jeszcze edytować, więc przed wysłaniem sprawdź, czy raport pasuje do zlecenia.',
  },
  {
    q: 'Czy to zastępuje oględziny?',
    a: 'Nie. To orientacyjne widełki na etap „ile to mniej więcej będzie kosztować”. Raport ma dopisek, że nie jest ofertą handlową. Dokładną cenę podajesz po wizycie na miejscu.',
  },
  {
    q: 'Ile to kosztuje?',
    a: 'Trzy pierwsze wyceny są darmowe i nie podajesz karty. Plan Pro kosztuje 39 zł miesięcznie: wyceny bez limitu i raporty PDF. Anulujesz w panelu, kiedy chcesz.',
  },
  {
    q: 'Czy klient zobaczy, że użyłem WyceńTo?',
    a: 'Na górze raportu jest nazwa Twojej firmy. W stopce zostaje mała informacja, że wycena powstała w WyceńTo i jest orientacyjna.',
  },
]

export default function DlaEkip() {
  return (
    <main className="flex min-h-screen flex-col bg-bg text-ink">
      <FaqJsonLd faq={FAQ} />
      <SiteHeader cta={{ href: CTA, label: 'Wypróbuj za darmo' }} />

      <div className="mx-auto w-full max-w-4xl px-6 py-12">
        <div className="mb-14">
          <div className="mb-6 inline-flex rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-muted">Dla ekip i wykonawców</div>
          <h1 className="mb-5 text-4xl font-extrabold leading-tight md:text-5xl">
            Klient pyta „ile to będzie?”.<br />
            <span className="text-accent-2">Odpowiedz PDF-em, zanim pojedziesz na oględziny.</span>
          </h1>
          <p className="mb-8 max-w-2xl text-lg leading-relaxed text-ink-2">
            Zdjęcie od klienta zamieniasz we wstępną wycenę z listą prac i widełkami cen dla Twojego miasta. Klient od razu wie, o jakiej kwocie rozmawiacie.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href={CTA} className="btn-glow inline-flex min-h-14 items-center rounded-2xl bg-accent px-7 text-[17px] font-bold text-white hover:bg-accent-hover hover:text-white">Zrób pierwszą wycenę →</a>
            <span className="text-sm text-muted">3 wyceny gratis, bez karty</span>
          </div>
        </div>

        <section className="mb-14">
          <h2 className="mb-6 text-2xl font-bold">Jak to działa</h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {KROKI.map((k, i) => (
              <li key={k.t} className="rounded-2xl border border-line bg-surface p-6">
                <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-full border border-accent-2/40 bg-accent-2/10 text-sm font-bold text-accent-2">{i + 1}</div>
                <h3 className="mb-2 font-bold">{k.t}</h3>
                <p className="text-sm leading-relaxed text-ink-2">{k.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-14">
          <h2 className="mb-6 text-2xl font-bold">Najczęstsze pytania</h2>
          <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {FAQ.map((f) => (
              <div key={f.q} className="px-6 py-5">
                <h3 className="mb-2 font-semibold">{f.q}</h3>
                <p className="text-sm leading-relaxed text-ink-2">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-surface-2 p-8 text-center">
          <h2 className="mb-3 text-2xl font-bold">Sprawdź na zleceniu, które już wyceniłeś</h2>
          <p className="mx-auto mb-6 max-w-lg text-sm text-ink-2">Wrzuć zdjęcie z ostatniego remontu i porównaj wynik ze swoją ceną. Od razu zobaczysz, czy Ci się to przyda.</p>
          <a href={CTA} className="inline-flex rounded-xl bg-accent px-8 py-4 font-semibold text-white hover:bg-accent-hover hover:text-white">Wypróbuj za darmo →</a>
        </section>
      </div>

      <SeoFooter current={PATH} />
    </main>
  )
}
