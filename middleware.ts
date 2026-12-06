import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { ADMIN_SESSION_COOKIE, isValidAdminSessionToken } from '@/lib/server/admin-session'

// Sends anyone without a valid signed admin session to the login page.
// API routes under /api/admin check the session again themselves.
export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/admin/login')) {
    return NextResponse.next()
  }

  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value
  if (await isValidAdminSessionToken(token)) {
    return NextResponse.next()
  }

  const response = NextResponse.redirect(new URL('/admin/login', request.url))
  if (token) response.cookies.delete(ADMIN_SESSION_COOKIE)
  return response
}

export const config = {
  matcher: ['/admin/:path*'],
}
