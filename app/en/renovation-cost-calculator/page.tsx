import type { Metadata } from 'next'
import UkGuide from '../../components/UkGuide'

const PATH = '/en/renovation-cost-calculator'

export const metadata: Metadata = {
  title: "Renovation cost calculator UK 2026 — free, no sign-up",
  description: "Free UK renovation cost calculator. Choose the room, floor area, region and finish, and see a min–max cost in pounds with a breakdown.",
  alternates: { canonical: PATH, languages: { 'pl-PL': '/kalkulator-remontu', en: PATH } },
  openGraph: { title: "Renovation cost calculator UK 2026 — free, no sign-up", description: "Free UK renovation cost calculator. Choose the room, floor area, region and finish, and see a min–max cost in pounds with a breakdown.", url: PATH, siteName: 'WyceńTo', locale: 'en_GB', type: 'website' },
}

export default function CalculatorEN() {
  return (
    <UkGuide
      path={PATH}
      h1={"UK renovation cost calculator"}
      intro={"Choose a room, enter the floor area and pick your region. You get a min–max cost in pounds with a breakdown, and you do not need an account."}
      room={"bathroom"}
      calcTitle={"Work out your renovation cost"}
      rates={[
  "Painting walls and ceilings, 2 coats",
  "Plaster skim over a sound wall",
  "Tiling, standard tiles",
  "Laminate flooring, supplied and fitted",
  "LVT flooring, supplied and fitted",
  "Old bathroom removal",
  "Kitchen fitting, average kitchen",
  "New double socket on an existing circuit"
]}
      tipsTitle={"How to read the result"}
      tips={[
  "The lower figure suits a simple room with no surprises behind the old finishes.",
  "The upper figure allows for uneven walls, some pipework or wiring changes and a busier contractor.",
  "Keep a 10–15% contingency on top. It is not included in the result.",
  "If a quote is far below the lower figure, ask what it leaves out. Waste removal and preparation are common gaps."
]}
      faq={[
  {
    "q": "Is the calculator free?",
    "a": "Yes. It works without an account or an email address. If you sign up, you also get 3 free estimates based on a photo of your room."
  },
  {
    "q": "Where do the rates come from?",
    "a": "They are guide prices compiled in December 2026 from public UK price guides, including Checkatrade, MyBuilder and MyJobQuote. The finish levels are our own assumption about material prices."
  },
  {
    "q": "Do the prices include VAT?",
    "a": "It depends on the firm. Many small firms are not VAT registered, others add 20%. Ask each contractor whether the quoted price includes VAT before you compare."
  },
  {
    "q": "Is the result a quote?",
    "a": "No. It is a guide for planning a budget. Get at least three written quotes after a site visit."
  }
]}
    />
  )
}
