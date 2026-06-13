import Link from 'next/link'

export type PostCardData = {
  slug: string
  title: string
  excerpt: string | null
  coverImage: string | null
  category: string
  author: string
  createdAt: Date
}

function formatDate(date: Date) {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function PostCard({ post }: { post: PostCardData }) {
  const base = post.category === 'press-release' ? '/press' : '/health-tips'
  const href = `${base}/${post.slug}`

  return (
    <Link
      href={href}
      className="card-hover group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm flex flex-col"
    >
      <div className="h-44 w-full bg-gradient-to-br from-sky-500 to-emerald-500 relative overflow-hidden">
        {post.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/90 text-4xl">
            {post.category === 'press-release' ? '📰' : '💡'}
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs text-sky-600 font-medium mb-1">{formatDate(post.createdAt)}</p>
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-sky-600 transition-colors line-clamp-2">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="text-gray-500 text-sm mt-2 line-clamp-3 flex-1">{post.excerpt}</p>
        )}
        <span className="mt-4 inline-flex items-center text-sky-600 text-sm font-medium">
          Read more
          <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  )
}
