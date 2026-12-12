import { fileURLToPath, URL } from 'url';

import { cloudflare } from '@cloudflare/vite-plugin';
import netlify from '@netlify/vite-plugin-tanstack-start';
// import contentCollections from "@content-collections/vite";
import tailwindcss from '@tailwindcss/vite';
import { devtools } from '@tanstack/devtools-vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import { redact } from '@tanstack/redact/vite';
import viteReact from '@vitejs/plugin-react';
import { nitro } from 'nitro/vite';
import { defineConfig } from 'vite';
// import mkcert from "vite-plugin-mkcert";

const isCloudflare = process.env.DEPLOY_TARGET === 'cloudflare';
const isNetlify = process.env.DEPLOY_TARGET === 'netlify';

const config = defineConfig({
  resolve: {
    alias: [
      ...(isCloudflare
        ? [
            {
              find: '@/generated/prisma/client',
              replacement: fileURLToPath(
                new URL('./src/generated/prisma-cloudflare/client.ts', import.meta.url),
              ),
            },
          ]
        : []),
      {
        find: '@',
        replacement: fileURLToPath(new URL('./src', import.meta.url)),
      },
    ],
    tsconfigPaths: true,
  },
  build: {
    rolldownOptions: {
      checks: {
        moduleLevelDirective: false,
      },
    },
  },
  plugins: [
    // contentCollections(),
    // Outputs build to dist/client
    // netlify(),
    // Disabled nitro if using netlify to deploy
    // Outputs build to .output (using it on Vercel runs fine)
    devtools(),
    tanstackStart(),
    isCloudflare
      ? cloudflare({ viteEnvironment: { name: 'ssr' } })
      : isNetlify
        ? netlify()
        : nitro({
            /**
             * FIXME: invalid ssr_exports from build, remove this once the Rolldown fix is out
             *
             * @see https://github.com/TanStack/router/issues/8031
             * @see https://github.com/nitrojs/nitro/issues/4533
             */
            inlineDynamicImports: true,
          }),
    tailwindcss(),
    viteReact(),
    // mkcert(),
    redact(),
  ],
  ...(isNetlify
    ? {
        ssr: {
          noExternal: true,
          external: ['pg', 'pg-native', 'esbuild'],
        },
      }
    : {}),
});

export default config;
