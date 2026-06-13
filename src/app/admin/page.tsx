import { prisma } from '@/lib/prisma'
import Link from 'next/link'

export default async function AdminDashboard() {
  const [
    totalPatients,
    totalAppointments,
    pendingAppointments,
    confirmedAppointments,
    totalReports,
    unreadMessages,
    totalPosts,
    totalVideos,
  ] = await Promise.all([
    prisma.patient.count(),
    prisma.appointment.count(),
    prisma.appointment.count({ where: { status: 'pending' } }),
    prisma.appointment.count({ where: { status: 'confirmed' } }),
    prisma.report.count(),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.post.count({ where: { published: true } }),
    prisma.video.count(),
  ])

  const recentAppointments = await prisma.appointment.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
  })

  const statusColor: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
    completed: 'bg-blue-100 text-blue-700',
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of clinic operations</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Patients', value: totalPatients, icon: '👥', color: 'from-sky-500 to-blue-500' },
          { label: 'Total Appointments', value: totalAppointments, icon: '📅', color: 'from-emerald-500 to-teal-500' },
          { label: 'Pending Appointments', value: pendingAppointments, icon: '⏳', color: 'from-yellow-500 to-orange-500' },
          { label: 'Confirmed Appointments', value: confirmedAppointments, icon: '✅', color: 'from-green-500 to-emerald-500' },
          { label: 'Total Reports', value: totalReports, icon: '📋', color: 'from-purple-500 to-pink-500' },
          { label: 'Unread Messages', value: unreadMessages, icon: '💬', color: 'from-rose-500 to-red-500' },
          { label: 'Published Posts', value: totalPosts, icon: '📝', color: 'from-indigo-500 to-sky-500' },
          { label: 'Videos', value: totalVideos, icon: '🎬', color: 'from-fuchsia-500 to-pink-500' },
        ].map(({ label, value, icon, color }) => (
          <div key={label} className={`bg-gradient-to-br ${color} rounded-2xl p-5 text-white`}>
            <div className="text-2xl mb-2">{icon}</div>
            <p className="text-3xl font-bold">{value}</p>
            <p className="text-white/80 text-sm mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { href: '/admin/appointments', label: 'Manage Appointments', icon: '📅' },
          { href: '/admin/patients', label: 'View Patients', icon: '👥' },
          { href: '/admin/reports', label: 'View Reports', icon: '📋' },
          { href: '/admin/messages', label: 'Read Messages', icon: '💬' },
          { href: '/admin/posts', label: 'Manage Posts', icon: '📝' },
          { href: '/admin/videos', label: 'Manage Videos', icon: '🎬' },
        ].map(({ href, label, icon }) => (
          <Link key={href} href={href} className="bg-white border border-gray-100 rounded-xl p-4 hover:shadow-md transition-shadow text-center card-hover">
            <div className="text-2xl mb-2">{icon}</div>
            <p className="font-medium text-gray-900 text-sm">{label}</p>
          </Link>
        ))}
      </div>

      {/* Recent Appointments */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Recent Appointments</h3>
          <Link href="/admin/appointments" className="text-sky-600 text-xs hover:underline">View all</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                <th className="px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                <th className="px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentAppointments.map((appt) => (
                <tr key={appt.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-sm text-gray-900">{appt.patientName}</p>
                    <p className="text-xs text-gray-500">{appt.patientPhone}</p>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600">
                    <p>{appt.date}</p>
                    <p className="text-xs text-gray-400">{appt.time}</p>
                  </td>
                  <td className="px-5 py-4 text-sm capitalize text-gray-600">{appt.type}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${statusColor[appt.status]}`}>
                      {appt.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
