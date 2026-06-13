import { prisma } from '@/lib/prisma'
import VideoManager from './VideoManager'

export default async function AdminVideosPage() {
  const videos = await prisma.video.findMany({ orderBy: { createdAt: 'desc' } })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Videos</h1>
        <p className="text-gray-500 mt-1">Manage the YouTube videos shown on the website</p>
      </div>
      <VideoManager videos={videos} />
    </div>
  )
}
