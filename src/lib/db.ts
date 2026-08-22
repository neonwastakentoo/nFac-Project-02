import path from "node:path";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// Prisma's CLI resolves a relative sqlite `file:` URL relative to schema.prisma,
// but the generated Client resolves it relative to process.cwd() at runtime.
// On Vercel those two locations diverge once the file is bundled via
// outputFileTracingIncludes, so pin sqlite to an absolute path here instead.
// Non-sqlite URLs (e.g. postgres://...) are passed through untouched.
function resolveDatabaseUrl() {
  const url = process.env.DATABASE_URL ?? "file:./prisma/dev.db";
  if (!url.startsWith("file:")) return url;
  return `file:${path.join(process.cwd(), "prisma", "dev.db")}`;
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasources: { db: { url: resolveDatabaseUrl() } },
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
