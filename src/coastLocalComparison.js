export const coastLocalComparison = {
  breadcrumb: 'Coast Local alternative',
  headline: 'A Coast Local alternative for your Mac',
  articleHeadline: 'Coast Local vs muesli for Mac screen memory and coding agents',
  subcopy: 'Your app drops a draft when you switch tabs. Show your coding agent the click that caused it. With muesli on Mac, you can record just that window and talk through what went wrong.',
  description: 'Compare Coast Local and muesli for Mac screen memory. Record a narrated bug with Vidshots or turn on Time Turner to search work you captured earlier.',
  image: '/images/og/coast-local-alternative.jpg',
  imageAlt: 'muesli Coast Local alternative card with a brass compass and open notebook overlooking the coast.',
  secondaryHref: '/features/vidshots/',
  secondaryText: 'Explore Vidshots',
  reviewed: '2026-12-30',
  lede: ['[Coast Local](https://coast.app/) is built for the moment you wish you’d hit record. Coast describes its Mac preview as an always-on screen recorder that builds memory for you and your agents, with inference on Apple’s Neural Engine. On Mac, you can record a single bug in muesli while leaving screen history off.'],
  sections: [
    {
      title: 'Show the click that loses the draft',
      body: ['Start a [Vidshot](/features/vidshots/) and select the browser window. Type a few words into the draft, switch tabs, then switch back. Say “The text should still be here.” Stop recording. Now the person or agent fixing it has the steps, the empty field, and your explanation.'],
    },
    {
      title: 'What if it already happened?',
      body: ['If [Time Turner](/features/time-turner/) was on, search for text from the page or browse the app around the time it happened. You may find the draft in a saved snapshot. A quick tab switch can fall between samples. If screen history was off, reproduce the issue in a Vidshot.'],
    },
    {
      title: 'Report a bug on Windows',
      body: ['With [muesli for Windows](/windows) running, click in your issue tracker and hold F8. Describe the steps while the bug is fresh. Release F8 to paste your report. Vidshots and Time Turner are Mac-only.'],
    },
    {
      title: 'Give your agent the right clip on Mac',
      body: ['List your recent Vidshots, then use the ID of the bug recording in the second command. Here, 0:12 is the moment the draft disappeared. Set it to the time in your clip. The command retrieves nearby frames and narration for review.'],
      code: 'muesli-cli captures list --limit 5\n# Replace <id> with your Vidshot ID.\nmuesli-cli captures zoom <id> --at 0:12',
    },
  ],
  comparison: {
    title: 'How do you want to capture your work?',
    aria: 'Coast Local and muesli capture workflows for Mac',
    columns: ['App', 'What you capture', 'When to use it'],
    rows: [
      ['muesli for Mac', 'Record one window or region on demand. Enable Time Turner separately for local, searchable snapshots. You can pause it, exclude apps and websites, and set a retention period.', 'You know what you want to show. Record the bug, add your explanation, and pick the frames your agent needs.'],
      ['Coast Local', 'Coast describes its preview as [always-on local screen memory](https://coast.app/) for you and your agents.', 'You want an ongoing record so you can look something up later, even when you didn’t think to make a clip.'],
    ],
  },
  faqTitle: 'Using muesli for agent context',
  faqItems: [
    { question: 'Does muesli on Windows support screen capture?', answer: 'Vidshots and Time Turner require a Mac. On Windows you can dictate bug reports, record meetings and ask Chat about saved conversations.' },
    { question: 'Can I use Vidshots with screen history turned off?', answer: 'Yes. Start a Vidshot when you have something to show and stop it when you’re done. It works independently of Time Turner.' },
    { question: 'What leaves my Mac when I use a coding agent?', answer: 'Vidshots and Time Turner history are stored locally. You can inspect a capture using muesli-cli on your Mac. If a hosted coding agent reads the frames or narration, its provider can receive that content.' },
  ],
  relatedHeading: 'Work with a saved capture',
  relatedLinks: [
    ['Vidshot CLI commands', '/docs/cli/vidshot/', 'Inspect a recording, list its keyframes, or zoom to a timestamp.'],
    ['Time Turner screen history', '/features/time-turner/', 'Search saved snapshots when you remember what was on screen.'],
  ],
  ctaTitle: 'Catch the bug on your Mac.',
  ctaBody: 'Download muesli for Apple Silicon and record your first Vidshot.',
};
