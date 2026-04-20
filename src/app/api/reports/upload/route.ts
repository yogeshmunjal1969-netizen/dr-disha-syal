import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { writeFile } from 'fs/promises'
import { join } from 'path'
import { v4 as uuidv4 } from 'uuid'

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || session.role !== 'patient') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const patient = await prisma.patient.findUnique({
    where: { userId: session.userId },
  })
  if (!patient) {
    return NextResponse.json({ error: 'Patient profile not found' }, { status: 404 })
  }

  const formData = await req.formData()
  const file = formData.get('file') as File
  const category = formData.get('category') as string || 'general'
  const description = formData.get('description') as string

  if (!file) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 })
  }

  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    return NextResponse.json({ error: 'Only PDF, JPG, PNG files are allowed' }, { status: 400 })
  }

  const maxSize = 10 * 1024 * 1024 // 10MB
  if (file.size > maxSize) {
    return NextResponse.json({ error: 'File size must be less than 10MB' }, { status: 400 })
  }

  const ext = file.name.split('.').pop()
  const fileName = `${uuidv4()}.${ext}`
  const uploadDir = join(process.cwd(), 'public', 'uploads', patient.id)

  const { mkdir } = await import('fs/promises')
  await mkdir(uploadDir, { recursive: true })

  const filePath = join(uploadDir, fileName)
  const bytes = await file.arrayBuffer()
  await writeFile(filePath, Buffer.from(bytes))

  const report = await prisma.report.create({
    data: {
      patientId: patient.id,
      fileName,
      originalName: file.name,
      fileSize: file.size,
      fileType: file.type,
      filePath: `/uploads/${patient.id}/${fileName}`,
      category,
      description,
    },
  })

  return NextResponse.json({ success: true, report })
}
