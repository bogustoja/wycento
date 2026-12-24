import type { Metadata } from 'next'
import UkGuide from '../../components/UkGuide'

const PATH = '/en/bathroom-renovation-cost'

export const metadata: Metadata = {
  title: "Bathroom renovation cost UK 2026 — prices and calculator",
  description: "A full mid-range bathroom refit of 4–6 m² typically costs £5,000–£10,000 outside London. See rates for tiling, plumbing and removal, and work out your own cost.",
  alternates: { canonical: PATH, languages: {} },
  openGraph: { title: "Bathroom renovation cost UK 2026 — prices and calculator", description: "A full mid-range bathroom refit of 4–6 m² typically costs £5,000–£10,000 outside London. See rates for tiling, plumbing and removal, and work out your own cost.", url: PATH, siteName: 'WyceńTo', locale: 'en_GB', type: 'website' },
}

export default function BathroomEN() {
  return (
    <UkGuide
      path={PATH}
      h1={"How much does a bathroom renovation cost in the UK?"}
      intro={"A full mid-range refit of a 4–6 m² bathroom typically costs £5,000 to £10,000 outside London, with materials. London labour usually adds 20–30% to the labour part."}
      room={"bathroom"}
      calcTitle={"Bathroom cost calculator"}
      rates={[
  "Old bathroom removal",
  "Tiling, standard tiles",
  "Tiling, large format or natural stone",
  "Toilet installation",
  "Basin installation",
  "Bath installation",
  "Shower installation",
  "Replacing an extractor fan"
]}
      tipsTitle={"What changes the price of a bathroom"}
      tips={[
  "Wall area matters more than floor area. A 5 m² bathroom tiled to the ceiling has roughly 20 m² of wall.",
  "Large format tiles and natural stone take longer to fit, so labour per m² is higher.",
  "Moving the toilet or shower means new pipework. Keeping the layout is the simplest way to save.",
  "Wet areas need tanking behind the tiles. Check that it is listed in the quote.",
  "In homes built before 2000, have old floor tiles, boards and textured coatings checked for asbestos before removal."
]}
      faq={[
  {
    "q": "Can I keep the old tiles?",
    "a": "Yes, if they are sound and firmly fixed. Replacing only the toilet, basin, shower and fan costs much less. Choose “New fittings, keep the tiles” in the calculator."
  },
  {
    "q": "What do bathroom quotes often leave out?",
    "a": "Waste removal, repairing the wall after old tiles come off, tanking, trims and the extractor fan. Ask for each one to be listed."
  },
  {
    "q": "Do bathroom prices include VAT?",
    "a": "It depends on the firm. Many small firms are not VAT registered, others add 20%. Ask each contractor whether the quoted price includes VAT before you compare."
  }
]}
    />
  )
}
