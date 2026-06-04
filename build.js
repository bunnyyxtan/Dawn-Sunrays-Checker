import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'fs';

// Build analytics bundle
await build({
  entryPoints: ['src/analytics.js'],
  bundle: true,
  outfile: 'assets/js/analytics.bundle.js',
  format: 'iife',
  minify: true,
  platform: 'browser'
});

console.log('✅ Analytics bundle built successfully');
