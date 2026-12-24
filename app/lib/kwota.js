// Formatowanie kwot zapisanej wyceny: funty dla rynku UK, złotówki dla Polski.
export const kwota = (wynik, n) =>
  wynik?.rynek === 'uk' ? `£${Number(n ?? 0).toLocaleString('en-GB')}` : `${Number(n ?? 0).toLocaleString('pl-PL', { useGrouping: 'always' })} zł`

export const widelki = (wynik, min, max) =>
  wynik?.rynek === 'uk'
    ? `${kwota(wynik, min)} – ${kwota(wynik, max)}`
    : `${Number(min ?? 0).toLocaleString('pl-PL', { useGrouping: 'always' })} – ${kwota(wynik, max)}`
