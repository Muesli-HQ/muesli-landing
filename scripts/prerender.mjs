import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { markdownPath, renderMarkdown } from './agent-markdown.mjs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const templatePath = path.join(distDir, 'index.html');
const serverEntry = path.join(distDir, 'server', 'entry-server.js');
const template = await readFile(templatePath, 'utf8');
const { prerenderRoutes, render, getMeta } = await import(pathToFileURL(serverEntry).href);
const { generateAgentFiles } = await import(pathToFileURL(path.join(root, 'src', 'agentFiles.js')).href);

function escapeHtmlAttribute(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeRegExp(value = '') {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function replaceMetaContent(html, selector, content) {
  const escapedContent = escapeHtmlAttribute(content);
  const [attribute, value] = selector;
  const pattern = new RegExp(
    `<meta(?=[^>]*\\s${attribute}="${escapeRegExp(value)}")[^>]*\\scontent="[^"]*"[^>]*>`,
    'g'
  );
  return html.replace(pattern, `<meta ${attribute}="${value}" content="${escapedContent}" />`);
}

function withHeadMeta(html, meta) {
  let next = html.replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`);

  next = next.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtmlAttribute(meta.description)}" />`
  );

  next = replaceMetaContent(next, ['property', 'og:type'], meta.ogType || 'website');
  next = replaceMetaContent(next, ['property', 'og:image:width'], meta.ogImageWidth || 1200);
  next = replaceMetaContent(next, ['property', 'og:image:height'], meta.ogImageHeight || 630);
  next = replaceMetaContent(next, ['property', 'og:url'], meta.ogUrl);
  next = replaceMetaContent(next, ['property', 'og:title'], meta.ogTitle);
  next = replaceMetaContent(next, ['property', 'og:description'], meta.ogDescription);
  next = replaceMetaContent(next, ['property', 'og:image'], meta.ogImage);
  const imageExtension = new URL(meta.ogImage).pathname.split('.').pop().toLowerCase();
  const imageType = { png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg' }[imageExtension] || 'image/jpeg';
  next = replaceMetaContent(next, ['property', 'og:image:type'], imageType);
  next = replaceMetaContent(next, ['property', 'og:image:secure_url'], meta.ogImage);
  next = replaceMetaContent(next, ['property', 'og:image:alt'], meta.ogImageAlt);
  // The animation matches the cover dimensions. Keep the still as a second OG image and for X.
  if (meta.animatedPreview) {
    const url = new URL(meta.animatedPreview.src, meta.canonical).href;
    const animation = [
      ['og:image', url],
      ['og:image:secure_url', url],
      ['og:image:type', 'image/gif'],
      ['og:image:alt', meta.animatedPreview.alt],
      ['og:image:width', meta.ogImageWidth],
      ['og:image:height', meta.ogImageHeight],
    ].map(([key, value]) => `<meta property="${key}" content="${escapeHtmlAttribute(value)}" />`).join('\n    ');
    next = next.replace('<meta property="og:image"', match => `${animation}\n    ${match}`);
  }
  next = replaceMetaContent(next, ['name', 'twitter:title'], meta.ogTitle);
  next = replaceMetaContent(next, ['name', 'twitter:description'], meta.ogDescription);
  next = replaceMetaContent(next, ['name', 'twitter:image'], meta.ogImage);

  const video = meta.videoPreview;
  const videoUrl = video && new URL(video.src, meta.canonical).href;
  const extraMeta = [
    ['property', 'og:video', videoUrl],
    ['property', 'og:video:secure_url', videoUrl],
    ['property', 'og:video:type', video && 'video/mp4'],
    ['property', 'og:video:width', video?.width],
    ['property', 'og:video:height', video?.height],
    ['name', 'twitter:image:alt', meta.ogImageAlt],
    ['name', 'author', meta.author],
    ['property', 'article:published_time', meta.publishedTime],
    ['property', 'article:modified_time', meta.modifiedTime],
    ['property', 'article:section', meta.articleSection],
  ].filter(([, , value]) => value).map(([attribute, key, value]) =>
    `<meta ${attribute}="${key}" content="${escapeHtmlAttribute(value)}" />`
  ).join('\n    ');
  next = next.replace('</head>', `    ${extraMeta}\n  </head>`);

  const canonical = `<link rel="canonical" href="${meta.canonical}" />`;
  next = next.includes('rel="canonical"')
    ? next.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, canonical)
    : next.replace('</head>', `    ${canonical}\n  </head>`);

  return next;
}

const markdownPages = {};
const markdownIndex = [];
for (const route of new Set(prerenderRoutes)) {
  const appHtml = render(route);
  const meta = getMeta(route);
  const mdPath = markdownPath(route);
  const markdown = renderMarkdown(appHtml, meta);
  markdownPages[route] = markdown;
  markdownIndex.push(`- [${meta.title}](https://muesli.works${mdPath}): ${meta.description}`);
  await mkdir(path.dirname(path.join(distDir, mdPath)), { recursive: true });
  await writeFile(path.join(distDir, mdPath), markdown);
  const html = withHeadMeta(
    template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`),
    meta
  );
  const filePath = route === '/'
    ? path.join(distDir, 'index.html')
    : path.join(distDir, route.slice(1), 'index.html');

  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, html.replace('</head>', `<link rel="alternate" type="text/markdown" href="https://muesli.works${mdPath}" />
</head>`));
}

await mkdir(path.join(root, '.generated'), { recursive: true });
await writeFile(path.join(root, '.generated/markdown-pages.json'), JSON.stringify(markdownPages));
await writeFile(path.join(root, '.generated/markdown-pages.js'), `export default ${JSON.stringify(markdownPages)};\n`);
await writeFile(path.join(distDir, 'sitemap.md'), '# muesli page index\n\n' + markdownIndex.join('\n') + '\n');
const agentFiles = generateAgentFiles();
for (const [filename, content] of Object.entries(agentFiles)) {
  await writeFile(path.join(distDir, filename), content);
}

await rm(path.join(distDir, 'server'), { recursive: true, force: true });
