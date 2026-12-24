import type { Metadata } from 'next'
import SeoLanding from '../components/SeoLanding'

export const metadata: Metadata = {
  title: 'Cennik usług remontowych 2026 — robocizna za m² i punkt',
  description: 'Cennik robocizny 2026: malowanie, gładź, płytki, panele, hydraulik, elektryk, sufity. Widełki za m² i za punkt oraz darmowy kalkulator bez logowania.',
}

// Stawki = STAWKI BAZOWE 2026 z app/lib/wycenaCore.js (miasto 100–300 tys.). Zmieniasz tam — zmień i tu.
export default function CennikUslug() {
  return (
    <SeoLanding
      calculator={{ room: 'pokoj', city: 'wojewodzkie', title: 'Policz cały remont, nie tylko stawkę' }}
      path="/cennik-uslug-remontowych"
      badge="Robocizna · Ceny 2026"
      h1="Cennik usług remontowych 2026"
      h1Accent="ile bierze ekipa za m² i za punkt"
      intro="Dostałeś ofertę i nie wiesz, czy stawki są normalne? Poniżej orientacyjne ceny samej robocizny dla średniej wielkości miasta. W kalkulatorze policzysz całość razem z materiałami."
      ctaNav="Wyceń swój remont →"
      stawkiTitle="Ceny robocizny brutto"
      stawkiNote="Stawki orientacyjne dla miasta 100–300 tys. mieszkańców, bez materiałów. W Warszawie licz ok. 25–40% więcej niż w mniejszych miastach."
      stawki={[
        { name: 'Malowanie, 2 warstwy', min: 20, max: 35, jednostka: 'zł/m²' },
        { name: 'Gładź gipsowa', min: 40, max: 56, jednostka: 'zł/m²' },
        { name: 'Płytki do 60×60', min: 120, max: 200, jednostka: 'zł/m²' },
        { name: 'Płytki wielkoformatowe', min: 220, max: 380, jednostka: 'zł/m²' },
        { name: 'Mozaika', min: 250, max: 450, jednostka: 'zł/m²' },
        { name: 'Skucie starych płytek', min: 50, max: 90, jednostka: 'zł/m²' },
        { name: 'Hydroizolacja', min: 40, max: 80, jednostka: 'zł/m²' },
        { name: 'Wyrównanie podłogi, wylewka', min: 40, max: 90, jednostka: 'zł/m²' },
        { name: 'Montaż paneli', min: 45, max: 85, jednostka: 'zł/m²' },
        { name: 'Sufit podwieszany z płyt GK', min: 80, max: 150, jednostka: 'zł/m²' },
        { name: 'Punkt hydrauliczny', min: 300, max: 700, jednostka: 'zł/pkt' },
        { name: 'Nowy punkt elektryczny', min: 150, max: 250, jednostka: 'zł/pkt' },
        { name: 'Biały montaż', min: 300, max: 800, jednostka: 'zł/szt.' },
      ]}
      przykladyTitle="Przykład: robocizna w pokoju 16 m²"
      przyklady={[
        { room: 'Malowanie', range: '1 100 – 1 900 zł', note: 'ściany i sufit, ok. 55 m² powierzchni' },
        { room: 'Gładź i malowanie', range: '3 300 – 5 000 zł', note: 'ta sama powierzchnia, bez materiałów' },
        { room: 'Montaż paneli', range: '700 – 1 400 zł', note: '16 m², równe podłoże' },
      ]}
      lokalneTitle="Jak porównać dwie oferty"
      lokalne={[
        'Poproś o listę prac z ilością i stawką. Jednej kwoty „za całość” nie da się uczciwie porównać.',
        'Sprawdź, czy w cenie płytek jest gruntowanie, fugowanie, docinanie i silikon.',
        'Dopytaj o wywóz gruzu, zabezpieczenie mieszkania i transport materiałów.',
        'Ustal, czy cena jest brutto i czy dostaniesz rachunek lub fakturę.',
        'Dużo niższa stawka często oznacza, że czegoś w ofercie brakuje. Zapytaj o to przed podpisaniem umowy.',
      ]}
      faq={[
        { q: 'Ile kosztuje malowanie za m² w 2026?', a: 'Za samą robociznę przy dwóch warstwach zwykle 20–35 zł za m² ściany lub sufitu, a nie podłogi. Pokój 16 m² ma ok. 55 m² do malowania.' },
        { q: 'Ile bierze glazurnik za m²?', a: 'Za standardowe płytki do 60×60 zwykle 120–200 zł/m². Wielki format to 220–380 zł/m², bo wymaga równego podłoża i często dwóch osób.' },
        { q: 'Dlaczego za małe zlecenie płaci się więcej?', a: 'Ekipa i tak musi dojechać, rozłożyć sprzęt i zabezpieczyć mieszkanie. Dlatego często obowiązuje kwota minimalna, zwykle 300–600 zł.' },
        { q: 'Skąd są te ceny?', a: 'To nasze stawki bazowe, te same, których używa wycena ze zdjęcia. Są orientacyjne: ostateczną cenę podaje wykonawca po obejrzeniu mieszkania.' },
      ]}
      ctaTitle="Masz już ofertę? Sprawdź ją"
      ctaText="Wrzuć zdjęcie pomieszczenia, wpisz miasto i zakres prac. Porównasz widełki pozycja po pozycji z tym, co proponuje ekipa."
      ctaButton="Wyceń za darmo →"
    />
  )
}
