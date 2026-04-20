import { prisma } from '@/lib/prisma'
import AppointmentActions from './AppointmentActions'

export default async function AdminAppointmentsPage() {
  const appointments = await prisma.appointment.findMany({
    orderBy: { createdAt: 'desc' },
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
        <h1 className="text-2xl font-bold text-gray-900">Appointments</h1>
        <p className="text-gray-500 mt-1">Manage all patient appointment requests</p>
      </div>

      {/* Filter tabs */}
      <div className="flex space-x-2 mb-6 overflow-x-auto">
        {['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map(f => (
          <span key={f} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 cursor-pointer hover:border-sky-300 hover:text-sky-600 transition-colors whitespace-nowrap">
            {f} {f === 'Pending' ? `(${appointments.filter(a => a.status === 'pending').length})` : ''}
          </span>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reason</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {appointments.map((appt) => (
                <tr key={appt.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-sm text-gray-900">{appt.patientName}</p>
                    <p className="text-xs text-gray-500">{appt.patientEmail}</p>
                    <p className="text-xs text-gray-500">{appt.patientPhone}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-900">{appt.date}</p>
                    <p className="text-xs text-gray-500">{appt.time}</p>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600 capitalize">{appt.type}</td>
                  <td className="px-5 py-4">
                    <p className="text-sm text-gray-600 max-w-xs truncate">{appt.reason || '-'}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${statusColor[appt.status]}`}>
                      {appt.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <AppointmentActions id={appt.id} currentStatus={appt.status} />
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
