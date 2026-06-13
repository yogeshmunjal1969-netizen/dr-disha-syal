import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { logout } from '@/app/actions/auth'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()
  if (!session || session.role !== 'admin') {
    redirect('/auth/login')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col fixed h-full">
        <div className="p-6 border-b border-gray-700">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center">
              <span className="text-white font-bold text-xs">DS</span>
            </div>
            <span className="font-bold text-sm">Admin Panel</span>
          </Link>
          <div className="mt-4 p-3 bg-gray-800 rounded-xl">
            <p className="text-xs text-gray-400">Logged in as</p>
            <p className="font-semibold text-sm">{session.name}</p>
            <span className="text-xs text-emerald-400">Administrator</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {[
            { href: '/admin', label: 'Dashboard', icon: '📊' },
            { href: '/admin/appointments', label: 'Appointments', icon: '📅' },
            { href: '/admin/patients', label: 'Patients', icon: '👥' },
            { href: '/admin/reports', label: 'Reports', icon: '📋' },
            { href: '/admin/messages', label: 'Messages', icon: '💬' },
            { href: '/admin/posts', label: 'Posts', icon: '📝' },
            { href: '/admin/videos', label: 'Videos', icon: '🎬' },
          ].map(({ href, label, icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-gray-300 hover:text-white hover:bg-gray-700 transition-colors text-sm"
            >
              <span>{icon}</span>
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <Link href="/" className="flex items-center space-x-2 px-3 py-2 text-gray-400 hover:text-white text-sm mb-1">
            <span>🌐</span><span>View Website</span>
          </Link>
          <form action={logout}>
            <button type="submit" className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-red-400 hover:bg-red-900/20 transition-colors text-sm">
              <span>🚪</span><span>Logout</span>
            </button>
          </form>
        </div>
      </aside>

      <main className="ml-64 flex-1 p-8">
        {children}
      </main>
    </div>
  )
}
