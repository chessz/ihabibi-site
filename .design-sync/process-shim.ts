// design-sync preview shim — must be the FIRST import of entry.tsx.
// The browser has no `process`; pricing-plans.ts and Next.js client modules
// read process.env at module scope. next/image reads __NEXT_IMAGE_OPTS as an
// object; unoptimized matches next.config.js so src URLs pass through as-is.
import { imageConfigDefault } from 'next/dist/shared/lib/image-config';

const g = globalThis as Record<string, any>;
if (!g.process) g.process = {};
if (!g.process.env) g.process.env = {};
if (!g.process.env.__NEXT_IMAGE_OPTS) {
  g.process.env.__NEXT_IMAGE_OPTS = { ...imageConfigDefault, unoptimized: true };
}

export {};
