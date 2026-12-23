// Dane firmy na raporcie PDF (plan Pro). Trzymamy je w ciasteczku tej przeglądarki, nie w bazie:
// formularz w panelu zapisuje, /api/pdf odczytuje.
export const FIRMA_COOKIE = 'wt_firma'
export const KOREKTA_MIN = -30
export const KOREKTA_MAX = 50

const tekst = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max)

// Zawsze zwraca bezpieczny obiekt, także gdy ciasteczko jest puste albo ktoś je zepsuł.
export function parseFirma(raw) {
  let o = {}
  try { o = JSON.parse(raw || '{}') || {} } catch { /* zepsute ciasteczko = brak danych */ }
  const k = Math.round(Number(o.korekta))
  return {
    nazwa: tekst(o.nazwa, 60),
    kontakt: tekst(o.kontakt, 90),
    korekta: Number.isFinite(k) ? Math.min(KOREKTA_MAX, Math.max(KOREKTA_MIN, k)) : 0,
  }
}

// Podnosi lub obniża wszystkie pozycje o ten sam procent. Suma liczona od nowa, żeby zgadzała się z pozycjami.
export function zKorekta(wynik, korekta) {
  if (!korekta) return wynik
  const f = (n) => Math.round((Number(n ?? 0) * (100 + korekta)) / 1000) * 10
  const items = (wynik.items ?? []).map((i) => ({ ...i, min: f(i.min), max: f(i.max) }))
  return {
    ...wynik,
    items,
    total_min: items.reduce((s, i) => s + i.min, 0),
    total_max: items.reduce((s, i) => s + i.max, 0),
  }
}
