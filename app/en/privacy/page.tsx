import type { Metadata } from 'next'
import LegalEN from '../LegalEN'
import { CONTACT_EMAIL, SELLER_LINE } from '../../lib/site'

export const metadata: Metadata = {
  title: 'Privacy policy — WyceńTo',
  description: 'What data WyceńTo collects, why, who processes it and what rights you have.',
  alternates: { canonical: '/en/privacy', languages: {} },
}

const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

export default function Privacy() {
  return (
    <LegalEN title="Privacy policy">
      <section><h2>1. Data controller</h2><p>{SELLER_LINE}, Poland, trading as WyceńTo. Contact: <Mail />.</p></section>
      <section><h2>2. What we collect</h2><ul>
        <li>Your email address, or the email of your Google account if you sign in with Google.</li>
        <li>Room photos, sent to Anthropic (the Claude model) for analysis. We do not save them on our servers.</li>
        <li>Estimates: town, room, your description and the result, saved in your account.</li>
        <li>Technical data such as your IP address and browser in server logs.</li>
      </ul></section>
      <section><h2>3. Why we use it</h2><ul>
        <li>To run your account and produce estimates (performance of a contract).</li>
        <li>For security, preventing abuse and visit statistics (legitimate interests).</li>
        <li>To answer your messages (legitimate interests).</li>
      </ul></section>
      <section><h2>4. Who processes it</h2><ul>
        <li>Supabase: database and login, servers in Ireland.</li>
        <li>Vercel: hosting, functions run in Frankfurt, and anonymous visit statistics.</li>
        <li>Anthropic: photo analysis, USA.</li>
        <li>Google: only if you sign in with Google.</li>
      </ul><p>Some of these companies are based in the USA. Transfers rely on the applicable data privacy framework or standard contractual clauses.</p></section>
      <section><h2>5. How long we keep it</h2><p>Account data and estimates are kept until your account is deleted. Server logs are kept for a short period set by the hosting provider.</p></section>
      <section><h2>6. Your rights</h2><p>You can ask for access to your data, a copy, correction, deletion, restriction or transfer, and you can object to processing based on legitimate interests. Email <Mail />. You can also complain to the UK Information Commissioner’s Office (ICO) or the Polish authority (UODO).</p></section>
      <section><h2>7. Cookies</h2><p>We use only necessary cookies: one set keeps you logged in and one remembers your language. Visit statistics do not use cookies.</p></section>
    </LegalEN>
  )
}
