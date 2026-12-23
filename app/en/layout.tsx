import type { Metadata } from "next";

// /en/page.tsx to komponent 'use client' — nie może eksportować metadata,
// dlatego angielskie title/description siedzą tutaj.
export const metadata: Metadata = {
  title: "Renovation cost in Poland: estimate from a photo — WyceńTo",
  description:
    "Renovating a flat in Poland? Upload a photo, enter the city and get a min–max estimate in PLN for labour, materials and hidden costs. App in Polish.",
  alternates: {
    canonical: "/en",
    languages: { "pl-PL": "/", en: "/en", "x-default": "/" },
  },
  openGraph: {
    url: "./",
    siteName: "WyceńTo",
    locale: "en_GB",
    type: "website",
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return children;
}
