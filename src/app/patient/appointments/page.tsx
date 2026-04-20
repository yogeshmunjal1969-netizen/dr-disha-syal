import { getSession } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'

const statusColor: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  confirmed: 'bg-green-100 text-green-700 border-green-200',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
  completed: 'bg-blue-100 text-blue-700 border-blue-200',
}

const statusIcon: Record<string, string> = {
  pending: '⏳',
  confirmed: '✅',
  cancelled: '❌',
  completed: '🏁',
}

export default async function PatientAppointmentsPage() {
  const session = await getSession()
  if (!session) return null

  const appointments = await prisma.appointment.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Appointments</h1>
          <p className="text-gray-500 mt-1">Track all your appointment bookings</p>
        </div>
        <Link
          href="/book-appointment"
          className="px-5 py-2.5 bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-medium rounded-xl text-sm hover:from-sky-600 hover:to-emerald-600 transition-all shadow-sm"
        >
          + Book New
        </Link>
      </div>

      {appointments.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
          <div className="text-5xl mb-4">📅</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Appointments Yet</h3>
          <p className="text-gray-500 mb-6">Book your first appointment with Dr. Disha Syal</p>
          <Link href="/book-appointment" className="inline-block px-6 py-3 bg-sky-500 text-white rounded-xl font-medium hover:bg-sky-600 transition-colors">
            Book Appointment
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((appt) => (
            <div key={appt.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    📅
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-gray-900 capitalize">{appt.type} Consultation</h3>
                      <span className={`text-xs px-2.5 py-1 rounded-full border font-medium capitalize ${statusColor[appt.status]}`}>
                        {statusIcon[appt.status]} {appt.status}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      <span>📆 {appt.date}</span>
                      <span>🕐 {appt.time}</span>
                    </div>
                    {appt.reason && (
                      <p className="text-sm text-gray-600 mt-2 bg-gray-50 rounded-lg px-3 py-2">
                        <span className="font-medium">Reason:</span> {appt.reason}
                      </p>
                    )}
                    {appt.notes && (
                      <p className="text-sm text-sky-600 mt-2 bg-sky-50 rounded-lg px-3 py-2">
                        <span className="font-medium">Doctor&apos;s Note:</span> {appt.notes}
                      </p>
                    )}
                  </div>
                </div>
                <div className="text-xs text-gray-400">
                  Booked {new Date(appt.createdAt).toLocaleDateString('en-IN')}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
