import { PrismaClient } from '@prisma/client'
import { withOptimize } from "@prisma/extension-optimize";

// Global type declaration for development hot-reload persistence
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Reuse existing instance or create new one
const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],  // Log all database queries for debugging
  }).$extends(
    withOptimize({ apiKey: process.env.OPTIMIZE_API_KEY as string })
  )

// In dev mode: persist client across hot reloads to prevent connection issues
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma as PrismaClient
}


export default prisma
