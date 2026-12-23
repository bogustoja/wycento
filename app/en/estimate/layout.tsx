import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'New estimate — WyceńTo',
  robots: { index: false, follow: false },
  alternates: { canonical: '/en/estimate', languages: {} },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
