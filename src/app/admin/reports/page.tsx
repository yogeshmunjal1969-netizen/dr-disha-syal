import { prisma } from '@/lib/prisma'
import { formatDate, formatFileSize } from '@/lib/utils'

export default async function AdminReportsPage() {
  const reports = await prisma.report.findMany({
    include: {
      patient: { include: { user: true } },
    },
    orderBy: { uploadedAt: 'desc' },
  })

  const categoryColor: Record<string, string> = {
    general: 'bg-gray-100 text-gray-700',
    blood: 'bg-red-100 text-red-700',
    xray: 'bg-blue-100 text-blue-700',
    mri: 'bg-purple-100 text-purple-700',
    ct: 'bg-orange-100 text-orange-700',
    ultrasound: 'bg-teal-100 text-teal-700',
    endoscopy: 'bg-pink-100 text-pink-700',
    other: 'bg-yellow-100 text-yellow-700',
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Medical Reports</h1>
        <p className="text-gray-500 mt-1">All uploaded patient reports ({reports.length})</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                {['Report', 'Patient', 'Category', 'Size', 'Uploaded', 'View'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {reports.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{r.fileType.includes('pdf') ? '📄' : '🖼️'}</span>
                      <div>
                        <p className="font-medium text-sm text-gray-900 max-w-xs truncate">{r.originalName}</p>
                        {r.description && <p className="text-xs text-gray-400 truncate max-w-xs">{r.description}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-900">{r.patient.user.name}</p>
                    <p className="text-xs text-gray-500">{r.patient.user.email}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${categoryColor[r.category] || categoryColor.other}`}>
                      {r.category}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-500">{formatFileSize(r.fileSize)}</td>
                  <td className="px-5 py-4 text-sm text-gray-500">{formatDate(r.uploadedAt.toISOString())}</td>
                  <td className="px-5 py-4">
                    <a
                      href={r.filePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-sky-100 text-sky-700 rounded-lg text-xs font-medium hover:bg-sky-200 transition-colors"
                    >
                      Open
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {reports.length === 0 && (
            <div className="text-center py-12 text-gray-400">No reports uploaded yet</div>
          )}
        </div>
      </div>
    </div>
  )
}
