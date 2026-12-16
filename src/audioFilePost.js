export const audioFilePost = {
  path: '/blog/transcribe-audio-file-mac',
  title: 'How to transcribe an audio file offline on your Mac',
  seoTitle: 'How to transcribe audio offline on Mac for free | muesli',
  description: 'Open muesli, go to Meetings → Import → Audio file… and pick an M4A, MP3, WAV or MP4. Once you’ve downloaded a speech model, your Mac can transcribe the recording offline for free.',
  date: '2026-12-16',
  category: 'Meeting Notes',
  tags: ['Meeting Notes', 'Local AI', 'Privacy'],
  readTime: '2 min read',
  image: '/images/og/transcribe-audio-file-mac.jpg',
  animatedPreview: {
    src: '/images/og/transcribe-audio-file-mac.gif',
    alt: 'A cassette recorder by a window, followed by a walkthrough of importing a voice memo and exporting its transcript in muesli.',
  },
  imageAlt: 'A navy cassette recorder on an open notebook overlooking a green valley. The muesli banner reads “Transcribe audio offline on your Mac”.',
  imageWidth: 1200,
  imageHeight: 630,
  imageBanner: true,
  blocks: [
    {
      type: 'paragraph',
      text: '“I don’t use it enough” and “my team won’t use it” are two very different reasons to cancel a subscription. If I’ve spent an hour interviewing a customer, I want their exact words.',
    },
    {
      type: 'paragraph',
      text: 'If you recorded the interview in Voice Memos on your iPhone, AirDrop it to your Mac. You can give muesli the M4A file as is.',
    },
    { type: 'heading', text: 'From Voice Memos to a transcript' },
    {
      type: 'orderedList',
      items: [
        '[Download muesli](/download/) on an Apple Silicon Mac. While you’re online, open **Models** and download a speech model. For an interview in English, try [Parakeet](/nvidia-parakeet-speech-to-text).',
        'In **Settings → Meetings**, check which model is listed under **Final transcript**. If you see “same model”, muesli uses your live captions model.',
        'For offline summaries, download Gemma 4 in **Models** (macOS 15 or later). Under **Settings → Meetings → Meeting Summaries → Summary backend**, select **Gemma 4 (on-device)**. If you pick a cloud model, muesli sends it the transcript to generate the title and notes.',
        'Disconnect from the internet. In **Meetings**, click **Import → Audio file…** and select the recording. muesli opens the meeting when it’s ready.',
        'Open **Transcript** and choose **Export → Export Transcript** to save a Markdown file or PDF.',
      ],
    },
    {
      type: 'tutorial',
      src: '/tour/0.8.7/voice-memo.gif',
      alt: 'Choose on-device summaries, import a voice memo in Meetings, open Transcript, then choose Export Transcript.',
    },
    { type: 'heading', text: 'Want to know who said what?' },
    {
      type: 'audioExample',
      src: '/examples/interviews.m4a?v=2',
      transcript: [
        { time: '00:00', speaker: 'Speaker 1', text: 'When can we start the customer interviews? I can do Wednesday or Thursday.' },
        { time: '00:05', speaker: 'Speaker 2', text: 'Thursday works for me. Let’s start at three and leave twenty minutes for each call.' },
      ],
    },
    {
      type: 'paragraph',
      text: 'Open Terminal in the folder with your recording. Replace `interviews.m4a` with your filename. Run this command online once so [muesli-cli](/docs/) can download Nemotron 3.5 Transcribe Lite and its speaker model.',
    },
    {
      type: 'code',
      text: 'muesli-cli transcribe interviews.m4a \\\n  --model nemotron-3.5-transcribe-lite --diarize \\\n  --format markdown --output interviews.md',
    },
    {
      type: 'paragraph',
      text: 'Open `interviews.md` to see the speaker labels. In the clip above, muesli picked up the second speaker five seconds in, right on “Thursday works for me.” You’ll still have to put names to the voices.',
    },
    {
      type: 'paragraph',
      text: 'Once the models are on your Mac, you can switch off Wi-Fi. Both commands skip summaries. Add `--save-meeting` if you’d like to keep the transcript in [Meetings](/meeting-notes/) too.',
    },
    { type: 'heading', text: 'Can I use a Zoom recording?' },
    {
      type: 'paragraph',
      text: 'Yes. Import the MP4 directly. All muesli needs is the audio track.',
    },
    { type: 'heading', text: 'Can I get plain text instead?' },
    {
      type: 'paragraph',
      text: 'Yes. The [transcribe command](/docs/cli/transcribe/) prints plain text by default. This version uses the same downloaded model and writes the transcript to a text file.',
    },
    {
      type: 'code',
      text: 'muesli-cli transcribe interviews.m4a \\\n  --model nemotron-3.5-transcribe-lite --output interviews.txt',
    },
  ],
};
