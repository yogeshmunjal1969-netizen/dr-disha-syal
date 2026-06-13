import { PrismaClient } from '@prisma/client'
import { PrismaLibSql } from '@prisma/adapter-libsql'
import path from 'path'

function createPrismaClient() {
  // In Docker, DATABASE_URL is set to an absolute path (file:/data/app.db)
  // In dev, fall back to the local dev.db file
  const dbUrl = process.env.DATABASE_URL?.startsWith('file:/')
    ? process.env.DATABASE_URL
    : `file:${path.join(process.cwd(), 'dev.db')}`
  const adapter = new PrismaLibSql({ url: dbUrl })
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return new PrismaClient({ adapter } as any)
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
