import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// Wywoływane przez Vercel Cron (vercel.json). Robi prawdziwe zapytanie przez API
// projektu, żeby darmowy Supabase nie uznał projektu za nieaktywny i go nie spauzował.
export const dynamic = 'force-dynamic'

export async function GET(request) {
  const secret = process.env.CRON_SECRET
  if (secret && request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    { auth: { persistSession: false, autoRefreshToken: false } }
  )

  // Zapytanie do bazy przez PostgREST (RLS może zwrócić 0 wierszy, to nadal ruch na bazie).
  const { error: dbError } = await supabase
    .from('quotes')
    .select('id', { count: 'exact', head: true })
  // Ruch na module auth.
  const { error: authError } = await supabase.auth.getSession()

  if (dbError) console.error('[keepalive] db:', dbError.message)
  if (authError) console.error('[keepalive] auth:', authError.message)

  return NextResponse.json({ ok: !dbError, at: new Date().toISOString() })
}
