import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')

  if (code) {
    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() { return cookieStore.getAll() },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          },
        },
      }
    )
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    // Nowy użytkownik (zero wycen) trafia od razu do formularza, a nie na pusty panel.
    if (!error) {
      const { count, error: countError } = await supabase
        .from('quotes')
        .select('id', { count: 'exact', head: true })
      if (!countError && count === 0) {
        return NextResponse.redirect(new URL('/wycena', request.url))
      }
    }
  }

  return NextResponse.redirect(new URL('/dashboard', request.url))
}
