'use server'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { revalidatePath } from 'next/cache'

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

async function uniqueSlug(base: string, ignoreId?: string) {
  let slug = base || 'post'
  let n = 1
  // Ensure slug uniqueness, ignoring the post currently being edited
  while (true) {
    const existing = await prisma.post.findUnique({ where: { slug } })
    if (!existing || existing.id === ignoreId) return slug
    slug = `${base}-${++n}`
  }
}

function revalidatePostPaths(category: string, slug?: string) {
  const base = category === 'press-release' ? '/press' : '/health-tips'
  revalidatePath(base)
  if (slug) revalidatePath(`${base}/${slug}`)
  revalidatePath('/')
  revalidatePath('/admin/posts')
}

export async function createPost(formData: FormData) {
  const session = await getSession()
  if (session?.role !== 'admin') {
    return { error: 'Unauthorized' }
  }

  const title = (formData.get('title') as string)?.trim()
  const content = (formData.get('content') as string)?.trim()
  const excerpt = (formData.get('excerpt') as string)?.trim() || null
  const coverImage = (formData.get('coverImage') as string)?.trim() || null
  const category = (formData.get('category') as string) || 'health-tip'
  const published = formData.get('published') === 'on'

  if (!title || !content) {
    return { error: 'Title and content are required' }
  }

  const slug = await uniqueSlug(slugify(title))

  await prisma.post.create({
    data: { title, slug, content, excerpt, coverImage, category, published },
  })

  revalidatePostPaths(category, slug)
  return { success: true }
}

export async function updatePost(id: string, formData: FormData) {
  const session = await getSession()
  if (session?.role !== 'admin') {
    return { error: 'Unauthorized' }
  }

  const title = (formData.get('title') as string)?.trim()
  const content = (formData.get('content') as string)?.trim()
  const excerpt = (formData.get('excerpt') as string)?.trim() || null
  const coverImage = (formData.get('coverImage') as string)?.trim() || null
  const category = (formData.get('category') as string) || 'health-tip'
  const published = formData.get('published') === 'on'

  if (!title || !content) {
    return { error: 'Title and content are required' }
  }

  const slug = await uniqueSlug(slugify(title), id)

  await prisma.post.update({
    where: { id },
    data: { title, slug, content, excerpt, coverImage, category, published },
  })

  revalidatePostPaths(category, slug)
  return { success: true }
}

export async function deletePost(id: string) {
  const session = await getSession()
  if (session?.role !== 'admin') {
    return { error: 'Unauthorized' }
  }

  const post = await prisma.post.delete({ where: { id } })
  revalidatePostPaths(post.category, post.slug)
  return { success: true }
}
