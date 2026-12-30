import { defineConfig } from 'vite';
import { windowsRedirect } from './src/windowsRedirect.js';
import deployment from './vercel.json';

// Preview the same prerendered pages that Vercel serves for extensionless links.
// Otherwise Vite falls back to the Mac homepage and hydrates the wrong markup.
const pages = new Map(deployment.rewrites
  .filter(({ destination }) => destination.endsWith('/index.html'))
  .map(({ source, destination }) => [source, destination]));

function routeWindows(req, res, next) {
  const url = new URL(req.url, 'http://localhost');
  const headers = windowsRedirect(url, req.method, req.headers['user-agent'], req.headers.accept);
  if (!headers) return next();
  res.writeHead(307, headers);
  res.end();
}

export default defineConfig({
  plugins: [{
    name: 'preview-page-rewrites',
    configureServer(server) {
      server.middlewares.use(routeWindows);
    },
    configurePreviewServer(server) {
      server.middlewares.use(routeWindows);
      server.middlewares.use((req, res, next) => {
        const pathname = req.url.split('?')[0];
        const page = pages.get(pathname);
        if (page) req.url = page + req.url.slice(pathname.length);
        next();
      });
    },
  }],
});
