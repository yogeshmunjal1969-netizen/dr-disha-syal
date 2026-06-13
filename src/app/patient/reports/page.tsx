'use client'

import { useState, useEffect } from 'react'
import { formatDate, formatFileSize } from '@/lib/utils'

type Report = {
  id: string
  originalName: string
  fileType: string
  fileSize: number
  category: string
  description: string | null
  filePath: string
  uploadedAt: string
}

const categories = [
  { value: 'general', label: 'General' },
  { value: 'blood', label: 'Blood Test' },
  { value: 'xray', label: 'X-Ray' },
  { value: 'mri', label: 'MRI' },
  { value: 'ct', label: 'CT Scan' },
  { value: 'ultrasound', label: 'Ultrasound' },
  { value: 'endoscopy', label: 'Endoscopy' },
  { value: 'other', label: 'Other' },
]

export default function PatientReportsPage() {
  const [reports, setReports] = useState<Report[]>([])
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(true)

  async function fetchReports() {
    try {
      const res = await fetch('/api/reports')
      if (res.ok) {
        const data = await res.json()
        setReports(data.reports || [])
      }
    } catch {
      console.error('Failed to fetch reports')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const res = await fetch('/api/reports')
        if (res.ok) {
          const data = await res.json()
          if (active) setReports(data.reports || [])
        }
      } catch {
        console.error('Failed to fetch reports')
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [])

  async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!selectedFile) {
      setUploadError('Please select a file')
      return
    }
    setUploading(true)
    setUploadError('')
    setUploadSuccess(false)

    const formData = new FormData(e.currentTarget)
    formData.set('file', selectedFile)

    try {
      const res = await fetch('/api/reports/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (res.ok) {
        setUploadSuccess(true)
        setSelectedFile(null)
        ;(e.target as HTMLFormElement).reset()
        fetchReports()
      } else {
        setUploadError(data.error || 'Upload failed')
      }
    } catch {
      setUploadError('Upload failed. Please try again.')
    }
    setUploading(false)
  }

  async function deleteReport(id: string) {
    if (!confirm('Are you sure you want to delete this report?')) return
    const res = await fetch(`/api/reports/${id}`, { method: 'DELETE' })
    if (res.ok) {
      setReports(reports.filter(r => r.id !== id))
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Medical Reports</h1>
        <p className="text-gray-500 mt-1">Upload and manage your medical reports securely</p>
      </div>

      {/* Upload Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-8">
        <div className="p-6 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Upload New Report</h2>
          <p className="text-sm text-gray-500 mt-1">Supported formats: PDF, JPG, PNG (Max 10MB)</p>
        </div>
        <div className="p-6">
          {uploadError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{uploadError}</div>
          )}
          {uploadSuccess && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
              ✓ Report uploaded successfully!
            </div>
          )}

          <form onSubmit={handleUpload} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Report Category</label>
                <select name="category" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm">
                  {categories.map(c => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select File *</label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:bg-sky-50 file:text-sky-700 file:text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
              <input
                type="text"
                name="description"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
                placeholder="e.g. Blood test from Apollo, Jan 2024"
              />
            </div>

            {selectedFile && (
              <div className="p-3 bg-sky-50 rounded-lg flex items-center space-x-3">
                <span className="text-2xl">{selectedFile.type.includes('pdf') ? '📄' : '🖼️'}</span>
                <div>
                  <p className="text-sm font-medium text-gray-900">{selectedFile.name}</p>
                  <p className="text-xs text-gray-500">{formatFileSize(selectedFile.size)}</p>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={uploading || !selectedFile}
              className="px-6 py-3 bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-semibold rounded-xl hover:from-sky-600 hover:to-emerald-600 transition-all shadow-md disabled:opacity-50"
            >
              {uploading ? 'Uploading...' : '📤 Upload Report'}
            </button>
          </form>
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Your Reports ({reports.length})</h2>
        </div>
        <div className="p-5">
          {loading ? (
            <div className="text-center py-8 text-gray-400">Loading reports...</div>
          ) : reports.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-4xl mb-3">📂</p>
              <p className="text-gray-500">No reports uploaded yet</p>
              <p className="text-gray-400 text-sm mt-1">Upload your medical reports above to get started</p>
            </div>
          ) : (
            <div className="space-y-3">
              {reports.map((report) => (
                <div key={report.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-sky-50 transition-colors">
                  <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {report.fileType.includes('pdf') ? '📄' : '🖼️'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{report.originalName}</p>
                    <div className="flex items-center space-x-2 mt-0.5">
                      <span className="text-xs text-sky-600 bg-sky-100 px-2 py-0.5 rounded-full capitalize">{report.category}</span>
                      <span className="text-xs text-gray-400">{formatFileSize(report.fileSize)}</span>
                      <span className="text-xs text-gray-400">{formatDate(report.uploadedAt)}</span>
                    </div>
                    {report.description && (
                      <p className="text-xs text-gray-500 mt-1 truncate">{report.description}</p>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <a
                      href={report.filePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-sky-100 text-sky-700 rounded-lg text-xs font-medium hover:bg-sky-200 transition-colors"
                    >
                      View
                    </a>
                    <button
                      onClick={() => deleteReport(report.id)}
                      className="px-3 py-1.5 bg-red-100 text-red-600 rounded-lg text-xs font-medium hover:bg-red-200 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
