import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const dbFile = path.join(process.cwd(), "prisma", "prod.db");
const devFile = path.join(process.cwd(), "prisma", "dev.db");
const onNetlify = process.env.NETLIFY === "true";

function removeSqliteSidecars(file: string) {
  for (const suffix of ["-journal", "-wal", "-shm"]) {
    fs.rmSync(`${file}${suffix}`, { force: true });
  }
}

function seedProductionDatabase() {
  fs.rmSync(dbFile, { force: true });
  removeSqliteSidecars(dbFile);
  const env = { ...process.env, DATABASE_URL: "file:./prod.db" };
  const shell = process.platform === "win32" ? "cmd.exe" : "/bin/sh";
  execSync("npx prisma db push --skip-generate --accept-data-loss", {
    stdio: "inherit",
    env,
    shell,
  });
  execSync("npx tsx prisma/seed.ts", {
    stdio: "inherit",
    env,
    shell,
  });
}

if (onNetlify) {
  const configured = process.env.DATABASE_URL ?? "";
  if (configured && !configured.startsWith("file:")) {
    console.log("DATABASE_URL is not a SQLite file. Leaving the external database unchanged.");
  } else {
    console.log("Creating prisma/prod.db for the Netlify deployment.");
    seedProductionDatabase();
  }
} else if (!fs.existsSync(dbFile) && fs.existsSync(devFile)) {
  fs.copyFileSync(devFile, dbFile);
  console.log("Copied prisma/dev.db to prisma/prod.db for the production bundle.");
} else if (!fs.existsSync(dbFile)) {
  console.log("No local database found. Creating prisma/prod.db.");
  seedProductionDatabase();
}

if (!process.env.DATABASE_URL || process.env.DATABASE_URL.startsWith("file:")) {
  if (!fs.existsSync(dbFile)) {
    throw new Error("prisma/prod.db is missing, so the deployed site has nothing to query.");
  }
  console.log(`Bundled database ready (${fs.statSync(dbFile).size} bytes).`);
}
