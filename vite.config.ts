import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Preload the two above-the-fold font files (hero display + body) to avoid late swaps / layout shift.
function preloadCriticalFonts(): Plugin {
  const wanted = [/barlow-condensed-latin-700-normal-.*\.woff2$/, /inter-latin-400-normal-.*\.woff2$/];
  return {
    name: 'preload-critical-fonts',
    apply: 'build',
    transformIndexHtml(_html, ctx) {
      if (!ctx.bundle) return [];
      return Object.keys(ctx.bundle)
        .filter((f) => wanted.some((re) => re.test(f)))
        .map((f) => ({ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `./${f}`, crossorigin: '' }, injectTo: 'head' as const }));
    },
  };
}

// base './' so the production build works from any host path
export default defineConfig({
  base: './',
  plugins: [react(), preloadCriticalFonts()],
  build: {
    rollupOptions: {
      output: { manualChunks: { motion: ['gsap', 'framer-motion'] } },
    },
  },
});
