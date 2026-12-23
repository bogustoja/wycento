import type { Metadata } from 'next'
import SeoLanding from '../components/SeoLanding'

export const metadata: Metadata = {
  title: 'Wykończenie mieszkania deweloperskiego 2026 — cena za m²',
  description: 'Ile kosztuje wykończenie mieszkania ze stanu deweloperskiego w 2026? Od ok. 1500 do 5000 zł/m² z materiałami. Przykład dla 50 m² i lista kosztów, o których łatwo zapomnieć.',
}

export default function WykonczenieMieszkania() {
  return (
    <SeoLanding
      path="/ile-kosztuje-wykonczenie-mieszkania"
      badge="Stan deweloperski · Ceny 2026"
      h1="Ile kosztuje wykończenie mieszkania"
      h1Accent="ze stanu deweloperskiego?"
      intro="Po odbiorze kluczy masz tynki, wylewki, okna i instalacje. Reszta jest po Twojej stronie: ściany, podłogi, drzwi, łazienka i kuchnia. Poniżej widełki za m² i przykład dla 50 m²."
      ctaNav="Wyceń swoje mieszkanie →"
      stawkiTitle="Koszt wykończenia za m² (robocizna i materiały)"
      stawkiNote="Na m² podłogi, bez mebli, zabudowy kuchennej i AGD. Dla porównania: publiczne zestawienia na 2026 rok podają średnio ok. 1800–3500 zł/m² (Murator)."
      stawki={[
        { name: 'Ekonomiczny: panele, proste płytki, malowanie, podstawowa armatura', min: 1500, max: 2000, jednostka: 'zł/m²' },
        { name: 'Średni: lepsze podłogi i płytki, stelaż WC, dodatkowe punkty elektryczne', min: 2000, max: 3000, jednostka: 'zł/m²' },
        { name: 'Wyższy: drewno, wielki format, sufity podwieszane, zabudowy', min: 3000, max: 5000, jednostka: 'zł/m²' },
      ]}
      przykladyTitle="Przykład: mieszkanie 50 m²"
      przyklady={[
        { room: 'Ekonomiczny', range: '75 000 – 100 000 zł', note: 'gotowe do wprowadzenia, bez kuchni i mebli' },
        { room: 'Średni', range: '100 000 – 150 000 zł', note: 'najczęstszy wybór przy mieszkaniu dla siebie' },
        { room: 'Wyższy', range: '150 000 – 250 000 zł', note: 'droższe materiały i więcej pracy ekipy' },
      ]}
      lokalneTitle="Koszty, których zwykle nie ma w pierwszej ofercie"
      lokalne={[
        'Kuchnia: meble i AGD to osobny budżet, często kilkadziesiąt tysięcy złotych.',
        'Gładzie: tynk od dewelopera rzadko nadaje się od razu do malowania. Sprawdź ściany lampą z boku jeszcze przy odbiorze.',
        'Wyrównanie wylewki pod panele i płytki. Poproś ekipę o pomiar przed wyceną, a nie po podpisaniu umowy.',
        'Dodatkowe punkty elektryczne i przesunięcie podejść wodnych. Najtaniej zrobić to przed gładziami i płytkami.',
        'Transport, wniesienie, wywóz odpadów i sprzątanie po pracach.',
        'Rezerwa 10–15% na rzeczy, które wyjdą w trakcie.',
      ]}
      faq={[
        { q: 'Ile kosztuje wykończenie mieszkania 50 m² pod klucz?', a: 'Przy średnim standardzie ok. 100–150 tys. zł za robociznę i materiały. Kuchnię z AGD i meble dolicz osobno.' },
        { q: 'Czy wykończenie jest tańsze niż remont generalny?', a: 'Przy tym samym standardzie zwykle tak, bo odpadają rozbiórki, wywóz gruzu i wymiana starych instalacji. Różnica znika, gdy wybierasz droższe materiały albo mocno zmieniasz układ instalacji.' },
        { q: 'Ile trwa wykończenie mieszkania?', a: 'Mieszkanie ok. 50 m² to zwykle 2–4 miesiące razem z oczekiwaniem na materiały i meble na wymiar. Dobre ekipy mają kolejki, więc rezerwuj termin jeszcze przed odbiorem kluczy.' },
        { q: 'W jakiej kolejności wykańczać mieszkanie?', a: 'Najpierw przeróbki elektryki i hydrauliki, potem sufity i gładzie, płytki, malowanie, podłogi, a na końcu drzwi, biały montaż i meble.' },
        { q: 'Czy mogę wycenić stan deweloperski ze zdjęcia?', a: 'Tak. Zrób zdjęcie pustego pomieszczenia, wybierz jego typ i w opisie napisz „stan deweloperski” oraz co chcesz zrobić. Dostaniesz orientacyjne widełki min–max, nie wiążący kosztorys.' },
      ]}
      ctaTitle="Sprawdź swoje mieszkanie, zanim podpiszesz umowę z ekipą"
      ctaText="Wrzuć zdjęcie pomieszczenia i wpisz miasto. Dostaniesz listę prac z widełkami, z którą łatwiej porównać oferty."
      ctaButton="Wyceń za darmo →"
    />
  )
}
