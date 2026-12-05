import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import middleware, { config } from '../middleware.js';
import { prefersMarkdown } from '../src/agentNegotiation.js';
import { renderMarkdown, markdownPath } from './agent-markdown.mjs';

const pages = JSON.parse(await readFile('.generated/markdown-pages.json', 'utf8'));
for (const [accept, expected] of [
  ['text/markdown', true], ['text/markdown, text/html', true],
  ['text/html, text/markdown', false], ['text/html', false], ['*/*', false],
  ['text/markdown;q=0', false], ['text/markdown;q=0.5,text/html;q=1', false],
  ['text/html;q=0.3,text/markdown;q=0.9', true], ['TEXT/MARKDOWN; charset=utf-8', true],
  ['text/markdown;q=0.1,text/*;q=1', false],
  ['text/markdown;q=0.1,*/*;q=1', false],
  ['text/html;q=0,text/markdown;q=0.5,*/*;q=1', true],
]) assert.equal(prefersMarkdown(accept), expected, accept);
for (const [route, markdown] of Object.entries(pages)) {
  assert.ok(markdown.length > 100, route);
  assert.ok(markdown.includes('url: "https://muesli.works'), route);
  assert.ok(!/<script|<svg|<style/.test(markdown), route);
  assert.ok(!markdown.includes('Loading releases from GitHub'), route);
  assert.equal(await readFile(`dist${markdownPath(route)}`, 'utf8'), markdown);
  const response = middleware(new Request(`https://muesli.works${route}`, {headers:{accept:'text/markdown'}}));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type'), 'text/markdown; charset=utf-8');
  assert.equal(response.headers.get('vary'), 'Accept');
  assert.equal(await response.text(), markdown);
}
for (const route of ['/', '/granola-alternative/', '/brand/', '/docs/cli/']) {
  assert.ok(new RegExp(`^${config.matcher[0]}$`).test(route), route);
  const html = middleware(new Request(`https://muesli.works${route}`, {headers:{accept:'text/html'}}));
  assert.equal(html.headers.get('x-middleware-next'), '1');
  assert.equal(html.headers.get('vary'), 'Accept');
  const head = middleware(new Request(`https://muesli.works${route}`, {method:'HEAD',headers:{accept:'text/markdown'}}));
  assert.equal(await head.text(), '');
}
for (const route of ['/missing-page', '/assets/app.js']) {
  assert.equal(middleware(new Request(`https://muesli.works${route}`, {headers:{accept:'text/markdown'}})).headers.get('x-middleware-next'), '1');
}
const sample = renderMarkdown('<main><nav>Navigation</nav><h1>Example</h1><p><a href="/docs/">Docs</a></p><pre><code>muesli-cli spec</code></pre><table><thead><tr><th>Feature</th></tr></thead><tbody><tr><td>Local</td></tr></tbody></table><footer>Footer</footer></main>', {title:'Example',description:'Example',canonical:'https://muesli.works/'});
assert.ok(sample.includes('[Docs](https://muesli.works/docs/)'));
assert.ok(sample.includes('```\nmuesli-cli spec\n```'));
assert.ok(sample.includes('| Feature |'));
assert.ok(!sample.includes('Navigation') && !sample.includes('Footer'));
console.log(`PASS: ${Object.keys(pages).length} Markdown pages, negotiation, HTML fallback, HEAD, tables, code, links and chrome removal.`);
