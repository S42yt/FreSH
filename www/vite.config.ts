import { execSync } from 'node:child_process';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

function latestRelease(): string {
  if (process.env.FRESH_VERSION) {
    return process.env.FRESH_VERSION.replace(/^v/, '');
  }
  try {
    return execSync("git describe --tags --abbrev=0 --match 'v*' --exclude '*-*'", { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim()
      .replace(/^v/, '');
  } catch {
    return '';
  }
}

export default defineConfig({
  define: { __FRESH_VERSION__: JSON.stringify(latestRelease()) },
  plugins: [
    sveltekit({
      adapter: adapter({ fallback: '404.html' }),
      prerender: { handleHttpError: 'fail', handleMissingId: 'warn' }
    })
  ],
  server: { fs: { allow: ['..'] } }
});
