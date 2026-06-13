'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { logout } from '@/app/actions/auth'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/health-tips', label: 'Health Tips' },
  { href: '/videos', label: 'Videos' },
  { href: '/press', label: 'Press' },
  { href: '/book-appointment', label: 'Book Appointment' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar({ session }: { session: { name: string; role: string } | null }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">DS</span>
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm leading-tight">Dr. Disha Syal</p>
              <p className="text-xs text-sky-600">GI &amp; Laparoscopic Surgeon</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  pathname === link.href
                    ? 'text-sky-600 bg-sky-50'
                    : 'text-gray-600 hover:text-sky-600 hover:bg-sky-50'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {session ? (
              <>
                <Link
                  href={session.role === 'admin' ? '/admin' : '/patient'}
                  className="text-sm text-gray-600 hover:text-sky-600 font-medium"
                >
                  {session.name}
                </Link>
                <form action={logout}>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Logout
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="px-4 py-2 text-sm text-sky-600 font-medium border border-sky-200 rounded-lg hover:bg-sky-50 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/auth/register"
                  className="px-4 py-2 text-sm bg-gradient-to-r from-sky-500 to-emerald-500 text-white rounded-lg hover:from-sky-600 hover:to-emerald-600 transition-all shadow-sm"
                >
                  Patient Portal
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 mt-2 pt-2 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  'block px-3 py-2 rounded-lg text-sm font-medium',
                  pathname === link.href ? 'text-sky-600 bg-sky-50' : 'text-gray-600 hover:bg-sky-50'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 flex flex-col space-y-2">
              {session ? (
                <Link href={session.role === 'admin' ? '/admin' : '/patient'} className="px-3 py-2 text-sm text-sky-600 font-medium">
                  My Dashboard
                </Link>
              ) : (
                <>
                  <Link href="/auth/login" className="px-3 py-2 text-sm border border-sky-200 rounded-lg text-center text-sky-600">Login</Link>
                  <Link href="/auth/register" className="px-3 py-2 text-sm bg-sky-500 text-white rounded-lg text-center">Patient Portal</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
