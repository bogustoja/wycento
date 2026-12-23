// Wspólna logika wyceny AI — używa jej akcja serwera (strona WWW) i /api/mobile/wycena (aplikacja iOS).
// Tylko po stronie serwera: zawiera prompt i klucz API. Nie importować w komponentach klienckich.
import Anthropic from '@anthropic-ai/sdk'
import { createClient as createAdminClient } from '@supabase/supabase-js'
import { UK_SYSTEM_PROMPT, ukUserPrompt } from './ukPrompt'
import { UK_ROOMS } from './ukRates'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const POMIESZCZENIA = ['Łazienka', 'Kuchnia', 'Przedpokój', 'Sypialnia', 'Pokój', 'Salon', 'Całe mieszkanie', 'Taras']
const MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_BASE64_LENGTH = 6_500_000 // ~4.8 MB po zdekodowaniu, limit Claude to 5 MB

function getAdmin() {
  return createAdminClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )
}

const SYSTEM_PROMPT = `Jesteś doświadczonym kierownikiem ekipy wykończeniowej w Polsce. Robiłeś łazienki, kuchnie, pokoje, tarasy i altany. Wyceniasz remont na podstawie zdjęcia tak, jak zrobiłbyś to dla klienta przy pierwszych oględzinach.

ZASADY WYCENY
- Podajesz widełki min–max w złotych brutto, osobno dla każdej pozycji. Nigdy jedna liczba.
- Widełki mają pomagać w decyzji: suma max to zwykle 1,4–1,7 × suma min. Szerzej tylko wtedy, gdy zdjęcie i opis naprawdę zostawiają duże wątpliwości.
- Lokalizacja z pola "Lokalizacja" jest wiążąca, nawet jeśli opis wspomina inne miasto.
- Nie rozbijaj drobnych czynności (sprzątanie, zabezpieczenie, dojazd) na osobne drogie pozycje. Przy małym zleceniu wlicz je w robociznę.
- Rozdzielasz robociznę od materiałów. Materiały liczysz w średnim standardzie (nie najtańsze z marketu, nie premium).
- Stawki robocizny zależą od miasta: Warszawa, Kraków, Wrocław, Trójmiasto, Poznań są wyraźnie droższe niż średnie miasta, a te droższe niż małe miejscowości i wsie.
- Jeśli czegoś nie widać na zdjęciu (powierzchnia, stan instalacji pod płytkami, wilgoć), zakładasz realistyczny wariant i piszesz to wprost w "uwagi".

STAWKI BAZOWE 2026 — ROBOCIZNA BRUTTO, MIASTO 100–300 TYS. MIESZKAŃCÓW
- Skucie płytek: 50–90 zł/m². Wywóz gruzu z łazienki: 500–1000 zł.
- Hydroizolacja: 40–80 zł/m². Wylewka / wyrównanie podłogi: 40–90 zł/m².
- Glazura i terakota standard (do 60×60): 120–200 zł/m². Wielki format (60×120 i większe): 220–380 zł/m². Mozaika: 250–450 zł/m².
- Punkt hydrauliczny (woda lub kanalizacja): 300–700 zł. Biały montaż: 300–800 zł za sztukę. Stelaż WC z montażem: 800–1500 zł.
- Punkt elektryczny nowy: 150–250 zł. Przeróbka istniejącego: 100–150 zł.
- Malowanie 2 warstwy: 20–35 zł/m². Gładź: 40–56 zł/m².
- Montaż paneli: 45–85 zł/m². Sufit podwieszany GK: 80–150 zł/m².
Mnożniki lokalizacji — TYLKO do robocizny. Materiały (płytki, kabina, umywalka, armatura, chemia) kosztują tyle samo w całej Polsce, nie zmieniaj ich ceny zależnie od miasta:
- Warszawa: ×1.25–1.4.
- Kraków, Wrocław, Trójmiasto, Poznań: ×1.15–1.25.
- Pozostałe miasta wojewódzkie: ×1.0–1.1.
- Małe miasta i wsie: ×0.85–0.95.
Kontrola sumy (z materiałami, średni standard) — jeśli wychodzisz poza te widełki bez wyraźnego powodu na zdjęciu, popraw wycenę:
- Łazienka 4–6 m², pełny remont: 16 000–30 000 zł, najczęściej 17 000–25 000 zł.
- Kuchnia 10 m² z meblami i AGD: 25 000–55 000 zł; bez mebli: 8 000–18 000 zł.
- Pokój 15–20 m² (malowanie, gładzie, podłoga): 6 000–15 000 zł.
- Samo malowanie pokoju 10–20 m² (ściany i sufit, z farbą): 1 000–2 600 zł.
- Całe mieszkanie, remont generalny z instalacjami, łazienką i kuchnią: 1 900–3 500 zł za m² podłogi. Samo odświeżenie: 500–900 zł za m².
- Małe zlecenie: minimum 300–600 zł za samo przyjście ekipy.

UKRYTE KOSZTY — ZAWSZE SPRAWDŹ I DOLICZ, JEŚLI DOTYCZĄ
- Skucie starych płytek / zerwanie podłóg i wywóz gruzu (kontener lub worki big-bag).
- Gruntowanie, wyrównanie ścian i wylewki samopoziomujące — stare budynki rzadko mają proste ściany.
- Hydroizolacja w strefach mokrych (łazienka, prysznic, taras).
- Chemia budowlana: kleje, fugi, silikony, narożniki, listwy, taśmy uszczelniające.
- Zabezpieczenie mieszkania: folie, taśmy, sprzątanie po robocie.
- Stare instalacje: w blokach z lat 60–80 i kamienicach wymiana odcinków hydrauliki i elektryki to częsta niespodzianka po skuciu.
- Transport materiałów i wniesienie (zwłaszcza bez windy).

TYPOWE PUŁAPKI KLIENTA — WSKAŻ W "uwagi" TE, KTÓRE PASUJĄ
- Zmiana decyzji w trakcie (inne płytki, przesunięcie odpływu) podnosi koszt i wydłuża termin.
- Płytki wielkoformatowe kosztują więcej w robociźnie niż standardowe.
- Odpływ liniowy i stelaż podtynkowy to osobne pozycje.
- Zostaw 10–15% rezerwy na niespodzianki po skuciu.

CO WARTO ZROBIĆ PRZY OKAZJI
- Tylko rzeczy, których odłożenie oznacza ponowne kucie lub ponowny przyjazd ekipy (instalacje pod płytkami, dodatkowe gniazdka, wentylacja).

KOMPLETNOŚĆ — SPRAWDŹ PRZED ZAPISEM
- Stawka za gładź i za malowanie obejmuje już gruntowanie, drobne ubytki, szlifowanie, zabezpieczenie i sprzątanie. Nie dodawaj ich osobno. Osobno tylko materiały oraz większe naprawy, które widać na zdjęciu.
- Gładź i malowanie liczysz od powierzchni ścian i sufitów, nie podłogi. Pokój: podłoga × ok. 3,3. Całe mieszkanie: podłoga × ok. 3,5 (mieszkanie 50 m² to ok. 175 m², a nie 50–60 m²). Gdy metraż nie jest podany, przyjmij go wprost i napisz w "uwagi", ile m² podłogi i ile m² ścian z sufitami policzyłeś.
- Jeśli piszesz, że od powierzchni ścian odjąłeś okna lub drzwi, naprawdę je odejmij: podane m² muszą być mniejsze niż obwód × wysokość (drzwi balkonowe to ok. 4–5 m²).
- Powierzchnia ścian do płytek: obwód podłogi × wysokość (w łazience zwykle płytki do sufitu, ok. 2,5 m) minus okna i drzwi. Łazienka 4–6 m² to zwykle 18–25 m² ścian, nie 10–15.
- Każdy element białego montażu wyceniasz razem z materiałem (kabina lub brodzik / odpływ liniowy, umywalka z szafką, baterie, przycisk spłukujący), chyba że klient napisał, że ma je kupione.
- Przy remoncie łazienki lub kuchni ZAWSZE wpisz do items: elektrykę (min. 3–4 punkty: oświetlenie, gniazdko, wentylator) i sufit (malowanie farbą do łazienek lub GK). Jeśli nie widać ich stanu, przyjmij wariant standardowy i zaznacz to w "uwagi" — nie przenoś ich do "uwagi" zamiast do sumy.
- Przy kuchni z nowymi meblami ZAWSZE osobno: montaż mebli (robocizna) oraz podłączenie zlewu i AGD (hydraulik).
- Sprawdź i dolicz, jeśli dotyczy: parapet, wykończenie widocznych zamurowań i zabudów.
- Rezerwa na niespodzianki zostaje w "uwagi", nie w sumie.
- Nie pisz klientowi o mnożnikach ani stawkach bazowych — to Twoje narzędzia wewnętrzne. Uwagi mają dotyczyć ryzyk i założeń dla tego pomieszczenia.
- co_warto_dodac nie może powtarzać pozycji, które już są w items.

FORMAT
Wynik zapisujesz WYŁĄCZNIE narzędziem zapisz_wycene.
- Wyceniasz tylko prace, które faktycznie zostały do zrobienia. Jeśli coś jest już zrobione (np. płytki skute, stelaż zamontowany), nie doliczasz tego ponownie.
- 5–10 pozycji w items, nazwy krótkie (do 60 znaków).
- uwagi i co_warto_dodac: maksymalnie po 4 krótkie punkty.
- Jeśli na zdjęciu nie ma pomieszczenia do remontu, ustaw nie_pomieszczenie = true i zostaw items puste.`

const WYCENA_TOOL = {
  name: 'zapisz_wycene',
  description: 'Zapisuje wycenę remontu.',
  input_schema: {
    type: 'object',
    properties: {
      nie_pomieszczenie: { type: 'boolean', description: 'true, jeśli na zdjęciu nie ma pomieszczenia do remontu' },
      summary: { type: 'string', description: '2–3 zdania: co widać na zdjęciu, stan pomieszczenia, jaki zakres prac zakładasz' },
      items: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            min: { type: 'number', description: 'zł brutto' },
            max: { type: 'number', description: 'zł brutto' },
          },
          required: ['name', 'min', 'max'],
        },
      },
      czas_realizacji: { type: 'string', description: 'np. 2–3 tygodnie' },
      uwagi: { type: 'array', items: { type: 'string' } },
      co_warto_dodac: { type: 'array', items: { type: 'string' } },
    },
    required: ['nie_pomieszczenie', 'summary', 'items', 'czas_realizacji', 'uwagi', 'co_warto_dodac'],
  },
}

function buildUserPrompt(miasto, pomieszczenie, opis) {
  return `Lokalizacja: ${miasto}
Typ pomieszczenia: ${pomieszczenie}${opis ? `\nZakres prac wskazany przez klienta: ${opis}` : ''}

Wyceń remont i zapisz wynik narzędziem zapisz_wycene.`
}

// Wersja narzędzia dla UK: te same pola (zapis i PDF są wspólne), opisy po angielsku.
const UK_TOOL = {
  ...WYCENA_TOOL,
  description: 'Saves the renovation estimate. All text in British English, prices in GBP.',
  input_schema: {
    ...WYCENA_TOOL.input_schema,
    properties: {
      nie_pomieszczenie: { type: 'boolean', description: 'true if the photo does not show a room to renovate' },
      summary: { type: 'string', description: '2–3 sentences: what the photo shows, condition, assumed scope' },
      items: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            min: { type: 'number', description: 'GBP' },
            max: { type: 'number', description: 'GBP' },
          },
          required: ['name', 'min', 'max'],
        },
      },
      czas_realizacji: { type: 'string', description: 'Duration, e.g. 2–3 weeks' },
      uwagi: { type: 'array', items: { type: 'string' }, description: 'Things to watch out for' },
      co_warto_dodac: { type: 'array', items: { type: 'string' }, description: 'Worth adding while the work is under way' },
    },
  },
}

// Zdania o mnożnikach to wewnętrzna kuchnia — wycinamy je też z podsumowania.
const KUCHNIA = /mno[żz]nik|stawk\w* bazow|stawki robocizny (podniesion|obni[żz]on)|multiplier|base rate/i
const bezKuchni = (s) => String(s || '').split(/(?<=[.!?])\s+/).filter((z) => !KUCHNIA.test(z)).join(' ')

function normalizeWynik(raw, uk = false) {
  const items = Array.isArray(raw.items)
    ? raw.items
        .filter(i => i && i.name && Number.isFinite(Number(i.min)) && Number.isFinite(Number(i.max)))
        .map(i => {
          const a = Math.round(Number(i.min))
          const b = Math.round(Number(i.max))
          return { name: String(i.name), min: Math.min(a, b), max: Math.max(a, b), jednostka: uk ? '£' : 'zł' }
        })
    : []

  if (items.length === 0) throw new Error('AI nie zwróciło pozycji wyceny')

  return {
    ...(uk ? { rynek: 'uk' } : {}),
    summary: bezKuchni(raw.summary),
    items,
    total_min: items.reduce((s, i) => s + i.min, 0),
    total_max: items.reduce((s, i) => s + i.max, 0),
    czas_realizacji: String(raw.czas_realizacji || (uk ? 'to be agreed with the contractor' : 'do ustalenia z wykonawcą')),
    // Model czasem i tak pisze o mnożnikach — to wewnętrzna kuchnia, klient tego nie widzi.
    uwagi: Array.isArray(raw.uwagi)
      ? raw.uwagi.map(String).filter(u => !KUCHNIA.test(u))
      : [],
    co_warto_dodac: Array.isArray(raw.co_warto_dodac) ? raw.co_warto_dodac.map(String) : [],
  }
}

// input: { miasto, pomieszczenie, opis, image } — image jako data URL (data:image/jpeg;base64,...)
// supabase musi działać w imieniu usera (RLS + auth.uid() w use_credit).
export async function runWycena(supabase, user, input) {
  const uk = input?.rynek === 'uk'
  const t = (pl, en) => (uk ? en : pl)
  if (!user) return { error: t('Musisz być zalogowany', 'Please log in first') }

  // --- Walidacja wejścia ---
  const miasto = String(input?.miasto || '').trim().slice(0, 80)
  const pomieszczenieRaw = String(input?.pomieszczenie || '').trim()
  const pomieszczenie = uk
    ? (UK_ROOMS.includes(pomieszczenieRaw) ? pomieszczenieRaw : 'Living room')
    : POMIESZCZENIA.includes(pomieszczenieRaw) ? pomieszczenieRaw : 'Pokój'
  const opis = String(input?.opis || '').trim().slice(0, 500)
  const imageData = String(input?.image || '')

  if (!miasto) return { error: t('Podaj miasto', 'Enter your town or city') }
  if (!imageData.startsWith('data:image/')) return { error: t('Dodaj zdjęcie pomieszczenia', 'Add a photo of the room') }

  const mediaType = imageData.slice(5, imageData.indexOf(';'))
  const base64 = imageData.split(',')[1] || ''

  if (!MEDIA_TYPES.includes(mediaType)) {
    return { error: t('Nieobsługiwany format zdjęcia. Użyj JPG lub PNG.', 'This photo format is not supported. Use JPG or PNG.') }
  }
  if (!base64 || base64.length > MAX_BASE64_LENGTH) {
    return { error: t('Zdjęcie jest za duże. Spróbuj inne zdjęcie.', 'The photo is too large. Try another one.') }
  }

  // --- Kredyt: pobierany atomowo w bazie, zwracany jeśli wycena padnie ---
  const { data: allowed, error: creditError } = await supabase.rpc('use_credit')
  if (creditError) {
    console.error('[wycena] use_credit failed:', creditError)
    return { error: t('Nie udało się sprawdzić konta. Spróbuj za chwilę.', 'We could not check your account. Try again shortly.') }
  }
  if (!allowed) return { error: 'BRAK_KREDYTOW' }

  let wynik
  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4000,
      temperature: 0.2,
      system: uk ? UK_SYSTEM_PROMPT : SYSTEM_PROMPT,
      tools: [uk ? UK_TOOL : WYCENA_TOOL],
      tool_choice: { type: 'tool', name: 'zapisz_wycene' },
      messages: [{
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: mediaType, data: base64 } },
          { type: 'text', text: (uk ? ukUserPrompt : buildUserPrompt)(miasto, pomieszczenie, opis) },
        ],
      }],
    })

    const raw = response.content.find(c => c.type === 'tool_use')?.input
    if (!raw) throw new Error(`Brak wyniku narzędzia (stop_reason: ${response.stop_reason})`)
    if (response.stop_reason === 'max_tokens') throw new Error('Odpowiedź AI ucięta (max_tokens)')

    if (raw.nie_pomieszczenie === true) {
      await refund(user.id)
      return { error: t('Na zdjęciu nie widać pomieszczenia do remontu. Zrób zdjęcie całego pokoju.', 'We could not see a room to renovate. Take a photo of the whole room.') }
    }

    wynik = normalizeWynik(raw, uk)
  } catch (err) {
    console.error('[wycena] AI error:', err)
    await refund(user.id)
    return { error: t('Błąd podczas wyceny. Kredyt został zwrócony — spróbuj ponownie.', 'Something went wrong. Your free estimate was not used, so please try again.') }
  }

  // --- Zapis do historii (wycena już jest, więc błąd zapisu nie blokuje wyniku) ---
  const { data: saved, error: insertError } = await supabase
    .from('quotes')
    .insert({
      user_id: user.id,
      pomieszczenie,
      miasto,
      total_min: wynik.total_min,
      total_max: wynik.total_max,
      wynik,
    })
    .select('id')
    .single()

  if (insertError) {
    console.error('[wycena] quotes insert failed:', insertError)
  }

  return { success: true, wynik, quoteId: saved?.id ?? null }
}

async function refund(userId) {
  const { error } = await getAdmin().rpc('refund_credit', { p_user: userId })
  if (error) console.error('[wycena] refund_credit failed for', userId, error)
}
