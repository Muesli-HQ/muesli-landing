export const screenpipeComparison = {
  breadcrumb: 'Screenpipe alternative',
  headline: 'A Screenpipe alternative for your Mac',
  articleHeadline: 'A Screenpipe alternative for local screen history and meeting notes',
  subcopy: 'Someone shared a rollout checklist on a call. You remember the words “rollback owner.” Here’s how to find the slide and what the team decided.',
  description: 'Compare muesli and Screenpipe for local screen history. Find a shared slide with Time Turner, revisit the meeting transcript, and search from your Mac or CLI.',
  image: '/images/og/screenpipe-alternative.jpg',
  imageAlt: 'The muesli waveform and wordmark beside “Screenpipe alternative” and a brass slide viewer overlooking a coastal garden.',
  secondaryHref: '/features/time-turner/',
  secondaryText: 'Explore Time Turner',
  reviewed: '2026-12-30',
  lede: ['You can record the design review, dictate the follow-up in Mail, and leave screen history off all day. On Mac, turn on Time Turner when you want to look back at what was on screen.'],
  sections: [
    {
      title: 'Find the slide from the call',
      body: ['Turn on Time Turner before the call. It saves snapshots and indexes the words on your screen. Later, search for “rollback owner” and open the matching moment. If you recorded the meeting in muesli, open its transcript to check who agreed to handle the rollback.',
        'Time Turner samples the screen. A slide that flashes by can fall between snapshots. For a diagram you know you’ll need, [paste a screenshot directly into your meeting notes](https://github.com/Muesli-HQ/muesli/releases/tag/v0.8.7).'],
    },
    {
      title: 'Choose what your Mac remembers',
      body: ['Screen history starts off. Choose which apps and websites to exclude, pause capture when you need to, and [set how long to keep your history](/blog/time-turner-local-screen-history/). Capture and search are free and run locally. If you ask for an AI recap, your selected provider can receive the sampled context.'],
    },
    {
      title: 'Find the rollback owner on Windows',
      body: ['If someone named the owner out loud, attach the meeting in [muesli for Windows](/windows) and ask Chat “Who agreed to handle the rollback?” Check the answer in the transcript. If the name only appeared on the slide, you’d need a screen capture. Time Turner is Mac-only.'],
    },
    {
      title: 'Run a screen search from Terminal on Mac',
      body: ['With muesli-cli installed, this command finds matching text in history you’ve already captured. Inspect the results on your Mac before sharing a relevant moment with your coding agent.'],
      code: 'muesli-cli time-turner search --query "rollback owner"',
    },
  ],
  comparison: {
    title: 'What gets recorded?',
    columns: ['App', 'When it captures', 'What you control'],
    aria: 'Capture behavior and controls in muesli and Screenpipe',
    rows: [
      ['muesli for Mac', 'You start a dictation or record a meeting. Screen history stays off until you enable Time Turner.', 'Pause Time Turner for a private task, exclude an app or website, and choose how long snapshots stay on your Mac.'],
      ['Screenpipe', 'Screenpipe uses continuous background capture to [find recurring workflows](https://github.com/screenpipe/screenpipe#workflow-discovery).', 'Filter what gets captured and set a retention period. History is stored locally by default.'],
    ],
  },
  faqTitle: 'Questions about local screen history',
  faqItems: [
    { question: 'Is Time Turner available on Windows?', answer: 'Time Turner runs on Apple Silicon Macs. muesli for Windows supports dictation, meeting notes and Chat on x64 PCs.' },
    { question: 'Can I find a slide if I only remember a phrase?', answer: 'Yes, if Time Turner captured the slide and recognized the words. Search for the phrase in your saved history. The screenshot is available while it is still within your retention limits.' },
    { question: 'Do I need an AI subscription to search?', answer: 'Local Time Turner search is free. You can look up a phrase in muesli or from the CLI without sending it to an AI provider.' },
  ],
  relatedHeading: 'Try the workflow on your Mac',
  relatedLinks: [
    ['Time Turner CLI reference', '/docs/cli/time-turner/', 'Filter by app or time range and retrieve a saved screenshot by ID.'],
    ['Meeting notes', '/meeting-notes/', 'Record the conversation and keep a diagram beside your notes.'],
  ],
  ctaTitle: 'Find the slide after your next call.',
  ctaBody: 'Download muesli for Apple Silicon and turn on Time Turner before the meeting.',
};
