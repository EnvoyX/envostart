import { fileURLToPath, URL } from 'url';

// import contentCollections from "@content-collections/vite";
import tailwindcss from '@tailwindcss/vite';
import { devtools } from '@tanstack/devtools-vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import { redact } from '@tanstack/redact/vite';
import viteReact from '@vitejs/plugin-react';
import { nitro } from 'nitro/vite';
import { defineConfig } from 'vite';
// import mkcert from "vite-plugin-mkcert";
// import netlify from '@netlify/vite-plugin-tanstack-start'

const config = defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
    tsconfigPaths: true,
  },
  build: {
    rolldownOptions: {
      onwarn(warning, warn) {
        if (
          warning.code === 'MODULE_LEVEL_DIRECTIVE' &&
          (warning.id?.includes('node_modules') || warning.message.includes('node_modules'))
        ) {
          return;
        }
        warn(warning);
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
    nitro({
      /**
       * FIXME: invalid ssr_exports from build, remove this once the Rolldown fix is out
       *
       * @see https://github.com/TanStack/router/issues/8031
       * @see https://github.com/nitrojs/nitro/issues/4533
       */
      inlineDynamicImports: true,
    }),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
    // mkcert(),
    redact(),
  ],
});

export default config;
