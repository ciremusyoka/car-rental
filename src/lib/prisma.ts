import { PrismaClient } from '@prisma/client'

// Global type declaration for development hot-reload persistence
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Reuse existing instance or create new one
const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],  // Log all database queries for debugging
  })

// In dev mode: persist client across hot reloads to prevent connection issues
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}


export default prisma
