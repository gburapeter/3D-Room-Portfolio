import { defineConfig } from '@playwright/test';
import { env } from 'node:process';

const previewURL = env.PLAYWRIGHT_BASE_URL;
const baseURL = previewURL || 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  use: { baseURL, channel: 'chromium', reducedMotion: 'reduce', trace: 'retain-on-failure' },
  webServer: previewURL ? undefined : {
    command: 'bun run build && bun run preview --host 127.0.0.1 --port 4173 --strictPort',
    url: baseURL,
  },
});
