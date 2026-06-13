import { prisma } from '@/lib/prisma'
import PostManager from './PostManager'

export default async function AdminPostsPage() {
  const posts = await prisma.post.findMany({ orderBy: { createdAt: 'desc' } })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Posts</h1>
        <p className="text-gray-500 mt-1">Manage Health Tips and Press &amp; News articles</p>
      </div>
      <PostManager posts={posts} />
    </div>
  )
}
