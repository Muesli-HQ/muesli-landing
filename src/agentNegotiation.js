// Only an explicit, acceptable Markdown preference opts into the text response.
export function prefersMarkdown(accept = '') {
  const types = accept.toLowerCase().split(',').map((entry, index) => {
    const [type, ...params] = entry.trim().split(';');
    const quality = params.find(param => param.trim().startsWith('q='));
    const q = quality ? Number(quality.trim().slice(2)) : 1;
    return { type: type.trim(), q: Number.isFinite(q) && q >= 0 && q <= 1 ? q : 0, index };
  });
  const markdown = types.find(entry => entry.type === 'text/markdown');
  if (!markdown || markdown.q === 0) return false;
  const html = ['text/html', 'text/*', '*/*']
    .map(type => types.find(entry => entry.type === type)).find(Boolean);
  return !html || markdown.q > html.q || (markdown.q === html.q && markdown.index < html.index);
}
