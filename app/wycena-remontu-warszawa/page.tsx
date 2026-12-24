import type { Metadata } from 'next'
import SeoLanding from '../components/SeoLanding'

export const metadata: Metadata = {
  title: 'Wycena remontu Warszawa 2026 — ceny za m² i kalkulator',
  description: 'Remont łazienki 5 m² w Warszawie to ok. 19 000–39 000 zł, pokoju 16 m² ok. 7 000–13 000 zł. Stawki glazurnika, malarza i hydraulika. Kalkulator bez logowania.',
}

export default function WycenaWarszawa() {
  return (
    <SeoLanding
      calculator={{ room: 'lazienka', city: 'warszawa', title: 'Kalkulator remontu — stawki dla Warszawy' }}
      path="/wycena-remontu-warszawa"
      badge="Warszawa · Ceny 2026"
      h1="Wycena remontu w Warszawie —"
      h1Accent="ile to kosztuje w 2026?"
      intro="Warszawa należy do najdroższych miast na remont w Polsce. Liczymy tu robociznę o 25–40% wyżej niż w średnim mieście, a materiały tak samo jak wszędzie. Poniżej policzysz swój remont i porównasz stawki z ofertą, którą dostałeś."
      ctaNav="Wyceń remont w Warszawie →"
      stawkiTitle="Stawki robocizny w Warszawie 2026"
      stawkiNote="Ceny brutto za robociznę (hydraulik i elektryk — z drobnym materiałem), sprawdzone w grudniu 2026. Dolna granica to prosty zakres, górna — trudne podłoże, pilny termin albo dojazd do ścisłego centrum."
      stawki={[
        { name: 'Glazurnik — płytki standardowe', min: 130, max: 220, jednostka: 'zł/m²' },
        { name: 'Glazurnik — gres, duży format', min: 190, max: 320, jednostka: 'zł/m²' },
        { name: 'Malarz — 2 warstwy', min: 25, max: 45, jednostka: 'zł/m²' },
        { name: 'Gładź gipsowa', min: 50, max: 75, jednostka: 'zł/m²' },
        { name: 'Panele — montaż', min: 50, max: 90, jednostka: 'zł/m²' },
        { name: 'Hydraulik — punkt wod-kan', min: 500, max: 1000, jednostka: 'zł/pkt' },
        { name: 'Elektryk — nowy punkt', min: 190, max: 350, jednostka: 'zł/pkt' },
      ]}
      przykladyTitle="Przykładowe koszty remontu w Warszawie"
      przyklady={[
        { room: 'Łazienka 5 m²', range: '19 000 – 39 000 zł', note: 'pełny remont z materiałami, średni standard' },
        { room: 'Kuchnia 10 m²', range: '26 000 – 50 000 zł', note: 'z meblami, bez AGD' },
        { room: 'Pokój 16 m²', range: '7 000 – 13 000 zł', note: 'gładzie, malowanie, panele' },
      ]}
      lokalneTitle="Na co uważać przy remoncie w Warszawie"
      lokalne={[
        'Kamienice na Pradze, w Śródmieściu i na Ochocie często mają krzywe ściany i starą instalację. Wyrównanie podłoża i nowe przewody potrafią podnieść koszt łazienki o kilka tysięcy złotych.',
        'W blokach z wielkiej płyty, na przykład na Ursynowie, Bemowie czy Bródnie, sprawdź przed skuciem, którędy idą piony i wentylacja. Przesunięcie odpływu bywa najdroższą częścią łazienki.',
        'W nowych osiedlach na Białołęce, w Wilanowie czy na Woli odpada skuwanie, ale dochodzi wyrównanie ścian i posadzek po deweloperze. Policz to jako wykończenie, a nie remont.',
        'W centrum dopytaj, kto płaci za parkowanie busa i miejsce na kontener na gruz. To częsta dopłata poza ofertą.',
        'Godziny głośnych prac i zmiany w pionach uzgodnij ze wspólnotą lub spółdzielnią, zanim wejdzie ekipa.',
      ]}
      faq={[
        { q: 'Ile kosztuje remont łazienki w Warszawie?', a: 'Pełny remont łazienki 5 m² w średnim standardzie to w Warszawie zwykle 19 000–39 000 zł razem z materiałami. Górna granica dotyczy starych instalacji i droższych płytek.' },
        { q: 'Ile bierze glazurnik w Warszawie za m²?', a: 'Za układanie standardowych płytek najczęściej 130–220 zł/m² brutto. Gres i duże formaty (60×120 i większe) to zwykle 190–320 zł/m².' },
        { q: 'Ile kosztuje remont mieszkania 50 m² w Warszawie?', a: 'Generalny remont 50 m² w średnim standardzie, z łazienką i meblami kuchennymi, wychodzi w naszym kalkulatorze na ok. 60 000–117 000 zł. Przy wymianie wszystkich instalacji kwota rośnie.' },
        { q: 'Czy cena zależy od dzielnicy?', a: 'Mniej, niż się wydaje. Te same ekipy pracują w całym mieście, więc o cenie bardziej decyduje stan budynku, piętro bez windy, parkowanie i zakres prac niż sama dzielnica.' },
        { q: 'Czy wycena ze zdjęcia jest dokładna?', a: 'To wycena orientacyjna, dlatego dostajesz widełki min–max, a nie jedną liczbę. Dokładny kosztorys zrobi ekipa po wizycie na miejscu.' },
      ]}
      ctaTitle="Wycena Twojego remontu w Warszawie"
      ctaText="Wrzuć zdjęcie pomieszczenia i wpisz „Warszawa”. Dostaniesz widełki z podziałem na robociznę, materiały i koszty, których nie widać na zdjęciu."
      ctaButton="Wyceń mój remont →"
    />
  )
}
