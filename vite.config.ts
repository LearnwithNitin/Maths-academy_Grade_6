import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

/**
 * Full https address of the live site, used for link-preview tags (og:url, og:image).
 * GitHub Pages: set automatically by the deploy workflow. Cloud Run: APP_URL. Otherwise set SITE_URL.
 */
function resolveSiteUrl(basePath: string): string {
  const appUrl = process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL' ? process.env.APP_URL : '';
  const raw =
    process.env.SITE_URL ||
    appUrl ||
    `https://learnwithnitin.github.io${basePath === '/' ? '/' : basePath}`;
  return raw.endsWith('/') ? raw : `${raw}/`;
}

export default defineConfig(() => {
  const basePath = process.env.VITE_BASE_PATH || '/';
  const siteUrl = resolveSiteUrl(basePath);
  return {
    base: basePath,
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'lwn-site-url',
        transformIndexHtml(html: string): string {
          return html.replaceAll('%SITE_URL%', siteUrl);
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
