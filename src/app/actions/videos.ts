'use server'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { revalidatePath } from 'next/cache'

// Accepts a full YouTube URL (watch, youtu.be, embed, shorts) or a bare 11-char ID
function extractYoutubeId(input: string): string | null {
  const trimmed = input.trim()
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed

  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ]
  for (const re of patterns) {
    const m = trimmed.match(re)
    if (m) return m[1]
  }
  return null
}

export async function createVideo(formData: FormData) {
  const session = await getSession()
  if (session?.role !== 'admin') {
    return { error: 'Unauthorized' }
  }

  const title = (formData.get('title') as string)?.trim()
  const urlOrId = (formData.get('youtubeUrl') as string)?.trim()
  const description = (formData.get('description') as string)?.trim() || null

  if (!title || !urlOrId) {
    return { error: 'Title and YouTube URL are required' }
  }

  const youtubeId = extractYoutubeId(urlOrId)
  if (!youtubeId) {
    return { error: 'Could not read a valid YouTube video ID from that URL' }
  }

  await prisma.video.create({ data: { title, youtubeId, description } })

  revalidatePath('/videos')
  revalidatePath('/')
  revalidatePath('/admin/videos')
  return { success: true }
}

export async function deleteVideo(id: string) {
  const session = await getSession()
  if (session?.role !== 'admin') {
    return { error: 'Unauthorized' }
  }

  await prisma.video.delete({ where: { id } })

  revalidatePath('/videos')
  revalidatePath('/')
  revalidatePath('/admin/videos')
  return { success: true }
}
