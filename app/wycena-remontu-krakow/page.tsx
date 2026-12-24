import type { Metadata } from 'next'
import SeoLanding from '../components/SeoLanding'

export const metadata: Metadata = {
  title: 'Wycena remontu Kraków 2026 — ceny za m² i kalkulator',
  description: 'Remont łazienki 5 m² w Krakowie to ok. 18 000–36 000 zł, pokoju 16 m² ok. 7 000–12 000 zł. Stawki glazurnika, malarza i hydraulika. Kalkulator bez logowania.',
}

export default function WycenaKrakow() {
  return (
    <SeoLanding
      calculator={{ room: 'lazienka', city: 'duze', title: 'Kalkulator remontu — stawki dla Krakowa' }}
      path="/wycena-remontu-krakow"
      badge="Kraków · Ceny 2026"
      h1="Wycena remontu w Krakowie —"
      h1Accent="ile to kosztuje w 2026?"
      intro="Kraków jest droższy niż większość miast w Polsce, ale zwykle tańszy od Warszawy. Robociznę liczymy tu o 15–25% wyżej niż w średnim mieście. Sprawdź stawki, policz swój remont i porównaj wynik z ofertą ekipy."
      ctaNav="Wyceń remont w Krakowie →"
      stawkiTitle="Stawki robocizny w Krakowie 2026"
      stawkiNote="Ceny brutto za robociznę (hydraulik i elektryk — z drobnym materiałem), sprawdzone w grudniu 2026. Dolna granica to prosty zakres, górna — krzywe ściany, duży format płytek albo pilny termin."
      stawki={[
        { name: 'Glazurnik — płytki standardowe', min: 115, max: 180, jednostka: 'zł/m²' },
        { name: 'Glazurnik — gres, duży format', min: 165, max: 270, jednostka: 'zł/m²' },
        { name: 'Malarz — 2 warstwy', min: 22, max: 38, jednostka: 'zł/m²' },
        { name: 'Gładź gipsowa', min: 48, max: 68, jednostka: 'zł/m²' },
        { name: 'Panele — montaż', min: 45, max: 75, jednostka: 'zł/m²' },
        { name: 'Hydraulik — punkt wod-kan', min: 400, max: 850, jednostka: 'zł/pkt' },
        { name: 'Elektryk — nowy punkt', min: 180, max: 300, jednostka: 'zł/pkt' },
      ]}
      przykladyTitle="Przykładowe koszty remontu w Krakowie"
      przyklady={[
        { room: 'Łazienka 5 m²', range: '18 000 – 36 000 zł', note: 'pełny remont z materiałami, średni standard' },
        { room: 'Kuchnia 10 m²', range: '25 000 – 47 000 zł', note: 'z meblami, bez AGD' },
        { room: 'Pokój 16 m²', range: '7 000 – 12 000 zł', note: 'gładzie, malowanie, panele' },
      ]}
      lokalneTitle="Na co uważać przy remoncie w Krakowie"
      lokalne={[
        'W kamienicach na Starym Mieście, Kazimierzu i Podgórzu ściany rzadko trzymają kąt, a instalacje bywają stare. Dolicz wyrównanie podłoża, zanim porównasz oferty.',
        'Jeśli budynek jest pod ochroną konserwatora, wymiana okien czy zmiany w układzie mieszkania mogą wymagać zgody. Zapytaj o to zarządcę przed zamówieniem okien.',
        'W starej części Nowej Huty mieszkania bywają wyższe niż w blokach z płyty. Więcej m² ścian to więcej gładzi i malowania przy tym samym metrażu podłogi.',
        'W blokach z wielkiej płyty, na przykład w Mistrzejowicach, Bieńczycach czy na Prądniku, sprawdź przed skuciem przebieg pionów i wentylacji.',
        'Na wąskich ulicach w centrum ustal wcześniej wjazd, parkowanie i miejsce na gruz. Bez tego ekipa doliczy to później.',
      ]}
      faq={[
        { q: 'Ile kosztuje remont łazienki w Krakowie?', a: 'Pełny remont łazienki 5 m² w średnim standardzie to w Krakowie zwykle 18 000–36 000 zł razem z materiałami. W kamienicy z wymianą instalacji kwota rośnie.' },
        { q: 'Ile bierze glazurnik w Krakowie za m²?', a: 'Za standardowe płytki najczęściej 115–180 zł/m² brutto. Gres i duże formaty to zwykle 165–270 zł/m².' },
        { q: 'Ile kosztuje remont mieszkania 50 m² w Krakowie?', a: 'Generalny remont 50 m² w średnim standardzie, z łazienką i meblami kuchennymi, wychodzi w naszym kalkulatorze na ok. 58 000–110 000 zł.' },
        { q: 'Czy remont w Krakowie jest tańszy niż w Warszawie?', a: 'Zwykle tak, ale różnica dotyczy tylko robocizny. Płytki, meble i armatura kosztują podobnie, więc cały remont łazienki jest tańszy o kilka procent, a nie o jedną trzecią.' },
        { q: 'Czy wycena ze zdjęcia jest dokładna?', a: 'To wycena orientacyjna, dlatego dostajesz widełki min–max. Dokładny kosztorys zrobi ekipa po wizycie na miejscu.' },
      ]}
      ctaTitle="Wycena Twojego remontu w Krakowie"
      ctaText="Wrzuć zdjęcie pomieszczenia i wpisz „Kraków”. Dostaniesz widełki z podziałem na robociznę, materiały i koszty, których nie widać na zdjęciu."
      ctaButton="Wyceń mój remont →"
    />
  )
}
