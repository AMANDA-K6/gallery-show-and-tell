import { cpSync } from 'node:fs';

// Lovable serves assets directly from dist. Vercel's preset already places
// assets in .vercel/output/static, so don't move or overwrite its output.
if (process.env['VERCEL'] !== '1') {
  cpSync('dist/public', 'dist', { recursive: true });
}