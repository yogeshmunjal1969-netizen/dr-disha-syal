import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import PostCard from '@/components/content/PostCard'

export default async function HealthTipsSection() {
  const posts = await prisma.post.findMany({
    where: { category: 'health-tip', published: true },
    orderBy: { createdAt: 'desc' },
    take: 3,
  })

  if (posts.length === 0) return null

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="block text-sky-600 font-semibold text-sm uppercase tracking-wider">From Our Blog</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4 section-title">
            Health Tips
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto mt-6">
            Expert advice on digestive health, liver care, and gastrointestinal wellness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/health-tips"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-medium rounded-xl hover:from-sky-600 hover:to-emerald-600 transition-all shadow-md"
          >
            View All Articles
            <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
