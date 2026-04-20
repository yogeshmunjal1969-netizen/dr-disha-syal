import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'

export default async function AdminPatientsPage() {
  const patients = await prisma.patient.findMany({
    include: {
      user: true,
      reports: { select: { id: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Patients</h1>
        <p className="text-gray-500 mt-1">All registered patients ({patients.length})</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                {['Patient', 'Contact', 'Blood Group', 'Gender', 'Reports', 'Joined'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {patients.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {p.user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-sm text-gray-900">{p.user.name}</p>
                        <p className="text-xs text-gray-500">{p.user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600">{p.user.phone || '-'}</td>
                  <td className="px-5 py-4">
                    {p.bloodGroup ? (
                      <span className="px-2.5 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">{p.bloodGroup}</span>
                    ) : '-'}
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600 capitalize">{p.gender || '-'}</td>
                  <td className="px-5 py-4">
                    <span className="px-2.5 py-1 bg-sky-100 text-sky-700 rounded-full text-xs font-medium">
                      {p.reports.length} files
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-500">
                    {formatDate(p.createdAt.toISOString())}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {patients.length === 0 && (
            <div className="text-center py-12 text-gray-400">No patients registered yet</div>
          )}
        </div>
      </div>
    </div>
  )
}
