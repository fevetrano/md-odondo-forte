import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build`            → site de produção em /dist
// `npm run build:preview`    → um único HTML de prévia, sem tags de rastreamento
export default defineConfig(({ mode }) => {
  const preview = mode === 'preview' || mode === 'artifact';
  return {
    plugins: [
      react(),
      preview && viteSingleFile(),
      preview && {
        name: 'strip-tracking',
        transformIndexHtml: html =>
          html
            .replace(/<!-- TRACKING:START -->[\s\S]*?<!-- TRACKING:END -->/, '')
            .replace('<head>', '<head>\n    <meta name="robots" content="noindex, nofollow" />')
      }
    ].filter(Boolean),
    build: {
      outDir: mode === 'artifact' ? 'dist-artifact' : preview ? 'dist-preview' : 'dist',
      assetsInlineLimit: preview ? 100_000_000 : 4096,
      rollupOptions: preview
        ? undefined
        : { output: { manualChunks: { react: ['react', 'react-dom'], anim: ['motion', 'gsap'] } } }
    }
  };
});
