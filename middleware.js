import { windowsRedirect } from './src/windowsRedirect.js';
import { next } from '@vercel/functions';
import pages from './.generated/markdown-pages.js';
import { prefersMarkdown } from './src/agentNegotiation.js';

export const config = { matcher: ['/((?!assets/|markdown/|feature-loops/|.*\\.).*)'] };

export default function middleware(request) {
  const url = new URL(request.url);
  const redirect = windowsRedirect(url, request.method, request.headers.get('user-agent'), request.headers.get('accept') || '');
  if (redirect) return new Response(null, { status: 307, headers: redirect });
  const route = url.pathname.replace(/\/+$/, '') || '/';
  if (!['GET', 'HEAD'].includes(request.method) || !Object.hasOwn(pages, route)) return next();
  const headers = {
    Vary: 'Accept',
    'Content-Signal': 'search=yes, ai-input=yes, ai-train=no',
    // Cloudflare's ordinary cache does not key on arbitrary Vary values.
    'Cache-Control': 'private, no-store',
    Link: `<https://muesli.works${route === '/' ? '/markdown/index.md' : `/markdown${route}.md`}>; rel="alternate"; type="text/markdown", <https://muesli.works/llms.txt>; rel="describedby"; type="text/plain", <https://muesli.works/facts.json>; rel="describedby"; type="application/json", <https://muesli.works/sitemap.xml>; rel="sitemap"; type="application/xml"`,
  };
  if (!prefersMarkdown(request.headers.get('accept') || '')) return next({ headers });
  return new Response(request.method === 'HEAD' ? null : pages[route], {
    headers: { ...headers, 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
