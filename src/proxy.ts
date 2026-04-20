import { NextRequest, NextResponse } from 'next/server'
import { decrypt } from '@/lib/session'
import { cookies } from 'next/headers'

const publicRoutes = ['/', '/about', '/services', '/contact', '/book-appointment', '/auth/login', '/auth/register']

export async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname

  // Allow public routes and API routes
  if (publicRoutes.includes(path) || path.startsWith('/api/') || path.startsWith('/_next') || path.startsWith('/uploads')) {
    return NextResponse.next()
  }

  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('session')?.value
  const session = await decrypt(sessionCookie)

  // Redirect unauthenticated users
  if (!session) {
    return NextResponse.redirect(new URL('/auth/login', req.url))
  }

  // Admin route guard
  if (path.startsWith('/admin') && session.role !== 'admin') {
    return NextResponse.redirect(new URL('/patient', req.url))
  }

  // Patient route guard
  if (path.startsWith('/patient') && session.role !== 'patient') {
    return NextResponse.redirect(new URL('/admin', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|uploads/).*)',
  ],
}
