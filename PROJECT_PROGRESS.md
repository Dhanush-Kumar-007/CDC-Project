
Loading React pages on demand reduced the Vite entry file from 100.08 to 58.99 kB gzipped (41%). Route chunks load separately. Four Vitest tests covered stale successes, stale errors, retry and filter changes. A slow request can no longer overwrite a newer result.
Reproduce: cd frontend and run npm ci then npm test and npm run build
