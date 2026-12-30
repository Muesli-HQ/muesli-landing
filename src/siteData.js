import { windowsProduct } from './platform.js';
import { littlebirdComparison } from './littlebirdComparison.js';
import { coastLocalComparison } from './coastLocalComparison.js';
import { screenpipeComparison } from './screenpipeComparison.js';
import { articlePosts } from './articlePosts.js';
import { newFeatures } from './featureData.js';
import { docsPages } from './docsContent.js';
import { searchGuides } from './searchGuides.js';

const windowsPreview = {
  ogImage: 'https://muesli.works/images/og/windows.webp',
  ogImageAlt: 'muesli for Windows, with a lakeside village beyond a sunny desk.',
  ogImageWidth: 1672,
  ogImageHeight: 941,
};

// Comparisons cover both apps. The Homebrew card only applies to macOS.
const desktopComparison = {
  desktopDownloads: true,
  ogType: 'article',
  ogImage: 'https://muesli.works/og-muesli.jpg?v=nunito-20261107',
  ogImageAlt: 'muesli. Speech that is free, speech that is yours. A sunny view of the Golden Gate Bridge.',
};

export const siteData = {
  siteUrl: 'https://muesli.works',
  name: 'muesli',
  legalName: 'muesli',
  tagline: 'Speak, and keep your notes close.',
  description: 'muesli is an open-source Mac app for local speech-to-text, dictation, and meeting transcription on Apple Silicon with Parakeet, Whisper, and no cloud STT by default.',
  shortDescription: 'Open-source Mac dictation, local speech-to-text, and meeting notes.',
  downloadUrl: 'https://muesli.works/download/',
  homebrewCommand: 'brew install --cask muesli',
  repositoryUrl: 'https://github.com/Muesli-HQ/muesli',
  releasesUrl: 'https://github.com/Muesli-HQ/muesli/releases',
  latestReleaseUrl: 'https://github.com/Muesli-HQ/muesli/releases/latest',
  iosUrl: 'https://muesli.works/ios',
  iosSupportUrl: 'https://muesli.works/help/ios',
  iosRepositoryUrl: 'https://github.com/Muesli-HQ/muesli-ios',
  xUrl: 'https://x.com/fastspeech2text',
  linkedinUrl: 'https://www.linkedin.com/company/mueslios/',
  youtubeUrl: 'https://www.youtube.com/@MuesliHQ',
  logoUrl: 'https://muesli.works/icon.png',
  ogImageUrl: 'https://muesli.works/og-muesli.jpg?v=nunito-20261107',
  homebrewOgImageUrl: 'https://muesli.works/og-muesli-brew.jpg?v=nunito-20261107',
  operatingSystem: 'macOS',
  softwareRequirements: 'Apple Silicon Mac, macOS 14.2 or later; some models require newer macOS versions',
  applicationCategory: 'ProductivityApplication',
  iosProduct: {
    name: 'muesli for iPhone',
    operatingSystem: 'iOS 17 or later',
    applicationCategory: 'ProductivityApplication',
    availability: 'Coming soon — App Store review in progress',
    keyFacts: [
      'Records voice notes and in-person meetings from the iPhone microphone.',
      'Runs core speech-to-text locally after a transcription model is downloaded.',
      'Supports local Parakeet and Whisper model choices with different language, speed, and storage tradeoffs.',
      'Stores recordings, transcripts, history, and personal dictionary data locally by default.',
      'The optional muesli keyboard hands recording to the main app, then receives the result through a shared App Group.',
      'Optional iCloud sync covers text history; audio and downloaded speech models are not synced.',
      'Optional OpenRouter or ChatGPT providers can receive transcript text when the user requests an AI summary.',
      'TelemetryDeck receives anonymized, privacy-preserving aggregate telemetry about app interactions and health, not recordings or transcript text.',
    ],
  },
  keyFacts: [
    'Runs local speech-to-text on Apple Silicon with model paths such as Parakeet and Whisper.',
    'Dictate across Mac apps and paste clean text at the cursor.',
    'Supports hold-to-talk AI dictation and meeting transcription.',
    'Captures meeting audio from your own Mac without adding a meeting bot.',
    'Stores dictations, transcripts, and meeting notes locally by default.',
    'Open-source and inspectable on GitHub.',
    'No cloud speech-to-text API is required for the default local transcription path after models are installed.',
    'Optional hosted dictation sends audio; hosted cleanup and summaries send text or meeting content to the selected provider. Optional iCloud sync transfers text and sync metadata, never audio.',
  ],
  technicalFacts: [
    'The bundled muesli-cli exposes meetings, dictations, Time Turner screen history, Vidshot captures, cross-app history, and task instructions to shell-capable coding agents. It also transcribes local audio files and replaces formatted meeting notes.',
    'Coding agents analyze CLI context using their own model; hosted agent providers may receive the text and images the agent reads.',
    'muesli is a native macOS app built with Swift and AppKit, not Electron.',
    'Local speech-to-text runs on Apple Silicon through CoreML and Apple Neural Engine-capable model paths where supported.',
    'For short dictation, local Apple Silicon inference can reduce latency by avoiding the cloud upload, remote inference, response, and paste-back round trip.',
    'The Apple Neural Engine is dedicated neural network hardware, which helps supported speech models run efficiently on device.',
    'muesli supports local ASR model options including NVIDIA Parakeet, Whisper, Qwen3 ASR, and Nemotron Streaming.',
    'The default dictation workflow does not require a hosted speech-to-text API after local models are installed.',
    'Meeting transcription combines microphone audio, system audio capture, voice activity detection, and speaker diarization.',
    'Meeting echo cancellation runs locally with bundled LocalVQE by default and DTLN available as a fallback AEC path.',
    'Parakeet and Nemotron come from NVIDIA, Whisper comes from OpenAI, Qwen3 ASR comes from Alibaba’s Qwen model family, and Cohere Transcribe comes from Cohere.',
    'Optional summarization providers are separate from the local transcription path.',
  ],
  featurePages: [
    ...Object.entries(newFeatures).map(([path, page]) => ({ title: page.title, path, url: `https://muesli.works${path}`, description: page.description })),
    ...Object.entries(docsPages).map(([path, page]) => ({title: page.title, path, url: `https://muesli.works${path}/`, description: page.description})),
    {
      title: 'muesli for iPhone',
      path: '/ios',
      url: 'https://muesli.works/ios',
      description: 'Private voice notes, in-person meeting transcription, and a dictation keyboard with local speech-to-text on iPhone.',
    },
    {
      title: 'On-device Dictation',
      path: '/on-device-dictation',
      url: 'https://muesli.works/on-device-dictation',
      description: 'Mac dictation that runs speech-to-text locally on Apple Silicon and pastes clean text into the app you are already using.',
    },
    {
      title: 'Meeting Notes',
      path: '/meeting-notes',
      url: 'https://muesli.works/meeting-notes',
      description: 'AI meeting notes without a meeting bot, using local transcription from your Mac microphone and system audio.',
    },
    {
      title: 'Local-first AI',
      path: '/local-first-ai',
      url: 'https://muesli.works/local-first-ai',
      description: 'A local-first AI Mac app where speech-to-text starts on-device and optional cloud providers stay explicit.',
    },
  ],
  guidePages: [
    {
      title: 'Mac Dictation App',
      path: '/mac-dictation-app',
      url: 'https://muesli.works/mac-dictation-app',
      description: 'A practical guide to Mac dictation apps, local speech-to-text, offline models such as Parakeet and Whisper, and private voice typing on Apple Silicon.',
    },
    {
      title: 'Best Dictation Apps for Mac',
      path: '/best-dictation-apps-mac',
      url: 'https://muesli.works/best-dictation-apps-mac',
      description: 'A fair 2026 guide to the best dictation apps for Mac and macOS, including Apple Dictation, muesli, Superwhisper, Wispr Flow, VoiceInk, and other voice-to-text options.',
    },
    {
      title: searchGuides['/best-offline-dictation-apps-mac'].label,
      path: '/best-offline-dictation-apps-mac',
      url: 'https://muesli.works/best-offline-dictation-apps-mac',
      description: searchGuides['/best-offline-dictation-apps-mac'].description,
    },
    {
      title: 'Offline Dictation for Mac',
      path: '/offline-dictation-mac',
      url: 'https://muesli.works/offline-dictation-mac',
      description: 'A practical guide to offline dictation on Mac, local speech-to-text models, and what can run without sending audio to a cloud transcription service.',
    },
    {
      title: 'Apple Neural Engine Speech-to-Text on Mac',
      path: '/apple-neural-engine-speech-to-text-mac',
      url: 'https://muesli.works/apple-neural-engine-speech-to-text-mac',
      description: 'A technical guide to Apple Neural Engine speech-to-text on Mac, CoreML, local ASR models such as Parakeet and Whisper, and how muesli uses Apple Silicon for local dictation.',
    },
    {
      title: 'Local Speech-to-Text Glossary',
      path: '/local-speech-to-text-glossary',
      url: 'https://muesli.works/local-speech-to-text-glossary',
      description: 'A technical glossary for local speech-to-text on Mac, covering ASR versus speech-to-text, CoreML, Apple Neural Engine, Parakeet, Whisper, Qwen3 ASR, VAD, diarization, neural AEC, LocalVQE, and local-first transcription.',
    },
    {
      title: 'ASR Architectures',
      path: '/asr-architectures',
      url: 'https://muesli.works/asr-architectures',
      description: 'A practical guide to common speech-to-text architectures, including CTC, RNN-T, TDT, Conformer encoders, encoder-decoder Transformers, and streaming ASR.',
    },
    {
      title: searchGuides['/nvidia-parakeet-speech-to-text'].label,
      path: '/nvidia-parakeet-speech-to-text',
      url: 'https://muesli.works/nvidia-parakeet-speech-to-text',
      description: searchGuides['/nvidia-parakeet-speech-to-text'].description,
    },
    {
      title: 'Whisper Speech-to-Text',
      path: '/whisper-speech-to-text',
      url: 'https://muesli.works/whisper-speech-to-text',
      description: 'A model guide to OpenAI Whisper speech-to-text, encoder-decoder ASR, multilingual transcription, local inference, and Whisper tradeoffs on Mac.',
    },
    {
      title: 'Medical Dictation for Mac',
      path: '/medical-dictation-mac',
      url: 'https://muesli.works/medical-dictation-mac',
      description: 'Set up MedASR for English medical dictation and MedGemma for local transcript cleanup on Apple Silicon.',
    },
    {
      title: searchGuides['/for-journalists'].label,
      path: '/for-journalists',
      url: 'https://muesli.works/for-journalists',
      description: searchGuides['/for-journalists'].description,
    },
    {
      title: searchGuides['/for-therapists'].label,
      path: '/for-therapists',
      url: 'https://muesli.works/for-therapists',
      description: searchGuides['/for-therapists'].description,
    },
    {
      title: searchGuides['/for-lawyers'].label,
      path: '/for-lawyers',
      url: 'https://muesli.works/for-lawyers',
      description: searchGuides['/for-lawyers'].description,
    },
    {
      title: searchGuides['/local-meeting-transcription-mac'].label,
      path: '/local-meeting-transcription-mac',
      url: 'https://muesli.works/local-meeting-transcription-mac',
      description: searchGuides['/local-meeting-transcription-mac'].description,
    },
    {
      title: 'Bot-Free Meeting Notes',
      path: '/bot-free-meeting-notes',
      url: 'https://muesli.works/bot-free-meeting-notes',
      description: 'A practical guide to AI meeting notes without a bot, using local-first meeting transcription from the Mac already in the call.',
    },
    {
      title: 'Apple Dictation Alternative',
      path: '/apple-dictation-alternative',
      url: 'https://muesli.works/apple-dictation-alternative',
      description: 'Use muesli to dictate offline and recover drafts on your Mac. You can also dictate, record meetings and use Chat on Windows.',
    },
    {
      title: searchGuides['/granola-alternative'].label,
      path: '/granola-alternative',
      url: 'https://muesli.works/granola-alternative',
      description: searchGuides['/granola-alternative'].description,
    },
    {
      title: 'Littlebird alternative', path: '/littlebird-alternative', url: 'https://muesli.works/littlebird-alternative/',
      description: littlebirdComparison.description,
    },
    {
      title: 'Coast Local alternative', path: '/coast-local-alternative', url: 'https://muesli.works/coast-local-alternative/',
      description: coastLocalComparison.description,
    },
    {
      title: 'Screenpipe alternative', path: '/screenpipe-alternative', url: 'https://muesli.works/screenpipe-alternative/',
      description: screenpipeComparison.description,
    },
    {
      title: 'Granola vs muesli',
      path: '/granola-vs-muesli',
      url: 'https://muesli.works/granola-vs-muesli',
      description: 'Compare Granola and muesli for meeting notes on Mac and Windows. See where transcripts live, how to search past calls and what you can export.',
    },
    {
      title: 'Superwhisper Alternative',
      path: '/superwhisper-alternative',
      url: 'https://muesli.works/superwhisper-alternative',
      description: 'Compare free offline dictation and meeting notes on Mac and Windows. See which speech models you can use and how to set up muesli on your computer.',
    },
    {
      title: searchGuides['/wispr-flow-alternative'].label,
      path: '/wispr-flow-alternative',
      url: 'https://muesli.works/wispr-flow-alternative',
      description: searchGuides['/wispr-flow-alternative'].description,
    },
    {
      title: 'Otter.ai Alternative',
      path: '/otter-ai-alternative',
      url: 'https://muesli.works/otter-ai-alternative',
      description: 'Transcribe meetings on your Mac or Windows PC without a bot. Keep a local copy and ask muesli Chat about a decision from a past call.',
    },
    {
      title: 'Fireflies.ai Alternative',
      path: '/fireflies-ai-alternative',
      url: 'https://muesli.works/fireflies-ai-alternative',
      description: 'Record calls on Mac and Windows without a bot. Search your local transcripts and ask muesli Chat what a customer requested.',
    },
  ],
  routes: {
    ...Object.fromEntries(Object.entries(newFeatures).map(([path, page]) => [path, { title: page.meta, canonical: `https://muesli.works${path}`, description: page.description, ...(page.ogImage ? { ogImage: page.ogImage, ogImageAlt: page.ogImageAlt, ogImageWidth: 1200, ogImageHeight: 630 } : {}) }])),
    '/brand': {
      title: 'muesli brand assets: logos, wordmarks, and social images',
      description: 'Download official muesli logos, black and white variants, wordmarks, and Open Graph images. Includes an asset index with direct URLs for AI agents.',
      canonical: 'https://muesli.works/brand',
      ogImage: 'https://muesli.works/og-muesli.jpg?v=nunito-20261107',
      ogImageAlt: 'muesli local dictation and meeting transcription for Mac',
    },
    ...Object.fromEntries(articlePosts.map(post => [post.path, {
      title: post.seoTitle || (post.title.endsWith('muesli') ? post.title : `${post.title} · muesli`), description: post.description,
      canonical: `https://muesli.works${post.path}/`,
      ogType: 'article', ogTitle: post.title, ogDescription: post.description,
      ogImage: `https://muesli.works${post.image}`, ogImageAlt: post.imageAlt,
      ogImageWidth: post.imageWidth, ogImageHeight: post.imageHeight,
      animatedPreview: post.animatedPreview,
      videoPreview: post.videoPreview,
      author: 'muesli', publishedTime: post.date, modifiedTime: post.modifiedDate || post.date,
      articleSection: post.category,
    }])),
    ...Object.fromEntries(Object.entries(docsPages).map(([path, page]) => [path, {
      title: `${page.title} | muesli Docs`,
      description: page.description,
      canonical: `https://muesli.works${path}/`,
    }])),
    '/': {
      title: 'muesli - open-source Mac dictation and local speech-to-text',
      canonical: 'https://muesli.works/',
      description: 'muesli is an open-source Mac app for local speech-to-text, dictation, and meeting transcription on Apple Silicon with Parakeet and Whisper.',
      ogDescription: 'Local speech-to-text, AI dictation, and meeting transcription for Mac. Run ASR on-device with Parakeet, Whisper, and Apple Silicon.',
    },
    '/windows': {
      title: 'muesli for Windows | Free dictation, meeting notes and chat',
      canonical: windowsProduct.url,
      description: 'Dictate in Windows apps, transcribe calls without a meeting bot and chat with your notes. Get muesli for x64 PCs from the Microsoft Store.',
      ...windowsPreview,
    },
    '/blog': {
      title: 'muesli field notes: local speech-to-text, dictation, and privacy',
      canonical: 'https://muesli.works/blog',
      description: 'muesli field notes on local speech-to-text, Mac dictation, meeting transcription, privacy, ASR model architecture, and practical comparisons.',
      ogDescription: 'Practical writing on local ASR, Mac dictation, private meeting notes, and the tools that shape how speech becomes text.',
    },
    '/windows/privacy': {
      title: 'Privacy Policy · muesli for Windows',
      canonical: windowsProduct.url + '/privacy',
      description: 'How muesli for Windows stores recordings, transcripts and chats, what providers receive, how to turn off analytics and how to delete your library.',
      ...windowsPreview,
    },
    '/windows/terms': {
      title: 'Terms of Service · muesli for Windows',
      canonical: windowsProduct.url + '/terms',
      description: 'Terms for muesli for Windows, including recording permissions, backups, AI output, third-party services, warranties and limits on liability.',
      ...windowsPreview,
    },
    '/privacy': {
      title: 'Privacy Policy · muesli',
      canonical: 'https://muesli.works/privacy',
      description: 'Privacy policy for muesli on macOS and iOS, including local transcription, optional iCloud sync, keyboard handoff, summaries, and analytics.',
    },
    '/terms': {
      title: 'Terms of Service · muesli',
      canonical: 'https://muesli.works/terms',
      description: 'Terms of Service for muesli on macOS and iOS, including local models, recordings, optional providers, iCloud, and platform services.',
    },
    '/ios': {
      title: 'muesli for iPhone | Private voice notes and local transcription',
      canonical: 'https://muesli.works/ios',
      description: 'muesli is a private, local-first speech-to-text app for iPhone. Record voice notes and meetings, transcribe on device, and dictate into other apps with the muesli keyboard.',
      ogDescription: 'Private voice notes, in-person meeting transcription, and dictation across iPhone apps with local speech-to-text.',
    },
    '/help/ios': {
      title: 'muesli for iPhone help and support',
      canonical: 'https://muesli.works/help/ios',
      description: 'Set up and troubleshoot muesli for iPhone, including microphone access, local models, offline transcription, meetings, keyboard Full Access, iCloud sync, and summaries.',
    },
    '/on-device-dictation': {
      title: 'On-device dictation for Mac · muesli',
      canonical: 'https://muesli.works/on-device-dictation',
      description: 'muesli is an open-source Mac dictation app and private cloud dictation alternative that runs speech-to-text locally on Apple Silicon.',
    },
    '/mac-dictation-app': {
      title: 'Mac dictation app for local speech-to-text · muesli',
      canonical: 'https://muesli.works/mac-dictation-app',
      description: 'A practical guide to choosing a Mac dictation app for local speech-to-text, offline models such as Parakeet and Whisper, and private voice typing on Apple Silicon.',
    },
    '/best-dictation-apps-mac': {
      title: 'Best dictation apps for Mac in 2026 · muesli',
      canonical: 'https://muesli.works/best-dictation-apps-mac',
      description: 'A practical 2026 comparison of the best dictation apps for Mac and macOS, including local-first voice-to-text, offline speech models, Apple Dictation, Superwhisper, Wispr Flow, VoiceInk, and muesli.',
    },
    '/best-offline-dictation-apps-mac': {
      title: searchGuides['/best-offline-dictation-apps-mac'].title,
      canonical: 'https://muesli.works/best-offline-dictation-apps-mac',
      description: searchGuides['/best-offline-dictation-apps-mac'].description,
    },
    '/offline-dictation-mac': {
      title: 'Offline dictation for Mac · muesli',
      canonical: 'https://muesli.works/offline-dictation-mac',
      description: 'Offline dictation on Mac with local speech-to-text models such as Parakeet and Whisper, built for people who do not want everyday voice typing to start with a cloud upload.',
    },
    '/apple-neural-engine-speech-to-text-mac': {
      title: 'Apple Neural Engine speech-to-text on Mac · muesli',
      canonical: 'https://muesli.works/apple-neural-engine-speech-to-text-mac',
      description: 'How Apple Neural Engine speech-to-text works on Mac with CoreML, local ASR models such as Parakeet and Whisper, and muesli’s local-first dictation workflow on Apple Silicon.',
    },
    '/local-speech-to-text-glossary': {
      title: 'Local speech-to-text glossary for Mac · muesli',
      canonical: 'https://muesli.works/local-speech-to-text-glossary',
      description: 'A technical glossary for local speech-to-text on Mac, including ASR versus speech-to-text, CoreML, Apple Neural Engine, Parakeet, Whisper, Qwen3 ASR, VAD, diarization, neural AEC, LocalVQE, and local-first transcription.',
    },
    '/asr-architectures': {
      title: 'Common speech-to-text architectures · muesli',
      canonical: 'https://muesli.works/asr-architectures',
      description: 'Common speech-to-text architectures explained: CTC, RNN-T, TDT, Conformer encoders, encoder-decoder Transformers, streaming ASR, and how model shape changes local transcription.',
    },
    '/nvidia-parakeet-speech-to-text': {
      title: searchGuides['/nvidia-parakeet-speech-to-text'].title,
      canonical: 'https://muesli.works/nvidia-parakeet-speech-to-text',
      description: searchGuides['/nvidia-parakeet-speech-to-text'].description,
    },
    '/whisper-speech-to-text': {
      title: 'OpenAI Whisper speech-to-text guide · muesli',
      canonical: 'https://muesli.works/whisper-speech-to-text',
      description: 'OpenAI Whisper speech-to-text explained: encoder-decoder ASR, multilingual transcription, local inference on Mac, and when Whisper is the right model choice.',
    },
    '/medical-dictation-mac': {
      title: 'Medical dictation for Mac and healthcare transcription · muesli',
      canonical: 'https://muesli.works/medical-dictation-mac',
      description: 'Dictate English medical notes on your Mac with MedASR and clean up the draft locally with MedGemma 2 E4B. Compare this workflow with clinical scribes.',
    },
    '/for-journalists': {
      title: searchGuides['/for-journalists'].title,
      canonical: 'https://muesli.works/for-journalists',
      description: searchGuides['/for-journalists'].description,
      ogType: 'article',
      ogImage: 'https://muesli.works/images/og/interview-transcription-mac.jpg',
      ogImageAlt: 'muesli. Interview transcription. Offline on your Mac. A reporter’s notebook and camera overlook a ferry crossing the bay.',
    },
    '/for-therapists': {
      title: searchGuides['/for-therapists'].title,
      canonical: 'https://muesli.works/for-therapists',
      description: searchGuides['/for-therapists'].description,
      ogType: 'article',
      ogImage: 'https://muesli.works/images/og/therapy-dictation-mac.jpg',
      ogImageAlt: 'muesli. Dictation for therapists. No session recording needed. A therapist speaking into her Mac in an empty office.',
    },
    '/for-lawyers': {
      title: searchGuides['/for-lawyers'].title,
      canonical: 'https://muesli.works/for-lawyers',
      description: searchGuides['/for-lawyers'].description,
      ogImage: 'https://muesli.works/images/og/legal-dictation-mac.jpg',
      ogImageAlt: `muesli: Legal dictation on Mac. ${searchGuides['/for-lawyers'].imageAlt}`,
    },
    '/local-meeting-transcription-mac': {
      title: searchGuides['/local-meeting-transcription-mac'].title,
      canonical: 'https://muesli.works/local-meeting-transcription-mac',
      description: searchGuides['/local-meeting-transcription-mac'].description,
    },
    '/bot-free-meeting-notes': {
      title: 'Bot-free meeting notes for Mac · muesli',
      canonical: 'https://muesli.works/bot-free-meeting-notes',
      description: 'AI meeting notes without sending a bot into Zoom, Google Meet, or Teams. muesli records mic and system audio from the Mac already in the call, then transcribes locally.',
    },
    '/apple-dictation-alternative': {
      title: 'Apple Dictation alternative for Mac · muesli',
      canonical: 'https://muesli.works/apple-dictation-alternative',
      description: 'Use muesli to dictate offline and recover drafts on your Mac. You can also dictate, record meetings and use Chat on Windows.',
    },
    '/granola-alternative': {
      ...desktopComparison,
      title: searchGuides['/granola-alternative'].title,
      canonical: 'https://muesli.works/granola-alternative',
      description: searchGuides['/granola-alternative'].description,
    },
    '/littlebird-alternative': {
      title: 'Littlebird alternative for Mac: local screen history and meeting notes | muesli',
      canonical: 'https://muesli.works/littlebird-alternative/',
      description: littlebirdComparison.description,
      ogType: 'article',
      ogImage: `https://muesli.works${littlebirdComparison.image}`,
      ogImageAlt: littlebirdComparison.imageAlt,
    },
    '/coast-local-alternative': {
      title: 'Coast Local alternative for Mac: screen memory and Vidshots | muesli',
      canonical: 'https://muesli.works/coast-local-alternative/',
      description: coastLocalComparison.description,
      ogType: 'article',
      ogImage: `https://muesli.works${coastLocalComparison.image}`,
      ogImageAlt: coastLocalComparison.imageAlt,
    },
    '/screenpipe-alternative': {
      title: 'Screenpipe alternative for Mac: local screen history | muesli',
      canonical: 'https://muesli.works/screenpipe-alternative/',
      description: screenpipeComparison.description,
      ogType: 'article',
      ogImage: `https://muesli.works${screenpipeComparison.image}`,
      ogImageAlt: screenpipeComparison.imageAlt,
    },
    '/granola-vs-muesli': {
      ...desktopComparison,
      title: 'Granola vs muesli for Mac and Windows',
      canonical: 'https://muesli.works/granola-vs-muesli',
      description: 'Compare Granola and muesli for meeting notes on Mac and Windows. See where transcripts live, how to search past calls and what you can export.',
    },
    '/superwhisper-alternative': {
      ...desktopComparison,
      title: 'Free Superwhisper alternative for Mac and Windows | muesli',
      canonical: 'https://muesli.works/superwhisper-alternative',
      description: 'Compare free offline dictation and meeting notes on Mac and Windows. See which speech models you can use and how to set up muesli on your computer.',
    },
    '/wispr-flow-alternative': {
      ...desktopComparison,
      title: searchGuides['/wispr-flow-alternative'].title,
      canonical: 'https://muesli.works/wispr-flow-alternative',
      description: searchGuides['/wispr-flow-alternative'].description,
    },
    '/otter-ai-alternative': {
      ...desktopComparison,
      title: 'Otter.ai alternative for Mac and Windows | muesli',
      canonical: 'https://muesli.works/otter-ai-alternative',
      description: 'Transcribe meetings on your Mac or Windows PC without a bot. Keep a local copy and ask muesli Chat about a decision from a past call.',
    },
    '/fireflies-ai-alternative': {
      ...desktopComparison,
      title: 'Fireflies.ai alternative for Mac and Windows | muesli',
      canonical: 'https://muesli.works/fireflies-ai-alternative',
      description: 'Record calls on Mac and Windows without a bot. Search your local transcripts and ask muesli Chat what a customer requested.',
    },
    '/meeting-notes': {
      title: 'AI meeting notes without a bot · muesli',
      canonical: 'https://muesli.works/meeting-notes',
      description: 'muesli captures private meeting notes on Mac without a meeting bot. Local transcription runs on-device, with optional AI summaries and exports.',
    },
    '/local-first-ai': {
      title: 'Local-first AI for Mac · muesli',
      canonical: 'https://muesli.works/local-first-ai',
      description: 'muesli is a local-first AI Mac app for private dictation and meeting transcription, with on-device speech-to-text and open-source design.',
    },
    '/help': {
      title: 'Help and troubleshooting · muesli',
      canonical: 'https://muesli.works/help',
      description: 'Troubleshooting help for muesli permissions, paste behavior, hotkeys, meeting audio, calendar events, and macOS setup.',
    },
    '/changelog': {
      title: 'Changelog · muesli',
      canonical: 'https://muesli.works/changelog',
      description: 'Stable muesli release information, public GitHub releases, and download links for the local-first macOS dictation app.',
    },
  },
};

export const sameAsLinks = [
  siteData.repositoryUrl,
  siteData.xUrl,
  siteData.linkedinUrl,
  siteData.youtubeUrl,
];

export const supportFaqItems = [
  {
    question: 'App won\'t open?',
    answer: 'If macOS says muesli is damaged, open System Settings > Privacy & Security, scroll down, and click Open Anyway. If that still does not clear it, run the command below.',
    command: 'sudo xattr -cr /Applications/Muesli.app',
  },
  {
    question: 'Why isn\'t my transcription pasting into the input box?',
    answer: 'Usually this means Accessibility access is missing, stale, or attached to the wrong copy of muesli. Open System Settings > Privacy & Security > Accessibility, make sure muesli is enabled, then quit and reopen it from /Applications. If it still fails, remove muesli from Accessibility, add it back, and relaunch.',
  },
  {
    question: 'Why doesn\'t the hotkey start dictation?',
    answer: 'The global hotkey depends on Input Monitoring. Open System Settings > Privacy & Security > Input Monitoring, confirm muesli is allowed, then relaunch the app from /Applications. If you changed the shortcut in Settings, make sure you are using the configured key instead of assuming the default.',
  },
  {
    question: 'Why did muesli stop working after an update or reinstall?',
    answer: 'macOS permissions are tied to a specific installed app path and signature. If you launch muesli from Downloads, Desktop, or an older duplicate copy, paste and hotkey permissions can silently stop working. Keep one copy in /Applications, delete duplicates, then re-grant Accessibility and Input Monitoring if needed.',
  },
  {
    question: 'Why is meeting recording failing or missing system audio?',
    answer: 'muesli needs Screen Recording or Screen & System Audio Recording permission for meeting capture. Open System Settings > Privacy & Security, enable muesli under the relevant recording pane, then relaunch. If microphone transcription works but meeting capture does not, this is usually the missing permission.',
  },
  {
    question: 'Why isn\'t muesli showing upcoming meetings?',
    answer: 'Upcoming meetings come from local macOS Calendar access, Google Calendar, or both. If the list is empty, first check Calendar permission. If you rely on Google Calendar, reconnect it in Settings and wait for the next refresh. If you use both, muesli deduplicates matching events, so you should still only see one entry per meeting.',
  },
];

export const changelogLinks = [
  {
    title: 'GitHub Releases',
    url: siteData.releasesUrl,
    body: 'The canonical release history for stable muesli builds, release notes, and downloadable DMGs.',
  },
  {
    title: 'Latest Stable Release',
    url: siteData.latestReleaseUrl,
    body: 'The newest public production build for macOS.',
  },
  {
    title: 'Source Repository',
    url: siteData.repositoryUrl,
    body: 'The open-source codebase behind the macOS app.',
  },
];
