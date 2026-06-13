import Link from 'next/link'

export type PostArticleData = {
  title: string
  content: string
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

export default function PostArticle({ post }: { post: PostArticleData }) {
  const isPress = post.category === 'press-release'
  const backHref = isPress ? '/press' : '/health-tips'
  const backLabel = isPress ? 'Press & News' : 'Health Tips'

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href={backHref} className="inline-flex items-center text-sky-600 text-sm font-medium mb-6 hover:underline">
        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to {backLabel}
      </Link>

      <p className="text-sm text-sky-600 font-medium">{formatDate(post.createdAt)}</p>
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-3">{post.title}</h1>
      <p className="text-gray-500 text-sm mb-8">By {post.author}</p>

      {post.coverImage && (
        <div className="rounded-2xl overflow-hidden mb-8 border border-gray-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.coverImage} alt={post.title} className="w-full object-cover" />
        </div>
      )}

      <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
        {post.content}
      </div>

      <div className="mt-12 pt-8 border-t border-gray-100 text-center">
        <p className="text-gray-600 mb-4">Have a concern about your digestive or liver health?</p>
        <Link
          href="/book-appointment"
          className="inline-block px-8 py-3.5 bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-semibold rounded-xl hover:from-sky-600 hover:to-emerald-600 transition-all shadow-md"
        >
          Book an Appointment
        </Link>
      </div>
    </article>
  )
}
