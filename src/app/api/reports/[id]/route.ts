import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { unlink } from 'fs/promises'
import { join } from 'path'

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params

  const patient = await prisma.patient.findUnique({ where: { userId: session.userId } })
  if (!patient) return NextResponse.json({ error: 'Patient not found' }, { status: 404 })

  const report = await prisma.report.findFirst({
    where: { id, patientId: patient.id },
  })

  if (!report) return NextResponse.json({ error: 'Report not found' }, { status: 404 })

  try {
    await unlink(join(process.cwd(), 'public', report.filePath))
  } catch {
    // File may not exist, continue
  }

  await prisma.report.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
