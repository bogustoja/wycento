import type { Metadata } from "next";

// /en/page.tsx to komponent 'use client' — nie może eksportować metadata,
// dlatego angielskie title/description siedzą tutaj.
export const metadata: Metadata = {
  title: "Renovation cost UK 2026: estimate from a photo — WyceńTo",
  description:
    "Upload a photo of the room, enter your UK town and get a min–max estimate in pounds for labour, materials and hidden costs. 3 free estimates.",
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
