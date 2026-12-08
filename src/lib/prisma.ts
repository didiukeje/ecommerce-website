import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

const SKIP_DIRECTORIES = new Set(["node_modules", ".git", "cache"]);

function findDatabaseFile(dir: string, depth: number): string | null {
  if (depth < 0) return null;
  let entries: fs.Dirent[];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return null;
  }
  for (const entry of entries) {
    if (entry.isFile() && entry.name === "prod.db") return path.join(dir, entry.name);
  }
  for (const entry of entries) {
    if (!entry.isDirectory() || SKIP_DIRECTORIES.has(entry.name)) continue;
    const found = findDatabaseFile(path.join(dir, entry.name), depth - 1);
    if (found) return found;
  }
  return null;
}

function bundledDatabase() {
  const roots = [process.cwd(), process.env.LAMBDA_TASK_ROOT, "/var/task"].filter(
    (root): root is string => Boolean(root),
  );
  for (const root of roots) {
    const direct = path.join(root, "prisma", "prod.db");
    if (fs.existsSync(direct)) return direct;
    const nested = findDatabaseFile(root, 5);
    if (nested) return nested;
  }
  return null;
}

// Netlify functions cannot use the SQLite path from the build machine, and the
// deployment package is read-only, so open a writable copy in /tmp.
function configureDatabaseUrl() {
  const configured = process.env.DATABASE_URL ?? "";
  const onLambda = Boolean(process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.LAMBDA_TASK_ROOT);
  if (!onLambda || (configured && !configured.startsWith("file:"))) return;

  const bundled = bundledDatabase();
  if (!bundled) {
    throw new Error("The store database was not included in the Netlify function.");
  }
  const tmp = "/tmp/pebbles.db";
  if (!fs.existsSync(tmp)) fs.copyFileSync(bundled, tmp);
  process.env.DATABASE_URL = `file:${tmp}`;
}

configureDatabaseUrl();

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
