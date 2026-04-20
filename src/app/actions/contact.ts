'use server'

import { prisma } from '@/lib/prisma'

export async function submitContact(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const phone = formData.get('phone') as string
  const subject = formData.get('subject') as string
  const message = formData.get('message') as string

  if (!name || !email || !subject || !message) {
    return { error: 'All required fields must be filled' }
  }

  await prisma.contactMessage.create({
    data: { name, email, phone, subject, message },
  })

  return { success: true }
}
