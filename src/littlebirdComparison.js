export const littlebirdComparison = {
  breadcrumb: 'Littlebird alternative',
  headline: 'A Littlebird alternative for Mac',
  articleHeadline: 'Littlebird vs muesli for searchable work memory on Mac',
  subcopy: 'Someone shared a diagram on a call. You remember the word “checkout” and a red arrow. With Time Turner on, you can search your Mac for the slide and see where that arrow pointed.',
  description: 'Compare Littlebird and muesli for searchable work memory on Mac. Find a shared slide in local screen history and keep a meeting transcript on your own device.',
  image: '/images/og/littlebird-alternative.jpg',
  imageAlt: 'muesli’s Littlebird alternative card reads “Find the slide. Keep it on your Mac.” beside a sunlit garden path.',
  secondaryHref: '/features/time-turner/',
  secondaryText: 'Explore Time Turner',
  reviewed: '2026-12-30',
  lede: ['[Littlebird](https://littlebird.ai/) lets you ask questions across your screen, meetings, and connected apps. We built muesli for the days when the screen itself holds the answer. Time Turner saves searchable snapshots on your Apple Silicon Mac. You decide when capture runs and how long those snapshots stick around.'],
  sections: [
    {
      title: 'Find the arrow on the slide',
      body: ['Turn on [Time Turner](/features/time-turner/) before the design review. Later, search for “checkout” if it was visible on the slide. Open the matching snapshot to read the diagram. If you only remember the red arrow, browse the timeline around the time of the call. Time Turner samples your screen, so a slide that flashed past can fall between captures.'],
    },
    {
      title: 'Keep the decision with your notes',
      body: ['Record the call on [Mac](/meeting-notes/) or [Windows](/windows). muesli transcribes both sides on your computer. Afterward, ask Chat “What did we decide about checkout?” and check the wording in the transcript.'],
    },
  ],
  comparison: {
    title: 'Where your work history lives',
    aria: 'Littlebird and muesli screen capture and storage on Mac',
    columns: ['App', 'What you can find', 'Where it lives'],
    rows: [
      ['muesli for Mac', 'Search text in saved snapshots and open the original frame on your timeline. Pause capture, exclude apps, and set a retention period.', 'Capture and search run locally. If you request an AI recap, your selected provider can receive the context you include.'],
      ['Littlebird', 'On Mac, Littlebird [reads the active app through Accessibility](https://littlebird.ai/integrations/screen). Ask about that text alongside meetings and connected apps. You can pause capture and exclude apps or sites.', 'Littlebird stores personal work memory in its encrypted cloud and sends relevant context to AI providers to answer questions.'],
    ],
  },
  faqTitle: 'Using muesli for local work memory',
  faqItems: [
    { question: 'Can I use muesli on Windows?', answer: 'Yes. Dictate, take meeting notes and ask Chat about past conversations on an x64 Windows PC. Time Turner screen history is Mac-only.' },
    { question: 'Do I need a subscription to search my snapshots?', answer: 'No. Time Turner capture and local search are free. After you enable capture, you can browse the snapshots your Mac has kept, including offline.' },
    { question: 'Can I keep sensitive work out of screen history?', answer: 'Yes. Time Turner starts off. Exclude an app before you work in it, or pause capture for a private call. You can also set storage and retention limits.' },
  ],
  relatedHeading: 'Explore screen memory on Mac',
  relatedLinks: [
    ['How Time Turner works', '/blog/time-turner-local-screen-history/', 'See how to find a closed tab, a shared slide, or a debugging session.'],
    ['Littlebird privacy controls', 'https://littlebird.ai/privacy', 'Read how Littlebird handles exclusions, storage, deletion, and AI requests.'],
  ],
  ctaTitle: 'Find that slide on your Mac.',
  ctaBody: 'Download muesli and enable Time Turner before your next design review.',
};
