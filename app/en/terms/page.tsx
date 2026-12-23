import type { Metadata } from 'next'
import LegalEN from '../LegalEN'
import { CONTACT_EMAIL, SELLER_LINE } from '../../lib/site'

export const metadata: Metadata = {
  title: 'Terms of use — WyceńTo',
  description: 'Terms of use of the English version of WyceńTo.',
  alternates: { canonical: '/en/terms', languages: {} },
}

const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

export default function Terms() {
  return (
    <LegalEN title="Terms of use">
      <section><h2>1. Who we are</h2><p>WyceńTo (wycento.app) is run by {SELLER_LINE}, Poland. Contact: <Mail />.</p></section>
      <section><h2>2. The service</h2><p>You upload a photo of a room and receive an estimated renovation cost produced with artificial intelligence. Estimates are saved in your account.</p><p>Estimates are for guidance only. They are not a quote, an offer or a survey, and actual costs may differ, for example because of wiring or damp that a photo does not show.</p></section>
      <section><h2>3. Your account</h2><p>You need a free account with a valid email address. Each account includes 3 free estimates in total. You can ask us to delete your account at any time by emailing <Mail />.</p></section>
      <section><h2>4. Paid plan</h2><p>We do not currently sell a paid plan to customers in the UK. The English version is free to use within the limit above.</p></section>
      <section><h2>5. Acceptable use</h2><p>Do not upload unlawful content or photos of people without their consent, share your account, or try to get around the limits.</p></section>
      <section><h2>6. Complaints and liability</h2><p>Send complaints to <Mail />. We reply within 14 days. Because estimates are for guidance, we are not responsible for the difference between an estimate and the price you pay. Nothing in these terms limits rights that you have by law as a consumer.</p></section>
      <section><h2>7. Changes</h2><p>We will email you at least 14 days before a change to these terms. See also our <a href="/en/privacy">Privacy policy</a>.</p></section>
    </LegalEN>
  )
}
