import { defineConfig } from 'prisma/config';

// import { env as envConfig } from './src/env';
const DIRECT_URL = process.env.DIRECT_URL ?? '';

export default defineConfig({
  schema: './prisma/schema.prisma',
  migrations: {
    path: './prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    url: DIRECT_URL,
    // url: envConfig.DIRECT_URL,
  },
});
