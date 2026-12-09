import { writeFile } from 'node:fs/promises';
import { latestStableRelease } from '../public/latest-stable-release.mjs';

try {
  const { version, notesUrl } = await latestStableRelease({ signal: AbortSignal.timeout(5000) });
  const snapshot = new URL('../src/releaseSnapshot.json', import.meta.url);
  await writeFile(snapshot, JSON.stringify({ version, notesUrl }, null, 2) + '\n');
} catch (error) {
  console.warn('Keeping the last verified release announcement:', error.message);
}
