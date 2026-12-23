import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  // Język z ciasteczka ustawianego na /en/login.
  const en = (await cookies()).get('wt_lang')?.value === 'en'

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

    if (en) return NextResponse.redirect(new URL(error ? '/en/login' : '/en/estimate', request.url))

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

  return NextResponse.redirect(new URL(en ? '/en/login' : '/dashboard', request.url))
}
