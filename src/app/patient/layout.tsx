import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { logout } from '@/app/actions/auth'

export default async function PatientLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()
  if (!session || session.role !== 'patient') {
    redirect('/auth/login')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-sm border-r border-gray-100 flex flex-col fixed h-full">
        <div className="p-6 border-b border-gray-100">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center">
              <span className="text-white font-bold text-xs">DS</span>
            </div>
            <span className="font-bold text-gray-900 text-sm">Dr. Disha Syal</span>
          </Link>
          <div className="mt-4 p-3 bg-sky-50 rounded-xl">
            <p className="text-xs text-gray-500">Logged in as</p>
            <p className="font-semibold text-gray-900 text-sm truncate">{session.name}</p>
            <span className="text-xs text-sky-600 bg-sky-100 px-2 py-0.5 rounded-full">Patient</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {[
            { href: '/patient', label: 'Dashboard', icon: '🏠' },
            { href: '/patient/appointments', label: 'My Appointments', icon: '📅' },
            { href: '/patient/reports', label: 'Medical Reports', icon: '📋' },
            { href: '/patient/profile', label: 'My Profile', icon: '👤' },
            { href: '/book-appointment', label: 'Book Appointment', icon: '➕' },
          ].map(({ href, label, icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-gray-600 hover:text-sky-600 hover:bg-sky-50 transition-colors text-sm"
            >
              <span>{icon}</span>
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <Link href="/" className="flex items-center space-x-2 px-3 py-2 text-gray-500 hover:text-sky-600 text-sm mb-1">
            <span>🌐</span><span>View Website</span>
          </Link>
          <form action={logout}>
            <button type="submit" className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-red-500 hover:bg-red-50 transition-colors text-sm">
              <span>🚪</span>
              <span>Logout</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-8">
        {children}
      </main>
    </div>
  )
}
