import { createEnv } from '@t3-oss/env-core';
import { z } from 'zod';

export const env = createEnv({
  server: {
    NODE_ENV: z.enum(['development', 'production']).default('development'),
    DATABASE_URL: z.url(),
    DIRECT_URL: z.url(),
    BETTER_AUTH_SECRET: z.string().min(1),
    BETTER_AUTH_URL: z.url(),
    GOOGLE_CLIENT_ID: z.string().min(1),
    GOOGLE_CLIENT_SECRET: z.string().min(1),
    GITHUB_CLIENT_ID: z.string().min(1),
    GITHUB_CLIENT_SECRET: z.string().min(1),
    DISCORD_CLIENT_ID: z.string().min(1),
    DISCORD_CLIENT_SECRET: z.string().min(1),
    FIRECRAWL_API_KEY: z.string().min(1),
    OPENROUTER_API_KEY: z.string().min(1),
    GEMINI_API_KEY: z.string().min(1),
    GROQ_API_KEY: z.string().min(1),
    OLLAMA_API_KEY: z.string().min(1),
    UPLOADTHING_TOKEN: z.string().min(1),
    UPLOADTHING_SECRET: z.string().min(1),
    UPLOADTHING_APP_ID: z.string().min(1),
    SANITY_API_READ_TOKEN: z.string().min(1),
    SANITY_SESSION_SECRET: z.string().min(1),
    DEPLOY_TARGET: z.string().min(1),
  },

  /**
   * The prefix that client-side variables must have. This is enforced both at a type-level and at
   * runtime.
   */
  clientPrefix: 'VITE_',

  client: {
    VITE_BASE_URL: z.string().min(1),
    VITE_STORYBLOK_DELIVERY_API_TOKEN: z.string().min(1),
    // VITE_SANITY_PROJECT_ID: z.string().min(1),
    // VITE_SANITY_DATASET: z.string().min(1),
    // VITE_SANITY_STUDIO_URL: z.url(),
  },

  /**
   * What object holds the environment variables at runtime. This is usually `process.env` or
   * `import.meta.env`.
   */
  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    DATABASE_URL: process.env.DATABASE_URL,
    DIRECT_URL: process.env.DIRECT_URL,
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    GITHUB_CLIENT_ID: process.env.GITHUB_CLIENT_ID,
    GITHUB_CLIENT_SECRET: process.env.GITHUB_CLIENT_SECRET,
    DISCORD_CLIENT_ID: process.env.DISCORD_CLIENT_ID,
    DISCORD_CLIENT_SECRET: process.env.DISCORD_CLIENT_SECRET,
    FIRECRAWL_API_KEY: process.env.FIRECRAWL_API_KEY,
    OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY,
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    GROQ_API_KEY: process.env.GROQ_API_KEY,
    OLLAMA_API_KEY: process.env.OLLAMA_API_KEY,
    UPLOADTHING_TOKEN: process.env.UPLOADTHING_TOKEN,
    UPLOADTHING_SECRET: process.env.UPLOADTHING_SECRET,
    UPLOADTHING_APP_ID: process.env.UPLOADTHING_APP_ID,
    SANITY_API_READ_TOKEN: process.env.SANITY_API_READ_TOKEN,
    SANITY_SESSION_SECRET: process.env.SANITY_SESSION_SECRET,
    VITE_BASE_URL: import.meta.env.VITE_BASE_URL,
    VITE_STORYBLOK_DELIVERY_API_TOKEN: import.meta.env.VITE_STORYBLOK_DELIVERY_API_TOKEN,
    DEPLOY_TARGET: process.env.DEPLOY_TARGET,
    // VITE_SANITY_PROJECT_ID: process.env.VITE_SANITY_PROJECT_ID,
    // VITE_SANITY_DATASET: process.env.VITE_SANITY_DATASET,
    // VITE_SANITY_STUDIO_URL: process.env.VITE_SANITY_STUDIO_URL,
  },

  /**
   * By default, this library will feed the environment variables directly to the Zod validator.
   *
   * This means that if you have an empty string for a value that is supposed to be a number (e.g.
   * `PORT=` in a ".env" file), Zod will incorrectly flag it as a type mismatch violation.
   * Additionally, if you have an empty string for a value that is supposed to be a string with a
   * default value (e.g. `DOMAIN=` in an ".env" file), the default value will never be applied.
   *
   * In order to solve these issues, we recommend that all new projects explicitly specify this
   * option as true.
   */
  emptyStringAsUndefined: true,
  onValidationError: (issues) => {
    console.error('❌ Invalid environment variables:', JSON.stringify(issues, null, 2));
    throw new Error(`Invalid environment variables: ${JSON.stringify(issues, null, 2)}`);
  },
  onInvalidAccess: (key) => {
    console.error(`❌ Access to invalid environment variable: ${key}`);
    throw new Error(`Access to invalid environment variable: ${key}`);
  },
});
