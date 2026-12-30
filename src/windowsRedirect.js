import { prefersMarkdown } from './agentNegotiation.js';

// Only desktop Windows browsers visiting the homepage get a temporary redirect.
// /mac stays an explicit way to open the original homepage from any device.
export function windowsRedirect(url, method, userAgent = '', accept = '') {
  if (url.pathname !== '/' || !['GET', 'HEAD'].includes(method)) return null;
  if (!/Windows NT/i.test(userAgent) || /Android|Mobile|Windows Phone/i.test(userAgent)) return null;
  if (prefersMarkdown(accept)) return null;
  return {
    Location: '/windows' + url.search,
    Vary: 'Accept, User-Agent',
    'Cache-Control': 'private, no-store',
  };
}
