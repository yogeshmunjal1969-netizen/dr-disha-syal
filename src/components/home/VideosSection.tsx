import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export default async function VideosSection() {
  const videos = await prisma.video.findMany({
    orderBy: { createdAt: 'desc' },
    take: 3,
  })

  if (videos.length === 0) return null

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="block text-sky-600 font-semibold text-sm uppercase tracking-wider">Watch & Learn</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4 section-title">
            Latest Videos
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto mt-6">
            Dr. Disha Syal explains GI conditions, treatments, and patient care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div key={video.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <div className="relative w-full aspect-video bg-gray-100">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${video.youtubeId}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">{video.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/videos"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-medium rounded-xl hover:from-sky-600 hover:to-emerald-600 transition-all shadow-md"
          >
            View All Videos
            <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
