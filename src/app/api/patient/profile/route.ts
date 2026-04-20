import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'

export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    include: { patient: true },
  })

  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

  return NextResponse.json({
    profile: {
      name: user.name,
      email: user.email,
      phone: user.phone,
      dateOfBirth: user.patient?.dateOfBirth,
      gender: user.patient?.gender,
      bloodGroup: user.patient?.bloodGroup,
      address: user.patient?.address,
      emergencyContact: user.patient?.emergencyContact,
      medicalHistory: user.patient?.medicalHistory,
      allergies: user.patient?.allergies,
    },
  })
}

export async function PUT(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const data = await req.json()

  await prisma.user.update({
    where: { id: session.userId },
    data: {
      name: data.name,
      phone: data.phone,
    },
  })

  await prisma.patient.update({
    where: { userId: session.userId },
    data: {
      dateOfBirth: data.dateOfBirth || null,
      gender: data.gender || null,
      bloodGroup: data.bloodGroup || null,
      address: data.address || null,
      emergencyContact: data.emergencyContact || null,
      medicalHistory: data.medicalHistory || null,
      allergies: data.allergies || null,
    },
  })

  return NextResponse.json({ success: true })
}
