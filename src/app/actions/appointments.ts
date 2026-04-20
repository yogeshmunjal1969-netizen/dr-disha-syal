'use server'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { revalidatePath } from 'next/cache'

export async function bookAppointment(formData: FormData) {
  const patientName = formData.get('patientName') as string
  const patientEmail = formData.get('patientEmail') as string
  const patientPhone = formData.get('patientPhone') as string
  const date = formData.get('date') as string
  const time = formData.get('time') as string
  const type = formData.get('type') as string
  const reason = formData.get('reason') as string

  if (!patientName || !patientEmail || !patientPhone || !date || !time) {
    return { error: 'All required fields must be filled' }
  }

  const session = await getSession()

  await prisma.appointment.create({
    data: {
      userId: session?.userId || null,
      patientName,
      patientEmail,
      patientPhone,
      date,
      time,
      type: type || 'consultation',
      reason,
      status: 'pending',
    },
  })

  return { success: true }
}

export async function updateAppointmentStatus(id: string, status: string) {
  const session = await getSession()
  if (session?.role !== 'admin') {
    return { error: 'Unauthorized' }
  }

  await prisma.appointment.update({
    where: { id },
    data: { status },
  })

  revalidatePath('/admin/appointments')
  return { success: true }
}
