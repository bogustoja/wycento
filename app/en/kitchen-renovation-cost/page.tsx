import type { Metadata } from 'next'
import UkGuide from '../../components/UkGuide'

const PATH = '/en/kitchen-renovation-cost'

export const metadata: Metadata = {
  title: "Kitchen renovation cost UK 2026 — prices and calculator",
  description: "A mid-range kitchen of about 10 m² typically costs £8,000–£18,000 outside London, with units, worktop and appliances. See the rates and work out your own cost.",
  alternates: { canonical: PATH, languages: {} },
  openGraph: { title: "Kitchen renovation cost UK 2026 — prices and calculator", description: "A mid-range kitchen of about 10 m² typically costs £8,000–£18,000 outside London, with units, worktop and appliances. See the rates and work out your own cost.", url: PATH, siteName: 'WyceńTo', locale: 'en_GB', type: 'website' },
}

export default function KitchenEN() {
  return (
    <UkGuide
      path={PATH}
      h1={"How much does a kitchen renovation cost in the UK?"}
      intro={"A mid-range kitchen of about 10 m² typically costs £8,000 to £18,000 outside London, including units, worktop, appliances and fitting. Units and appliances make up a large part of that."}
      room={"kitchen"}
      calcTitle={"Kitchen cost calculator"}
      rates={[
  "Kitchen fitting, average kitchen",
  "LVT flooring, supplied and fitted",
  "Laminate flooring, supplied and fitted",
  "Tiling, standard tiles",
  "Painting walls and ceilings, 2 coats",
  "Plaster skim over a sound wall",
  "New double socket on an existing circuit",
  "Lifting old tiles or glued flooring"
]}
      tipsTitle={"What changes the price of a kitchen"}
      tips={[
  "Units, worktop and appliances vary far more in price than labour. Set that budget first.",
  "Moving the sink or hob adds plumbing, electrical or gas work.",
  "Gas work must be done by a Gas Safe registered engineer.",
  "Some electrical work must be notified or certified. Ask the electrician for the certificate.",
  "Uneven walls and floors need levelling before the units go in."
]}
      faq={[
  {
    "q": "How much is fitting without the units?",
    "a": "Fitting an average kitchen typically costs £1,700 to £3,000 in labour outside London. Plumbing, electrics and flooring are usually priced separately."
  },
  {
    "q": "Can I just refresh my kitchen?",
    "a": "Yes. A new floor and fresh paint cost a fraction of a full refit. Choose “New floor and paint” in the calculator."
  },
  {
    "q": "Do kitchen prices include VAT?",
    "a": "It depends on the firm. Many small firms are not VAT registered, others add 20%. Ask each contractor whether the quoted price includes VAT before you compare."
  }
]}
    />
  )
}
