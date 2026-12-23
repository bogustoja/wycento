'use client'

import Brand from './Brand'
import Spotlight from './Spotlight'

import { useState, useEffect } from 'react'
import { createClient } from '../lib/supabase'
import { useRouter } from 'next/navigation'

// Supabase zwraca błędy po angielsku — tłumaczymy te, które user realnie zobaczy.
function tlumaczBlad(msg = '', t) {
  const m = msg.toLowerCase()
  if (m.includes('already registered') || m.includes('already been registered')) return t('Konto z tym adresem już istnieje. Zaloguj się albo zresetuj hasło.', 'An account with this email already exists. Log in or reset your password.')
  if (m.includes('password should be at least') || m.includes('at least 6')) return t('Hasło musi mieć co najmniej 6 znaków.', 'Password must have at least 6 characters.')
  if (m.includes('invalid email') || m.includes('unable to validate email') || (m.includes('email address') && m.includes('invalid'))) return t('Nieprawidłowy adres email.', 'This email address is not valid.')
  if (m.includes('email not confirmed')) return t('Najpierw potwierdź adres email — kliknij link z wiadomości, którą wysłaliśmy.', 'Confirm your email first: click the link we sent you.')
  if (m.includes('rate limit') || m.includes('security purposes') || m.includes('too many')) return t('Za dużo prób. Odczekaj chwilę i spróbuj ponownie.', 'Too many attempts. Wait a moment and try again.')
  if (m.includes('same password') || m.includes('different from the old')) return t('Nowe hasło musi być inne niż poprzednie.', 'The new password must be different from the old one.')
  if (m.includes('weak')) return t('Hasło jest za słabe — dodaj więcej znaków.', 'This password is too weak. Add more characters.')
  return t('Coś poszło nie tak. Spróbuj ponownie za chwilę.', 'Something went wrong. Try again shortly.')
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function LoginForm({ initialLang = 'pl' }) {
  const [lang, setLang] = useState(initialLang)
  const t = (pl, en) => (lang === 'en' ? en : pl)
  const home = lang === 'en' ? '/en/estimate' : '/dashboard'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isRegister, setIsRegister] = useState(false)
  const [isForgot, setIsForgot] = useState(false)
  // Tryb ustawiania nowego hasła — po kliknięciu linku z maila „resetuj hasło”.
  const [isRecovery, setIsRecovery] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('error')
  const router = useRouter()
  const supabase = createClient()

  // Link z maila resetującego otwiera /login?code=…; klient Supabase sam wymienia kod na sesję
  // i emituje PASSWORD_RECOVERY. Wcześniej nic tego nie łapało — user zostawał na formularzu logowania
  // i nie miał jak ustawić nowego hasła.
  // Przyciski „Wyceń za darmo” prowadzą na /login?nowe=1 — od razu pokazujemy rejestrację.
  // Język zapamiętujemy w ciasteczku, bo powrót z Google i z maila idzie zawsze przez te same adresy.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.has('code') && document.cookie.includes('wt_lang=en')) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLang('en')
    } else if (!params.has('code')) {
      document.cookie = `wt_lang=${initialLang}; path=/; max-age=31536000; samesite=lax`
    }
  }, [initialLang])

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('nowe')) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsRegister(true)
    }
  }, [])

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setIsRecovery(true)
        setIsForgot(false)
        setIsRegister(false)
        setMessage('')
        window.history.replaceState(null, '', '/login')
      }
    })
    return () => subscription.unsubscribe()
  }, [supabase])

  async function handleGoogleLogin() {
    setLoading(true)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    })
    if (error) { setMessage(t('Błąd logowania przez Google', 'Google sign-in failed')); setMessageType('error'); setLoading(false) }
  }

  async function handleSubmit() {
    if (isRecovery) {
      if (password.length < 6) { setMessage(t('Hasło musi mieć co najmniej 6 znaków.', 'Password must have at least 6 characters.')); setMessageType('error'); return }
      setLoading(true)
      const { error } = await supabase.auth.updateUser({ password })
      setLoading(false)
      if (error) { setMessage(tlumaczBlad(error.message, t)); setMessageType('error'); return }
      router.push(home)
      return
    }

    if (!EMAIL_RE.test(email.trim())) { setMessage(t('Podaj poprawny adres email', 'Enter a valid email address')); setMessageType('error'); return }

    if (isForgot) {
      setLoading(true)
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/login`,
      })
      if (error) { setMessage(tlumaczBlad(error.message, t)); setMessageType('error') }
      else { setMessage(t('Jeśli konto z tym adresem istnieje, wysłaliśmy link do ustawienia nowego hasła. Sprawdź skrzynkę (i spam).', 'If an account with this email exists, we have sent a link to set a new password. Check your inbox and spam.')); setMessageType('success') }
      setLoading(false)
      return
    }

    if (!password) { setMessage(t('Podaj hasło', 'Enter your password')); setMessageType('error'); return }
    if (isRegister && password.length < 6) { setMessage(t('Hasło musi mieć co najmniej 6 znaków.', 'Password must have at least 6 characters.')); setMessageType('error'); return }
    setLoading(true)
    setMessage('')

    if (isRegister) {
      const { error } = await supabase.auth.signUp({ email: email.trim(), password })
      if (error) { setMessage(tlumaczBlad(error.message, t)); setMessageType('error') }
      else { setMessage(t('Sprawdź email — wysłaliśmy link weryfikacyjny!', 'Check your email: we have sent you a confirmation link.')); setMessageType('success') }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
      if (error) {
        setMessage(error.message.toLowerCase().includes('email not confirmed') ? tlumaczBlad(error.message, t) : t('Nieprawidłowy email lub hasło', 'Wrong email or password'))
        setMessageType('error')
      }
      else router.push(home)
    }
    setLoading(false)
  }


  return (
    <div lang={lang} className="min-h-screen flex">

      {/* LEWA KOLUMNA — brand */}
      <div className="relative hidden lg:flex lg:w-[45%] bg-surface border-r border-line flex-col justify-between p-12 overflow-hidden">
        <div className="dot-grid absolute inset-0" aria-hidden="true" />
        <Spotlight x={30} y={25} />
        <div className="relative">
          <div className="mb-16"><Brand size={32} href={lang === 'en' ? '/en' : '/'} /></div>
          <h2 className="text-5xl font-extrabold text-ink leading-[0.95] mb-5">
            {t('Wycena remontu', 'Renovation costs')}<br />
            <span className="text-accent-2">{t('ze zdjęcia.', 'from a photo.')}</span>
          </h2>
          <p className="text-ink-2 leading-relaxed mb-10 max-w-md">
{t('Nasz system analizuje zdjęcie i podaje realistyczny kosztorys z podziałem na robociznę, materiały i koszty dodatkowe.', 'Upload a photo and get a cost breakdown for labour, materials and extras.')}
          </p>
          <ul className="space-y-4">
            {[
              t('Wynik w 30 sekund', 'Result in about 30 seconds'),
              t('Ceny dopasowane do Twojego miasta', 'Adjusted to your part of the UK'),
              t('Uwzględniamy ukryte koszty', 'Hidden costs included'),
              t('Widełki, nie jedna liczba', 'A range, not a single number'),
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-ink-2">
                <span className="w-5 h-5 rounded-full bg-accent-2/15 border border-accent-2/40 flex items-center justify-center text-xs text-accent-2 font-bold flex-shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Przykładowa wycena */}
        <div className="relative glow-ring rounded-2xl"><div className="bg-surface rounded-[15px] p-6">
          <div className="text-xs text-muted mb-3 font-semibold uppercase tracking-widest">{t('Przykładowa wycena', 'Typical mid-range cost')}</div>
          <div className="text-sm text-white font-semibold mb-1">{t('Łazienka 6m² · Kraków', 'Bathroom 4–6 m² · UK outside London')}</div>
          <div className="text-3xl font-extrabold tracking-tight tabular-nums text-accent-2 mb-1">{t('18 000 – 30 200 zł', '£5,000 – £10,000')}</div>
          <div className="text-xs text-muted">{t('Skucie, hydroizolacja, glazura, hydraulika i materiały', 'Removal, tiling, plumbing, electrics and materials')}</div>
        </div></div>
      </div>

      {/* PRAWA KOLUMNA — formularz */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-bg">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="mb-8 lg:hidden"><Brand size={28} href={lang === 'en' ? '/en' : '/'} /></div>

          <div className="mb-8">
            <h1 className="text-4xl font-extrabold text-ink mb-2">
              {isRecovery ? t('Ustaw nowe hasło', 'Set a new password') : isForgot ? t('Resetuj hasło', 'Reset password') : isRegister ? t('Utwórz konto', 'Create an account') : t('Witaj z powrotem', 'Welcome back')}
            </h1>
            <p className="text-sm text-muted">
              {isRecovery
                ? t('Wpisz nowe hasło — po zapisaniu przeniesiemy Cię do panelu', 'Enter a new password and we will take you to your estimates')
                : isForgot
                ? t('Wyślemy Ci link do ustawienia nowego hasła', 'We will email you a link to set a new password')
                : isRegister
                ? t('Pierwsze 3 wyceny za darmo, bez karty kredytowej', '3 free estimates, no card needed')
                : t('Zaloguj się żeby zobaczyć swoje wyceny', 'Log in to see your estimates')}
            </p>
          </div>

          <div className="bg-surface border border-line rounded-3xl p-7 shadow-2xl shadow-black/40">

            {!isForgot && !isRecovery && (
              <>
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 border border-line rounded-xl py-3 text-sm font-semibold text-ink hover:bg-surface-2 hover:border-line-strong transition disabled:opacity-50 mb-5"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
                    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
                    <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
                    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
                  </svg>
                  {t('Kontynuuj przez Google', 'Continue with Google')}
                </button>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex-1 h-px bg-line" />
                  <span className="text-xs text-muted">{t('lub', 'or')}</span>
                  <div className="flex-1 h-px bg-line" />
                </div>
              </>
            )}

            <form onSubmit={(e) => { e.preventDefault(); handleSubmit() }} noValidate>
            <div className="space-y-4 mb-5">
              {!isRecovery && (
              <div>
                <label htmlFor="email" className="text-xs font-semibold text-ink-2 uppercase tracking-wide mb-2 block">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  required
                  placeholder={t('twoj@email.pl', 'you@example.com')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-bg border border-line-strong rounded-xl px-4 py-3 text-sm text-ink placeholder-muted outline-none focus:border-accent-2 focus:ring-2 focus:ring-accent-2/20 transition"
                />
              </div>
              )}
              {!isForgot && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="password" className="text-xs font-semibold text-ink-2 uppercase tracking-wide">{isRecovery ? t('Nowe hasło', 'New password') : t('Hasło', 'Password')}</label>
                    {!isRegister && !isRecovery && (
                      <button type="button" onClick={() => { setIsForgot(true); setMessage('') }} className="text-xs text-accent-2 hover:underline">
                        {t('Zapomniałem hasła', 'Forgot password?')}
                      </button>
                    )}
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete={isRegister || isRecovery ? 'new-password' : 'current-password'}
                    minLength={6}
                    required
                    placeholder={t('Minimum 6 znaków', 'At least 6 characters')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-bg border border-line-strong rounded-xl px-4 py-3 text-sm text-ink placeholder-muted outline-none focus:border-accent-2 focus:ring-2 focus:ring-accent-2/20 transition"
                  />
                </div>
              )}
            </div>

            {message && (
              <div role={messageType === 'error' ? 'alert' : 'status'} className={`rounded-xl px-4 py-3 text-sm mb-5 ${
                messageType === 'success'
                  ? 'bg-green-500/10 border border-green-400/30 text-green-400'
                  : 'bg-surface-2 border border-accent-2/40 text-accent-2'
              }`}>
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent text-white py-3.5 rounded-xl font-semibold hover:bg-accent-hover btn-glow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {t('Ładowanie...', 'Loading...')}
                </>
              ) : isRecovery ? t('Zapisz nowe hasło', 'Save new password') : isForgot ? t('Wyślij link', 'Send link') : isRegister ? t('Zarejestruj się', 'Sign up') : t('Zaloguj się', 'Log in')}
            </button>
            </form>
          </div>

          {isRecovery ? null : isForgot ? (
            <p className="text-sm text-center text-muted mt-5">
              <button onClick={() => { setIsForgot(false); setMessage('') }} className="text-accent-2 font-semibold hover:underline">
                ← {t('Wróć do logowania', 'Back to login')}
              </button>
            </p>
          ) : (
            <p className="text-sm text-center text-muted mt-5">
              {isRegister ? t('Masz już konto?', 'Already have an account?') : t('Nie masz konta?', 'No account yet?')}{' '}
              <button
                onClick={() => { setIsRegister(!isRegister); setMessage('') }}
                className="text-accent-2 font-semibold hover:underline"
              >
                {isRegister ? t('Zaloguj się', 'Log in') : t('Zarejestruj się za darmo', 'Sign up for free')}
              </button>
            </p>
          )}

          <p className="text-center mt-5">
            {lang === 'en' && isRegister && (
              <span className="mb-4 block text-xs text-muted">By signing up you accept the <a href="/en/terms" className="underline">Terms</a> and <a href="/en/privacy" className="underline">Privacy policy</a>.</span>
            )}
            <a href={lang === 'en' ? '/en' : '/'} className="text-xs text-muted hover:text-ink transition-colors">
              ← {t('Wróć na stronę główną', 'Back to homepage')}
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
