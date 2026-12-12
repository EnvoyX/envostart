import { PrismaPg } from '@prisma/adapter-pg';

import { PrismaClient } from '@/generated/prisma/client';

declare global {
  var __prisma: PrismaClient | undefined;
}

const isCloudflare =
  process.env.DEPLOY_TARGET === 'cloudflare' ||
  (typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers');

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not set');
  }
  const adapter = new PrismaPg({
    connectionString,
    // workers cannot share sockets across requests
    max: isCloudflare ? 1 : 5,
  });

  return new PrismaClient({ adapter });
}

/**
 * Use `getDb()` inside server functions / API handlers when executing multiple queries or
 * `$transaction` in a single request.
 */
export function getDb(): PrismaClient {
  if (isCloudflare) {
    return createPrismaClient();
  }

  if (!globalThis.__prisma) {
    globalThis.__prisma = createPrismaClient();
  }

  return globalThis.__prisma;
}

/**
 * Drop-in `db` export for existing `db.<model>.*` calls:
 *
 * - On Cloudflare Workers: creates a fresh request-scoped client on access.
 * - On Vercel / local Node.js: reuses the global singleton.
 */
export const db: PrismaClient = isCloudflare
  ? new Proxy({} as PrismaClient, {
      get(_target, prop, receiver) {
        const client = getDb();
        const value = Reflect.get(client, prop, receiver);
        return typeof value === 'function' ? value.bind(client) : value;
      },
    })
  : getDb();
