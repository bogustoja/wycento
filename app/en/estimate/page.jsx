'use client'

import { useEffect, useState } from 'react'
import Brand from '../../components/Brand'
import QuoteDetails from '../../components/QuoteDetails'
import ShareQuote from '../../components/ShareQuote'
import { wyceńRemont } from '../../actions/wycena'
import { createClient } from '../../lib/supabase'
import { compressImage } from '../../lib/compressImage'
import { UK_ROOMS } from '../../lib/ukRates'
import { widelki } from '../../lib/kwota'
import { CONTACT_EMAIL } from '../../lib/site'

const FIELD = 'w-full min-w-0 rounded-xl border border-line-strong bg-bg px-4 py-3 text-sm text-ink placeholder-muted outline-none transition focus:border-accent-2 focus:ring-2 focus:ring-accent-2/20'

// Same progress bar as on the Polish page: climbs towards 95% and disappears when the answer arrives.
function ProgressBar({ city }) {
  const [sec, setSec] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const t = setInterval(() => setSec((Date.now() - start) / 1000), 250)
    return () => clearInterval(t)
  }, [])

  const percent = Math.round(Math.min(95, 95 * (1 - Math.exp(-sec / 11))))
  const stage =
    sec < 3 ? 'Uploading your photo…' :
    sec < 12 ? 'Looking at the room…' :
    sec < 20 ? `Pricing labour and materials${city ? ` for ${city}` : ''}…` :
    sec < 60 ? 'Checking hidden costs and putting it together…' :
    'Taking longer than usual, one moment…'
  const left = Math.max(0, Math.round(30 - sec))

  return (
    <div role="progressbar" aria-label="Estimate progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
      <div className="mb-2 flex justify-between gap-3 text-xs text-muted">
        <span>{stage}</span>
        <span className="tabular-nums">{percent}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-surface-2">
        <div className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-2 text-center text-xs tabular-nums text-muted">
        {left > 0 ? `Usually 20–40 seconds · about ${left} s left` : 'Usually 20–40 seconds · finishing…'}
      </p>
    </div>
  )
}

// Brytyjska wersja: formularz, wynik i historia na jednej stronie. Stawki: lib/ukRates.js.
export default function EstimateEN() {
  const [city, setCity] = useState('')
  const [room, setRoom] = useState('')
  const [brief, setBrief] = useState('')
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [account, setAccount] = useState(null)
  const [history, setHistory] = useState([])

  async function loadAccount() {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { window.location.href = '/en/login'; return }
    const [profile, quotes] = await Promise.all([
      supabase.from('profiles').select('credits, plan').eq('user_id', user.id).single(),
      fetch('/api/quotes').then((r) => r.json()).catch(() => []),
    ])
    setAccount(profile.data ?? null)
    setHistory(Array.isArray(quotes) ? quotes.filter((q) => q.wynik?.rynek === 'uk') : [])
  }

  useEffect(() => {
    document.cookie = 'wt_lang=en; path=/; max-age=31536000; samesite=lax'
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadAccount()
  }, [])

  async function pickImage(e) {
    const file = e.target.files[0]
    if (!file) return
    setError('')
    try {
      setImage(await compressImage(file))
    } catch {
      setImage(null)
      setError('We could not read this photo. Use JPG or PNG.')
    }
  }

  async function submit(e) {
    e.preventDefault()
    if (!city.trim() || !image) { setError('Add a photo and enter your town or city.'); return }
    setLoading(true)
    setError('')
    try {
      const form = new FormData()
      form.append('rynek', 'uk')
      form.append('miasto', city.trim())
      form.append('pomieszczenie', room)
      form.append('opis', brief)
      form.append('image', image)
      const res = await wyceńRemont(form)
      if (!res || res.error) setError(res?.error || 'Something went wrong. Please try again.')
      else {
        setResult({ wynik: res.wynik, id: res.quoteId, room, city: city.trim() })
        window.scrollTo(0, 0)
        loadAccount()
      }
    } catch {
      setError('No connection to the server. Check your internet and try again.')
    } finally {
      setLoading(false)
    }
  }

  async function logout() {
    await createClient().auth.signOut()
    window.location.href = '/en'
  }

  // PDF is part of the paid plan, as on the Polish site.
  const pro = account?.plan === 'pro'
  const pdfLink = (id) => pro && id && <a href={`/api/pdf?id=${id}`} target="_blank" rel="noopener" className="text-sm font-semibold text-accent-2 hover:underline">Download PDF ↓</a>

  const noCredits = error === 'BRAK_KREDYTOW' || (account?.plan === 'free' && account.credits === 0)

  return (
    <main lang="en" className="min-h-screen bg-bg text-ink">
      <nav className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <Brand href="/en" />
          <button onClick={logout} className="rounded-full border border-line-strong px-3.5 py-1.5 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-ink">Log out</button>
        </div>
      </nav>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        {result ? (
          <section>
            <h1 className="mb-1 text-4xl font-extrabold">Your estimate</h1>
            <p className="mb-6 text-sm text-muted">{result.room} · {result.city}</p>
            <div className="mb-4 overflow-hidden rounded-3xl border border-line bg-surface">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-accent px-6 py-5 text-white">
                <span className="font-semibold">Total</span>
                <span className="text-2xl font-extrabold tabular-nums sm:text-3xl">{widelki(result.wynik, result.wynik.total_min, result.wynik.total_max)}</span>
              </div>
              <QuoteDetails wynik={result.wynik} />
            </div>
            <p className="mb-6 text-xs leading-relaxed text-muted">For guidance only, not a quote. Based on typical UK price guides for 2026. Get at least three written quotes and ask whether each one includes VAT.</p>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => { setResult(null); setImage(null) }} className="btn-glow rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-hover">New estimate</button>
              <ShareQuote uk pomieszczenie={result.room} miasto={result.city} min={result.wynik.total_min} max={result.wynik.total_max} />
              <span className="self-center">{pdfLink(result.id)}</span>
            </div>
          </section>
        ) : noCredits ? (
          <section className="rounded-3xl border border-line bg-surface p-8">
            <h1 className="mb-3 text-3xl font-extrabold">You have used your 3 free estimates</h1>
            <p className="text-ink-2">A paid plan is not available in the UK yet. If you would like more estimates, email <a className="text-accent-2 underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
          </section>
        ) : (
          <section>
            <h1 className="mb-2 text-4xl font-extrabold sm:text-5xl">New estimate</h1>
            <p className="mb-6 text-ink-2">
              Add a photo and tell us where in the UK the property is.
              {account?.plan === 'free' && ` Free estimates left: ${account.credits}.`}
            </p>
            <form onSubmit={submit} className="space-y-5 rounded-3xl border border-line bg-surface p-5 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="city" className="mb-2 block text-sm font-medium text-ink-2">Town or city</label>
                  <input id="city" maxLength={80} autoComplete="address-level2" placeholder="e.g. Leeds" value={city} onChange={(e) => setCity(e.target.value)} className={FIELD} />
                </div>
                <div>
                  <label htmlFor="room" className="mb-2 block text-sm font-medium text-ink-2">Room</label>
                  <select id="room" value={room} onChange={(e) => setRoom(e.target.value)} className={FIELD}>
                    <option value="" disabled>Choose a room</option>
                    {UK_ROOMS.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="brief" className="mb-2 block text-sm font-medium text-ink-2">What do you want done? <span className="font-normal text-muted">(optional)</span></label>
                <textarea id="brief" rows={3} maxLength={500} placeholder="e.g. replace the bath with a shower, retile the walls, new lighting" value={brief} onChange={(e) => setBrief(e.target.value)} className={`${FIELD} resize-none`} />
              </div>
              <label className={`block cursor-pointer rounded-3xl border-2 border-dashed border-line-strong text-center transition focus-within:border-accent-2 hover:border-accent-2 ${image ? 'p-3' : 'p-10'}`}>
                {image ? (
                  <>
                    <div className="relative overflow-hidden rounded-2xl bg-bg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={image} alt="Preview of your room" className={`mx-auto max-h-64 w-full object-cover ${loading ? 'brightness-75' : ''}`} />
                      {loading && (
                        <>
                          <div aria-hidden="true" className="dot-grid absolute inset-0" />
                          <div className="scan-glow" />
                          <div className="scan-line" />
                        </>
                      )}
                    </div>
                    {!loading && <span className="mt-3 block text-xs text-muted">Click to change the photo</span>}
                  </>
                ) : (
                  <>
                    <span className="mb-1 block font-semibold">Add a photo of the room</span>
                    <span className="text-sm text-muted">Take one now or choose a file · JPG or PNG</span>
                  </>
                )}
                <input type="file" accept="image/*" onChange={pickImage} disabled={loading} className="sr-only" aria-label="Add a photo of the room" />
              </label>
              {error && <div role="alert" className="rounded-xl border border-accent-2/40 bg-surface-2 px-4 py-3 text-sm text-accent-2">{error}</div>}
              <button type="submit" disabled={loading || !city.trim() || !room || !image} className="btn-glow w-full rounded-xl bg-accent py-4 font-semibold text-white hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40">
                {loading ? 'Working out the costs…' : 'Get my estimate'}
              </button>
              {loading ? <ProgressBar city={city.trim()} /> : <p role="status" className="text-center text-xs text-muted">Your photo is analysed by AI and is not saved on our servers.</p>}
            </form>
          </section>
        )}

        {history.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-xl font-bold">Your previous estimates</h2>
            <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface">
              {history.map((q) => (
                <details key={q.id}>
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-4 text-sm hover:bg-surface-2">
                    <span className="min-w-0">
                      <span className="block font-medium">{q.pomieszczenie}</span>
                      <span className="text-xs text-muted">{q.miasto} · {new Date(q.created_at).toLocaleDateString('en-GB')}</span>
                    </span>
                    <span className="whitespace-nowrap font-bold tabular-nums">{widelki(q.wynik, q.wynik.total_min, q.wynik.total_max)}</span>
                  </summary>
                  <QuoteDetails wynik={q.wynik} />
                  {pro && <div className="bg-bg px-6 pb-5">{pdfLink(q.id)}</div>}
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
