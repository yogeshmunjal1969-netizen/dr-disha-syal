import { getSession } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PostArticle from '@/components/content/PostArticle'

export default async function PressDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const session = await getSession()
  const post = await prisma.post.findUnique({ where: { slug } })

  if (!post || post.category !== 'press-release' || !post.published) {
    notFound()
  }

  return (
    <>
      <Navbar session={session ? { name: session.name, role: session.role } : null} />
      <main className="pt-16 bg-white">
        <PostArticle post={post} />
      </main>
      <Footer />
    </>
  )
}
