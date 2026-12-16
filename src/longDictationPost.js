export const longDictationPost = {
  path: '/blog/recover-lost-dictation-mac',
  title: 'Does Wispr Flow keep losing your long yapping sessions?',
  seoTitle: 'How to save and retranscribe long dictations on Mac | muesli',
  description: 'Turn on Keep long dictation recordings in muesli before your next rant. You can replay the audio on your Mac or transcribe it again offline with another speech model.',
  date: '2026-12-16',
  category: 'Dictation',
  tags: ['Dictation', 'Local AI'],
  readTime: '2 min read',
  image: '/images/og/recover-lost-dictation-mac.jpg',
  imageAlt: 'A microphone and laptop by a sunny window. Ten minutes of yapping. No transcript? Replay your dictation on Mac.',
  imageWidth: 1200,
  imageHeight: 630,
  imageBanner: true,
  videoPreview: { src: '/images/og/recover-lost-dictation-mac.mp4', width: 1200, height: 630 },
  animatedPreview: {
    src: '/images/og/recover-lost-dictation-mac.gif',
    alt: 'Turn on Keep long dictation recordings in muesli, play a saved recording and retranscribe it with Parakeet v3.',
  },
  blocks: [
    {
      type: 'paragraph',
      text: 'You’ve just spent ten minutes explaining a bug to Claude Code. Halfway through, you worked out why it only happens on the second login. You stop dictating. The cursor is still blinking in an empty box.',
    },
    {
      type: 'paragraph',
      text: 'I can say “sounds good” twice. I have no idea what I said at minute six.',
    },
    {
      type: 'paragraph',
      text: 'That’s why we built **Keep long dictation recordings** into muesli. You decide what counts as long. We keep the audio on your Mac so you can go straight back to minute six.',
    },
    { type: 'heading', text: 'How to save long dictations on your Mac' },
    {
      type: 'orderedList',
      items: [
        '[Install muesli](/download/) on an Apple Silicon Mac and download a speech model in **Models**.',
        'Open **Settings → Dictation → Recordings** and turn on **Keep long dictation recordings**. It’s off by default.',
        'Set **Keep audio longer than** to **1 minute**. muesli keeps the audio from your ten-minute rant on your Mac and skips the five-second “sounds good.”',
      ],
    },
    {
      type: 'tutorial',
      src: '/tour/0.8.7/long-dictation.gif',
      alt: 'Enable recording retention for dictations longer than one minute. In Dictations, play the audio and use Retranscribe with… to replace the text with Parakeet v3.',
    },
    { type: 'heading', text: 'What if I get the wrong words?' },
    {
      type: 'paragraph',
      text: 'Did you say “clear the cache on login” or “clear the cache on logout”? Open **Dictations** and hit **Play**. To redo the whole transcript, click **Retranscribe with…**, pick a downloaded model and confirm.',
    },
    {
      type: 'paragraph',
      text: 'Copy the first draft if you want to compare them. A successful retry replaces the text in history. The original audio stays put, so you can try another model offline.',
    },
    { type: 'heading', text: 'What if I get no text at all?' },
    {
      type: 'paragraph',
      text: 'Open **Dictations** in muesli. If the text is there, copy it. If transcription failed, look under **Recordings to recover**. When muesli has a recovery copy, you can retry even if you never turned on long recordings.',
    },
    {
      type: 'paragraph',
      text: 'Want to keep the audio? Expand the entry, click **Show recording in Finder** and make a copy first. muesli removes the recovery copy once it saves the transcript.',
    },
    {
      type: 'paragraph',
      text: 'Click **Retry locally**, then **Copy transcript** and paste it where you were typing.',
    },
    {
      type: 'paragraph',
      text: 'For regular dictations, deleting the history entry also deletes its recording. **Privacy mode** keeps new dictations temporary.',
    },
    {
      type: 'paragraph',
      text: '[Download muesli for free](/download/) and [set up offline dictation on your Mac](/offline-dictation-mac).',
    },
  ],
};
