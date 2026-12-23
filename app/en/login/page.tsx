import type { Metadata } from 'next'
import LoginForm from '../../components/LoginForm'

export const metadata: Metadata = {
  title: 'Log in or sign up — WyceńTo',
  robots: { index: false, follow: false },
  alternates: { canonical: '/en/login', languages: {} },
}

export default function LoginEN() {
  return <LoginForm initialLang="en" />
}
