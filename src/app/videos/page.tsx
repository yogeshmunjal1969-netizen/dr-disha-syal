import { getSession } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata = {
  title: 'Videos - Dr. Disha Syal',
  description: 'Educational videos on gastrointestinal health, surgery, and liver care by Dr. Disha Syal.',
}

const YOUTUBE_CHANNEL = 'https://www.youtube.com/channel/UC5Z9LspA9UkKmY_n5hikx1A'

export default async function VideosPage() {
  const session = await getSession()
  const videos = await prisma.video.findMany({ orderBy: { createdAt: 'desc' } })

  return (
    <>
      <Navbar session={session ? { name: session.name, role: session.role } : null} />
      <main className="pt-16">
        <section className="gradient-hero py-20 px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Videos</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Watch Dr. Disha Syal explain GI conditions, treatments, and patient care
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {videos.length === 0 ? (
              <div className="text-center">
                <p className="text-gray-500 mb-6">No videos added yet.</p>
                <a
                  href={YOUTUBE_CHANNEL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 transition-colors"
                >
                  Visit our YouTube channel
                </a>
              </div>
            ) : (
              <>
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
                        {video.description && (
                          <p className="text-gray-500 text-xs mt-1 line-clamp-2">{video.description}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-center mt-10">
                  <a
                    href={YOUTUBE_CHANNEL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-3 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 transition-colors"
                  >
                    View all on YouTube
                  </a>
                </div>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
