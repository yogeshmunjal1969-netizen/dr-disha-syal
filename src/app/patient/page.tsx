import { getSession } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'

export default async function PatientDashboard() {
  const session = await getSession()
  if (!session) return null

  const patient = await prisma.patient.findUnique({
    where: { userId: session.userId },
    include: {
      reports: { orderBy: { uploadedAt: 'desc' }, take: 3 },
    },
  })

  const appointments = await prisma.appointment.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: 'desc' },
    take: 3,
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
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {session.name.split(' ')[0]}! 👋</h1>
        <p className="text-gray-500 mt-1">Here&apos;s your health dashboard overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Appointments', value: appointments.length.toString(), icon: '📅', color: 'bg-sky-50 text-sky-600' },
          { label: 'Medical Reports', value: (patient?.reports.length || 0).toString(), icon: '📋', color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Next Appointment', value: appointments.find(a => a.status === 'confirmed')?.date || 'None', icon: '⏰', color: 'bg-purple-50 text-purple-600' },
        ].map(({ label, value, icon, color }) => (
          <div key={label} className={`${color} rounded-2xl p-5`}>
            <div className="text-2xl mb-2">{icon}</div>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm opacity-75 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { href: '/book-appointment', label: 'Book Appointment', icon: '📅', desc: 'Schedule a new visit' },
          { href: '/patient/reports', label: 'Upload Report', icon: '📤', desc: 'Share medical reports' },
          { href: '/patient/appointments', label: 'View Appointments', icon: '🗓️', desc: 'Check your schedule' },
          { href: '/patient/profile', label: 'Update Profile', icon: '✏️', desc: 'Edit your information' },
        ].map(({ href, label, icon, desc }) => (
          <Link key={href} href={href} className="bg-white border border-gray-100 rounded-xl p-4 hover:shadow-md transition-shadow card-hover text-center">
            <div className="text-3xl mb-2">{icon}</div>
            <p className="font-semibold text-gray-900 text-sm">{label}</p>
            <p className="text-gray-500 text-xs mt-1">{desc}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Appointments */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Recent Appointments</h3>
            <Link href="/patient/appointments" className="text-sky-600 text-xs hover:underline">View all</Link>
          </div>
          <div className="p-5">
            {appointments.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-gray-400 text-sm">No appointments yet</p>
                <Link href="/book-appointment" className="mt-2 inline-block text-sky-600 text-sm hover:underline">Book your first appointment →</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {appointments.map((appt) => (
                  <div key={appt.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-medium text-sm text-gray-900">{appt.type} Consultation</p>
                      <p className="text-xs text-gray-500">{appt.date} at {appt.time}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${statusColor[appt.status]}`}>
                      {appt.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Recent Reports</h3>
            <Link href="/patient/reports" className="text-sky-600 text-xs hover:underline">View all</Link>
          </div>
          <div className="p-5">
            {!patient?.reports.length ? (
              <div className="text-center py-6">
                <p className="text-gray-400 text-sm">No reports uploaded yet</p>
                <Link href="/patient/reports" className="mt-2 inline-block text-sky-600 text-sm hover:underline">Upload your first report →</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {patient.reports.map((report) => (
                  <div key={report.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                    <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center text-sky-600 flex-shrink-0">
                      {report.fileType.includes('pdf') ? '📄' : '🖼️'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-gray-900 truncate">{report.originalName}</p>
                      <p className="text-xs text-gray-500">{formatDate(report.uploadedAt.toISOString())} · {report.category}</p>
                    </div>
                    <a href={report.filePath} target="_blank" rel="noopener noreferrer" className="text-xs text-sky-600 hover:underline">View</a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
