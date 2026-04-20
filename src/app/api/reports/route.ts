import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'

export async function GET() {
  const session = await getSession()
  if (!session || session.role !== 'patient') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const patient = await prisma.patient.findUnique({
    where: { userId: session.userId },
    include: {
      reports: { orderBy: { uploadedAt: 'desc' } },
    },
  })

  return NextResponse.json({ reports: patient?.reports || [] })
}
