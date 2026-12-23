import Brand from '../components/Brand'

export default function LegalEN({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main lang="en" className="min-h-screen bg-bg text-ink">
      <header className="border-b border-line px-6 py-4"><div className="mx-auto max-w-3xl"><Brand href="/en" /></div></header>
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="mb-2 text-4xl font-extrabold">{title}</h1>
        <p className="mb-12 text-sm text-muted">Effective from 23 December 2026</p>
        <div className="space-y-8 text-sm leading-relaxed text-ink-2 [&_a]:text-accent-2 [&_a]:underline [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:mt-1.5 [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">{children}</div>
      </div>
    </main>
  )
}
