import { getSession } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PostCard from '@/components/content/PostCard'

export const metadata = {
  title: 'Health Tips - Dr. Disha Syal',
  description: 'Expert articles on digestive health, liver disease, and gastrointestinal wellness by Dr. Disha Syal.',
}

export default async function HealthTipsPage() {
  const session = await getSession()
  const posts = await prisma.post.findMany({
    where: { category: 'health-tip', published: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <>
      <Navbar session={session ? { name: session.name, role: session.role } : null} />
      <main className="pt-16">
        <section className="gradient-hero py-20 px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Health Tips</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Expert advice on digestive health, liver care, and gastrointestinal wellness
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {posts.length === 0 ? (
              <p className="text-center text-gray-500">No articles published yet. Please check back soon.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
