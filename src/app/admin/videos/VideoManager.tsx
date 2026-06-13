'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createVideo, deleteVideo } from '@/app/actions/videos'

export type AdminVideo = {
  id: string
  title: string
  youtubeId: string
  description: string | null
  createdAt: Date
}

export default function VideoManager({ videos }: { videos: AdminVideo[] }) {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [youtubeUrl, setYoutubeUrl] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const fd = new FormData()
    fd.set('title', title)
    fd.set('youtubeUrl', youtubeUrl)
    fd.set('description', description)

    const result = await createVideo(fd)
    setLoading(false)

    if (result?.error) {
      setError(result.error)
      return
    }
    setTitle('')
    setYoutubeUrl('')
    setDescription('')
    router.refresh()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this video?')) return
    await deleteVideo(id)
    router.refresh()
  }

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Add Video</h2>
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
              placeholder="Video title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">YouTube URL *</label>
            <input
              type="text"
              required
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
              placeholder="https://www.youtube.com/watch?v=..."
            />
            <p className="text-xs text-gray-400 mt-1">Paste any YouTube link (watch, youtu.be, shorts) or the 11-character video ID.</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
              placeholder="Optional short description"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-medium rounded-xl hover:from-sky-600 hover:to-emerald-600 transition-all shadow-sm disabled:opacity-50 text-sm"
          >
            {loading ? 'Adding...' : 'Add Video'}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">All Videos ({videos.length})</h3>
        </div>
        {videos.length === 0 ? (
          <p className="p-5 text-sm text-gray-500">No videos yet. Add your first one above.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5">
            {videos.map((video) => (
              <div key={video.id} className="border border-gray-100 rounded-xl overflow-hidden">
                <div className="relative w-full aspect-video bg-gray-100">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${video.youtubeId}`}
                    title={video.title}
                    allowFullScreen
                  />
                </div>
                <div className="p-3 flex items-center justify-between gap-2">
                  <p className="font-medium text-sm text-gray-900 truncate">{video.title}</p>
                  <button
                    onClick={() => handleDelete(video.id)}
                    className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-xs font-medium hover:bg-red-200 flex-shrink-0"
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
  )
}
