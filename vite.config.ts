import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

const ROUTES = ['program', 'songbook', 'deck'];

/** Redirect `/songbook` -> `/songbook/` in dev/preview, like GitHub Pages does. */
function trailingSlash(): Plugin {
  const redirect = (req: { url?: string }, res: any, next: () => void) => {
    const [path, query = ''] = (req.url ?? '').split('?');
    if (ROUTES.includes(path.replace(/^\//, ''))) {
      res.statusCode = 301;
      res.setHeader('Location', `${path}/${query ? `?${query}` : ''}`);
      res.end();
      return;
    }
    next();
  };
  return {
    name: 'trailing-slash',
    configureServer: (server) => void server.middlewares.use(redirect),
    configurePreviewServer: (server) => void server.middlewares.use(redirect),
  };
}

export default defineConfig({
  base: './',
  plugins: [trailingSlash()],
  resolve: {
    alias: {
      '/content': resolve(__dirname, 'content'),
    },
  },
  server: {
    fs: {
      allow: [resolve(__dirname)],
    },
  },
  build: {
    rollupOptions: {
      output: {
        // Sheet music keeps its filename (stable, shareable links like
        // assets/such-times.pdf); everything else gets a content hash.
        assetFileNames: (asset) => {
          const name = asset.names?.[0] ?? '';
          return /\.(pdf|musicxml)$/i.test(name)
            ? 'assets/[name][extname]'
            : 'assets/[name]-[hash][extname]';
        },
      },
      input: {
        index: resolve(__dirname, 'index.html'),
        ...Object.fromEntries(
          ROUTES.map((r) => [r, resolve(__dirname, `${r}/index.html`)]),
        ),
      },
    },
  },
});
