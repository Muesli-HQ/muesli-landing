export async function latestStableRelease({ signal } = {}) {
  const response = await fetch('https://api.github.com/repos/Muesli-HQ/muesli/releases/latest', {
    headers: { Accept: 'application/vnd.github+json' },
    signal,
  });
  if (!response.ok) throw new Error('Could not reach GitHub Releases.');

  const release = await response.json();
  if (release.draft || release.prerelease || !release.tag_name ||
      !release.html_url?.startsWith('https://github.com/Muesli-HQ/muesli/releases/tag/')) {
    throw new Error('No published stable release was found.');
  }
  return { version: release.tag_name.replace(/^v/, ''), notesUrl: release.html_url, assets: release.assets || [] };
}
