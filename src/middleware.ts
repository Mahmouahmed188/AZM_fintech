import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Skip middleware for static files, API routes, and Next.js internals
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/static') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  // Check if there's already a locale in the pathname
  const segments = pathname.split('/')
  const firstSegment = segments[1]

  if (firstSegment === 'ar' || firstSegment === 'en') {
    return NextResponse.next()
  }

  // Detect locale from headers or default to Arabic
  const acceptLanguage = request.headers.get('accept-language') || ''
  const locale = acceptLanguage.includes('ar') ? 'ar' : 'ar' // Default to Arabic

  // Redirect to the locale-prefixed URL
  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${pathname}`
  
  return NextResponse.redirect(url)
}

export const config = {
  matcher: [
    '/((?!_next|api|static|.*\\..*).*)',
  ],
}