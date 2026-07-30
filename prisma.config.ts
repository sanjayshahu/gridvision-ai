import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "api/prisma/schema.prisma",
  migrations: {
    seed: 'tsx api/prisma/seed.ts',  // Changed from ts-node to tsx
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});