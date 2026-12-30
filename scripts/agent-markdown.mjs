import { parseHTML } from 'linkedom';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

export function markdownPath(route) {
  return route === '/' ? '/markdown/index.md' : `/markdown${route.replace(/\/$/, '')}.md`;
}

export function renderMarkdown(html, meta) {
  const { document } = parseHTML(`<html><body>${html}</body></html>`);
  const structuredData = [...document.querySelectorAll('script[type="application/ld+json"]')]
    .map(node => JSON.parse(node.textContent));
  const main = document.querySelector('main');
  if (!main) throw new Error(`Missing main content: ${meta.canonical}`);
  // Browser-only feeds cannot load after an agent receives a static response.
  for (const feed of main.querySelectorAll('.changelog-loading')) {
    feed.innerHTML = '<p>Read the current release notes on <a href="https://github.com/Muesli-HQ/muesli/releases">GitHub Releases</a>.</p>';
  }
  if (main.dataset.platform === 'windows') {
    // Demo controls double as the visible descriptions for the Windows app.
    for (const demo of main.querySelectorAll('.demo-options button')) {
      const copy = document.createElement('p');
      const label = demo.querySelector('strong');
      label.after(' · ');
      copy.textContent = demo.textContent;
      demo.replaceWith(copy);
    }
    // Keep the alternate platform discoverable when stripping the navigation.
    const picker = main.querySelector('.download-picker');
    if (picker) {
      const alternate = document.createElement('a');
      alternate.href = '/mac';
      alternate.textContent = 'muesli for Mac';
      const paragraph = document.createElement('p');
      paragraph.append(alternate);
      picker.closest('.cta-row').after(paragraph);
    }
    main.querySelectorAll('.download-picker, .pixel-garden, .user-ticker, #demo-screen').forEach(node => node.remove());
  }
  // Remove site chrome and controls, retaining article headings, tables and code.
  main.querySelectorAll('script, style, nav, footer, svg, button, video, [aria-hidden="true"]').forEach(node => node.remove());
  for (const node of main.querySelectorAll('a[href], img[src]')) {
    const attr = node.tagName === 'A' ? 'href' : 'src';
    const value = node.getAttribute(attr);
    if (value && !/^(mailto:|tel:)/i.test(value)) node.setAttribute(attr, new URL(value, meta.canonical).href);
  }
  const converter = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' });
  converter.use(gfm);
  const body = converter.turndown(main.innerHTML);
  return `---\ntitle: ${JSON.stringify(meta.title)}\ndescription: ${JSON.stringify(meta.description)}\nurl: ${JSON.stringify(meta.canonical)}\n---\n\n${body}\n\n${structuredData.length ? '## Structured data\n\n```json\n' + JSON.stringify(structuredData, null, 2) + '\n```\n' : ''}`;
}
