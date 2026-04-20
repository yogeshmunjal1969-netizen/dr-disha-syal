import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function GET() {
  const existing = await prisma.user.findUnique({ where: { email: 'admin@drdishasyal.com' } })
  if (existing) {
    return NextResponse.json({ message: 'Admin already exists' })
  }

  const hashedPassword = await bcrypt.hash('Admin@2024', 10)
  await prisma.user.create({
    data: {
      name: 'Dr. Disha Syal',
      email: 'admin@drdishasyal.com',
      password: hashedPassword,
      role: 'admin',
    },
  })

  return NextResponse.json({ message: 'Admin created successfully', email: 'admin@drdishasyal.com', password: 'Admin@2024' })
}
