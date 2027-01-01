// These comparisons are checked against released muesli features, not main.
export const reviewed = '2026-10-29';
export const muesliSources = [
  ['Mac features, requirements and data paths at the time of review', 'https://github.com/Muesli-HQ/muesli/blob/v0.8.5/README.md'],
  ['Release notes for the reviewed build', 'https://github.com/Muesli-HQ/muesli/releases/tag/v0.8.5'],
];

const desktopSources = [
  ['muesli for Mac', 'https://github.com/Muesli-HQ/muesli'],
  ['muesli for Windows', '/windows'],
  ['Windows storage, meeting notes and Chat', '/windows/privacy'],
];

export const granolaComparison = {
  reviewed: '2026-12-30',
  headline: 'Granola vs muesli on Mac and Windows',
  subcopy: 'Who gets to decide how much meeting history you keep? With muesli, you do. We transcribe calls on your computer and save the transcript there for free.',
  articleHeadline: 'Granola vs muesli for local meeting notes on Mac and Windows',
  lede: ['A client asks why the delivery date moved. You remember the call but can’t find the follow-up email. Open the meeting in muesli and read the decision in the words people actually used.'],
  sections: [
    { title: 'Where does the transcript go?', body: ['Both apps capture meetings without a bot. Granola uses external transcription providers and stores transcripts and notes in its encrypted cloud. On desktop, Granola discards the audio after transcription.', 'On Mac and Windows, muesli captures your microphone and computer audio. Download a speech model once and your machine can handle transcription offline. The transcript stays in your local library.'] },
    { title: 'What changes when you leave Granola?', body: ['If your team lives in Granola’s shared folders, agree on where you’ll share decisions. On Mac, you can [import a Granola export](/blog/import-granola-notes) and save the notes as Markdown or PDF in a shared project folder.', 'On [Windows](/windows#meeting-notes), open Meetings to review a call. Attach that meeting in Chat and ask “Which date did we promise the client?” Your selected provider receives the question and relevant context.'] },
    { title: 'Record your first call', body: ['Install muesli and download a speech model. With everyone’s permission, record a short exchange and check that you can read both sides of it in the transcript.', 'On Mac, choose Export Transcript or Export Full Meeting to save a copy. On Windows, the built-in local notes option can summarize the call on your PC. For Chat, select a compatible provider.'] },
  ],
  comparison: {
    title: 'How the apps handle meeting notes', aria: 'Granola and muesli workflow comparison',
    columns: ['App', 'Meeting notes', 'What you need'],
    rows: [
      ['muesli for Mac', 'Local transcripts, Granola imports, Markdown and PDF exports.', 'Apple Silicon and macOS 14.2 or later. Some models need newer versions.'],
      ['muesli for Windows', 'Local transcripts, on-device notes and Chat about saved meetings.', 'An x64 PC and a downloaded speech model. Chat needs a compatible provider.'],
      ['Granola', 'Hosted notes, shared folders and team integrations.', 'History and integrations depend on the plan.'],
    ],
  },
  relatedHeading: 'Get started with muesli',
  relatedLinks: [
    ['Granola alternative guide', '/granola-alternative', 'Compare capture, pricing and storage.'],
    ['Meeting notes on Mac', '/meeting-notes', 'Capture a call and export the transcript.'],
    ['Chat on Windows', '/windows#chat', 'Ask about a deadline or a decision from a saved meeting.'],
  ],
  faqTitle: 'Granola and muesli questions',
  faqItems: [
    { question: 'Can I use muesli on Windows instead of Granola?', answer: 'Yes. Install muesli from the Microsoft Store on an x64 PC. You can record both sides of a call, keep the transcript locally and ask Chat about past meetings.' },
    { question: 'Do both apps work without a meeting bot?', answer: 'Yes. Both capture audio from your device. Granola uses transcription providers. muesli runs speech recognition locally.' },
    { question: 'Does muesli work offline?', answer: 'Local meeting transcription works on Mac and Windows after you download a model. Cloud summaries send meeting content to your provider. On Mac you can also opt into iCloud text sync.' },
    { question: 'Can I get the transcript out?', answer: 'On Mac and Windows, you can export a meeting from muesli as Markdown or PDF. Granola lets you copy the transcript from the transcript panel.' },
  ],
  ctaTitle: 'Keep a local copy of your next meeting.',
  ctaBody: 'Try muesli for free on Mac or Windows.',
  sources: [...desktopSources,
    ['Import Granola notes on Mac', '/blog/import-granola-notes/'],
    ['Granola security and storage', 'https://www.granola.ai/security'],
    ['Granola plans and history limits', 'https://www.granola.ai/pricing'],
    ['Granola transcription and transcript access', 'https://docs.granola.ai/help-center/taking-notes/transcription'],
  ],
};

export const superwhisperComparison = {
  reviewed: '2026-12-30',
  headline: 'A free Superwhisper alternative for Mac and Windows',
  subcopy: 'Superwhisper’s free plan limits local dictation to Whisper. We give you 7+ local models on Apple Silicon, plus free dictation and meeting transcription on Mac and Windows.',
  articleHeadline: 'Superwhisper vs muesli for dictation on Mac and Windows',
  lede: ['Open an email, hold your shortcut and dictate the first paragraph. Release the key and muesli types it at your cursor. When a meeting starts, use the same app to capture the conversation.'],
  sections: [
    { title: 'Pick a model for your voice', body: ['Superwhisper puts Parakeet and Cohere Transcribe on its Pro plan. On Mac, muesli includes both for free, alongside Whisper, Qwen3 ASR, Nemotron, SenseVoice and Bodhan. Try the same paragraph with two models and see which one gets your names right.', 'On [Windows](/windows#dictation), install muesli from the Microsoft Store on an x64 PC. Allow microphone access, download a speech model in Models and try F8 in a draft. If another app uses F8, change it in Shortcuts.'] },
    { title: 'Hinglish mein bolte ho? Aise hi likho.', body: ['“Kal ki meeting ke action items mujhe Slack pe bhej do.” That’s how plenty of us speak at work. On an Apple Silicon Mac running macOS 15 or later, choose Bodhan Flex and select Romanized output to write Indic speech in Latin letters. Choose Native for the original script or Mixed for Indic script alongside English terms.'] },
    { title: 'Take notes on the call too', body: ['Superwhisper includes Meetings with Pro. In muesli, local meeting transcription is free on both Mac and Windows. Get everyone’s permission, start recording and muesli captures your mic and computer audio.', 'On Windows, open Meetings to review the transcript or use the built-in local notes option. On Mac, export the notes or full transcript as Markdown or PDF.'] },
  ],
  comparison: {
    title: 'What’s in the free app?', aria: 'muesli and Superwhisper workflow comparison',
    columns: ['App', 'Included for free', 'Requirements and limits'],
    rows: [
      ['muesli for Mac', '7+ local speech models, dictation and meeting transcription.', 'Apple Silicon and macOS 14.2 or later. Some models need newer versions.'],
      ['muesli for Windows', 'Local dictation, meeting transcription and Chat about saved notes.', 'An x64 PC. Chat requires a provider, which may charge separately.'],
      ['Superwhisper', 'Unlimited dictation with local Whisper models.', 'Parakeet, Cohere Transcribe, Meetings and AI modes require Pro after the trial.'],
    ],
  },
  relatedHeading: 'Try dictation on your computer',
  relatedLinks: [
    ['Dictation on Mac', '/on-device-dictation', 'Choose a model and set your hotkey.'],
    ['Dictation on Windows', '/windows#dictation', 'Install the app and try F8.'],
    ['Offline dictation guide', '/offline-dictation-mac', 'Prepare your Mac before working without a connection.'],
  ],
  faqTitle: 'Superwhisper alternative questions',
  faqItems: [
    { question: 'Does Superwhisper work offline?', answer: 'Yes. Its free plan includes local Whisper models. muesli also works offline on Mac and Windows after you download a speech model.' },
    { question: 'Can I use muesli for Windows to take meeting notes?', answer: 'Yes. Record your microphone and PC audio together, then open Meetings to review your notes and transcript.' },
    { question: 'What leaves my computer?', answer: 'Local models process speech on your computer. A cloud provider for Chat or summaries receives the content it needs to answer. On Mac, optional hosted dictation sends audio, hosted cleanup sends text and iCloud sync transfers text and sync metadata.' },
  ],
  ctaTitle: 'Start speaking. muesli will do the typing.',
  ctaBody: 'Get free dictation and local meeting transcription on Mac or Windows.',
  sources: [...desktopSources,
    ['Superwhisper offline transcription', 'https://superwhisper.com/offline-transcription'],
    ['Superwhisper meeting features', 'https://superwhisper.com/'],
    ['Superwhisper Free and Pro plans', 'https://superwhisper.com/docs/billing/plans'],
  ],
};
