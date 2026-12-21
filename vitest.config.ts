import { defineConfig } from 'vitest/config';
import { cloudflareTest } from '@cloudflare/vitest-plugin';

/**
 * Tests run inside workerd via Miniflare, so Request/Response/FormData behave
 * exactly as they do in production.
 *
 * Note: @cloudflare/vitest-plugin (the maintained successor to the deprecated
 * @cloudflare/vitest-pool-workers) replaced the old `defineWorkersConfig` /
 * `poolOptions.workers` form with this Vite plugin.
 */
export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: './wrangler.jsonc' },
    }),
  ],
  test: {
    include: ['test/**/*.test.ts'],
  },
});
