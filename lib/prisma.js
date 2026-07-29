import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'

const globalForPrisma = globalThis

function createPrismaClient() {
  const url = process.env.DATABASE_URL || process.env.DIRECT_URL
  const pool = new pg.Pool({ connectionString: url, max: 1, idleTimeoutMillis: 30000 })
  const adapter = new PrismaPg(pool)
  return new PrismaClient({ adapter })
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
