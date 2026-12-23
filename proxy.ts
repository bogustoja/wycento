import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  const protectedPaths = ['/dashboard', '/wycena', '/en/estimate']
  // Dokładne dopasowanie albo podścieżka. Samo startsWith('/wycena') łapało też
  // publiczne landingi /wycena-remontu-* i przekierowywało je (i Google) na /login.
  const { pathname } = request.nextUrl
  const isProtected = protectedPaths.some(p => pathname === p || pathname.startsWith(p + '/'))

  if (!user && isProtected) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.startsWith('/en/') ? '/en/login' : '/login'
    return NextResponse.redirect(url)
  }

  if (user && request.nextUrl.pathname === '/login') {
    const url = request.nextUrl.clone()
    url.pathname = '/dashboard'
    return NextResponse.redirect(url)
  }

  if (user && pathname === '/en/login') {
    const url = request.nextUrl.clone()
    url.pathname = '/en/estimate'
    url.search = ''
    return NextResponse.redirect(url)
  }

  // Link z maila potwierdzającego wraca na stronę główną z ?code. Dla wersji angielskiej kończymy logowanie.
  if (pathname === '/' && request.nextUrl.searchParams.has('code') && request.cookies.get('wt_lang')?.value === 'en') {
    const url = request.nextUrl.clone()
    url.pathname = '/auth/callback'
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
