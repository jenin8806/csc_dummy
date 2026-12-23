import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import { pageTitles, documentTitle } from './src/pages.js';

// Emit page entries so direct links also work on basic directory-index hosts.
const routeEntries = {
  name: 'club-route-entries',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const html = bundle['index.html'].source;
    for (const path of Object.keys(pageTitles)) {
      if (path === '/') continue;
      this.emitFile({
        type: 'asset',
        fileName: path.slice(1) + '/index.html',
        source: html.replace(/<title>.*?<\/title>/, '<title>' + documentTitle(path) + '</title>')
      });
    }
  }
};

export default defineConfig({
  plugins: [react(), routeEntries],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
});
