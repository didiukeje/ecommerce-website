import type { NextConfig } from "next";

const databaseFiles = ["./prisma/prod.db", "./node_modules/.prisma/client/**/*"];

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/client", "prisma"],
  outputFileTracingIncludes: {
    "/**": databaseFiles,
    "/**/*": databaseFiles,
  },
};

export default nextConfig;
