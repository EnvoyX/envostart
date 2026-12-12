import { bindings, defineConfig } from 'cf/config';

/**
 * Secret-like files were detected but not read or migrated: .env. Only `secrets.required` entries
 * are migrated.
 *
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 *
 * - `bindings.secret()` -> `secrets.required`: values are set via `.dev.vars` locally
 *   and `cf secrets` / the dashboard for deployed environments.
 * - `bindings.text()` -> plain `vars`: non-sensitive values inlined at build time.
 */

// const requiredSecrets = [
//   "DATABASE_URL",
//   "DIRECT_URL",
//   "BETTER_AUTH_SECRET",
//   "BETTER_AUTH_URL",
//   "GOOGLE_CLIENT_ID",
//   "GOOGLE_CLIENT_SECRET",
//   "GITHUB_CLIENT_ID",
//   "GITHUB_CLIENT_SECRET",
//   "DISCORD_CLIENT_ID",
//   "DISCORD_CLIENT_SECRET",
//   "FIRECRAWL_API_KEY",
//   "OPENROUTER_API_KEY",
//   "GEMINI_API_KEY",
//   "GROQ_API_KEY",
//   "OLLAMA_API_KEY",
//   "UPLOADTHING_TOKEN",
//   "UPLOADTHING_SECRET",
//   "UPLOADTHING_APP_ID",
//   "SANITY_API_READ_TOKEN",
//   "SANITY_SESSION_SECRET",
// ] as const;

// const env = Object.fromEntries(requiredSecrets.map((name) => [name, bindings.secret()])) as Record<
//   (typeof requiredSecrets)[number],
//   ReturnType<typeof bindings.secret>
// >;

export default defineConfig({
  worker: {
    name: 'envostart',
    compatibilityDate: '2026-12-10',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: '@tanstack/react-start/server-entry',
    env: {
      ASSETS: bindings.assets(),
      DEPLOY_TARGET: bindings.text('cloudflare'),
      BETTER_AUTH_URL: bindings.text('https://envostart.envoydev.workers.dev'),
      VITE_BASE_URL: bindings.text('https://envostart.envoydev.workers.dev'),
      //   NODE_ENV: bindings.text("production"),
      //   VITE_BASE_URL: bindings.text(process.env.VITE_BASE_URL ?? ""),
      //   VITE_STORYBLOK_DELIVERY_API_TOKEN: bindings.text(
      //     process.env.VITE_STORYBLOK_DELIVERY_API_TOKEN ?? "",
      //   ),
      //   STORYBLOK_PREVIEW_SECRET: bindings.secret(),
    },
    observability: {
      enabled: true,
      logs: {
        enabled: true,
        invocationLogs: true,
        persist: true,
      },
      issues: {
        enabled: true,
      },
      traces: {
        enabled: true,
        persist: true,
      },
    },
  },
});
