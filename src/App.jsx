import { littlebirdComparison } from './littlebirdComparison.js';
import { coastLocalComparison } from './coastLocalComparison.js';
import { screenpipeComparison } from './screenpipeComparison.js';
import { BrandPage } from './BrandPage.jsx';
import { FeatureTour } from './FeatureTour.jsx';
import { ProductMenu, HomepageFeatures, FeaturePage, CoreFeatureVisual } from './featureShowcase.jsx';
import { featureRoutes, newFeatures } from './featureData.js';
import { granolaComparison, superwhisperComparison, muesliSources, reviewed } from './evidenceComparisons.js';
import githubStats from './githubStats.json';
import releaseSnapshot from './releaseSnapshot.json';
import { articlePosts } from './articlePosts.js';
import React, { useEffect, useRef, useState } from 'react';
import {
  AudioWaveform,
  ArrowLeft,
  ArrowRight,
  BotOff,
  BookOpen,
  Check,
  CalendarDays,
  ChevronDown,
  Clipboard,
  ClipboardCheck,
  CloudOff,
  Cloud,
  Cpu,
  Database,
  Download,
  FileText,
  Github,
  HardDrive,
  Link2,
  Keyboard,
  LockKeyhole,
  MessageCircle,
  Mic2,
  MousePointer2,
  Share2,
  ShieldCheck,
  Sparkles,
  Smartphone,
  Star,
  Tag,
  Zap,
} from 'lucide-react';
import './styles.css';
import './featureShowcase.css';
import { WindowsDownload, WindowsDemo, WindowsProductMenu, PlatformsMenu } from './PlatformLanding.jsx';
import { windowsProduct, windowsFaq } from './platform.js';
import windowsStyles from './platformLanding.css?url';
import { windowsLegalPages } from './windowsLegal.js';
import DocsPage, { AgentFeature, CodeBlock } from './DocsPage.jsx';
import { docsPages, docsRoutes } from './docsContent.js';
import { searchGuides, searchGuideSources } from './searchGuides.js';
import iconUrl from '../docs/icon.png';
import zoomUrl from '../assets/zoom-app.png';
import meetUrl from '../assets/Google_Meet_icon_(2020).svg.png';
import teamsUrl from '../assets/Microsoft_Office_Teams_(2025–present).svg.png';
import slackUrl from '../assets/Slack_icon_2019.svg.png';
import nvidiaUrl from '../assets/Nvidia_logo.svg.png';
import openAiUrl from '../assets/OpenAI_Logo.svg.png';
import cohereUrl from '../assets/cohere.png';
import qwenUrl from '../assets/Qwen_logo.svg.png';
import presidioHeroBgUrl from './assets/presidio-laptop-hero-bg.png';
import solarpunkBgUrl from './assets/solarpunk-speech-workspace.png';
import solarpunkDictationUrl from './assets/solarpunk-greenhouse-dictation.png';
import legalDictationUrl from './assets/solarpunk-legal-dictation.webp';
import therapistOfficeUrl from './assets/therapist-office.webp';
import reporterFerryUrl from './assets/reporter-ferry.webp';
import solarpunkMeetingNotesUrl from './assets/solarpunk-meeting-notes.png';
import solarpunkLocalFirstUrl from './assets/solarpunk-local-first.png';
import solarpunkParkSpeechLawnUrl from './assets/solarpunk-park-speech-lawn.png';
import solarpunkBestDictationAppsMacUrl from './assets/solarpunk-best-dictation-apps-mac.webp';
import solarpunkOfflineDictationUrl from './assets/solarpunk-offline-dictation.webp';
import solarpunkAppleNeuralEngineSpeechUrl from './assets/solarpunk-apple-neural-engine-speech.webp';
import solarpunkLocalSpeechGlossaryUrl from './assets/solarpunk-local-speech-glossary.webp';
import solarpunkLocalMeetingTranscriptionUrl from './assets/solarpunk-local-meeting-transcription.webp';
import solarpunkGranolaAlternativeUrl from './assets/solarpunk-granola-alternative.webp';
import solarpunkGranolaVsMuesliUrl from './assets/solarpunk-granola-vs-muesli.webp';
import solarpunkWisprFlowAlternativeUrl from './assets/solarpunk-wispr-flow-alternative.webp';
import solarpunkOtterAiAlternativeUrl from './assets/solarpunk-otter-ai-alternative.webp';
import solarpunkFirefliesAiAlternativeUrl from './assets/solarpunk-fireflies-ai-alternative.webp';
import solarpunkMedicalDictationMacUrl from './assets/solarpunk-medical-dictation-mac.png';
import asrArchitecturesHeaderUrl from './assets/asr-architectures-header.webp';
import nvidiaParakeetSpeechToTextHeaderUrl from './assets/nvidia-parakeet-speech-to-text-header.webp';
import whisperSpeechToTextHeaderUrl from './assets/whisper-speech-to-text-header.webp';
import dutchWhisperUrl from './assets/historical-whispers/dutch-whisper.webp';
import renaissanceWhisperUrl from './assets/historical-whispers/renaissance-whisper.webp';
import impressionistWhisperUrl from './assets/historical-whispers/impressionist-whisper.webp';
import edoWhisperUrl from './assets/historical-whispers/edo-whisper.webp';
import iosLiveVoiceNoteUrl from './assets/ios/live-voice-note.png';
import iosLiveMeetingUrl from './assets/ios/live-meeting.png';
import iosKeyboardUrl from './assets/ios/muesli-keyboard.png';
import iosLocalControlUrl from './assets/ios/local-control.png';
import iosDictionaryUrl from './assets/ios/personal-dictionary.png';
import iosVoiceNotesHomeUrl from './assets/ios/voice-notes-home.png';
import spotifyLogoSvg from './assets/company-wordmarks/spotify.svg?raw';
import atlassianLogoSvg from './assets/company-wordmarks/atlassian.svg?raw';
import goldmanSachsLogoSvg from './assets/company-wordmarks/goldmansachs.svg?raw';
import deliveryHeroLogoSvg from './assets/company-wordmarks/deliveryhero.svg?raw';
import automatticLogoSvg from './assets/company-wordmarks/automattic.svg?raw';
import wordpressLogoSvg from './assets/company-wordmarks/wordpress.svg?raw';
import hubspotLogoSvg from './assets/company-wordmarks/hubspot.svg?raw';
import googleLogoSvg from './assets/company-wordmarks/google.svg?raw';
import accelLogoSvg from './assets/company-wordmarks/accel.svg?raw';
import bcgLogoSvg from './assets/company-wordmarks/bcg.svg?raw';
import blinkitLogoSvg from './assets/company-wordmarks/blinkit.svg?raw';
import kalaariLogoUrl from './assets/company-wordmarks/kalaari.png';
import datadogLogoUrl from './assets/company-wordmarks/datadog.png';
import razorpayLogoUrl from './assets/company-wordmarks/razorpay.png';
import nvidiaWordmarkUrl from './assets/company-wordmarks/nvidia.png';
import lightspeedLogoUrl from './assets/company-wordmarks/lightspeed.png';
import { changelogLinks, sameAsLinks, siteData, supportFaqItems } from './siteData.js';

const downloadUrl = '/download/';
const brewCommand = siteData.homebrewCommand;
const githubReleasesUrl = siteData.releasesUrl;
const githubReleasesApiUrl = 'https://api.github.com/repos/Muesli-HQ/muesli/releases';

function formatStars(count) {
  if (count == null) return 'Stars';
  if (count >= 1000) return `${(count / 1000).toFixed(1).replace('.0', '')}k`;
  return count.toLocaleString();
}

function formatReleaseDate(value) {
  if (!value) return 'Recently';
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

function formatBlogDate(value) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${value}T12:00:00`));
}

function cleanReleaseText(value) {
  return value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/[_*]/g, '')
    .replace(/<[^>]+>/g, '')
    .trim();
}

function parseReleaseBody(body = '') {
  const lines = body.split('\n');
  const sections = [];
  let current = null;
  let summary = '';

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) return;

    const headingMatch = line.match(/^#{2,4}\s+(.+)$/);
    if (headingMatch) {
      const title = cleanReleaseText(headingMatch[1]);
      if (/^muesli(?:preprod)?\s+\d/i.test(title)) return;
      if (/^install$/i.test(title)) {
        current = null;
        return;
      }

      current = { title, bullets: [], paragraphs: [] };
      sections.push(current);
      return;
    }

    const bulletMatch = line.match(/^[-*]\s+(.+)$/) || line.match(/^\d+\.\s+(.+)$/);
    if (bulletMatch) {
      if (!current) {
        current = { title: 'Notes', bullets: [], paragraphs: [] };
        sections.push(current);
      }
      current.bullets.push(cleanReleaseText(bulletMatch[1]));
      return;
    }

    if (!line.startsWith('#')) {
      if (current) current.paragraphs.push(cleanReleaseText(line));
      else if (!summary) summary = cleanReleaseText(line);
    }
  });

  return {
    summary,
    sections: sections
      .map((section) => ({
        ...section,
        bullets: section.bullets.filter(Boolean),
      }))
      .filter((section) => section.bullets.length > 0 || section.paragraphs.length > 0),
  };
}

function normalizeRelease(release) {
  const parsed = parseReleaseBody(release.body);
  const dmgAsset = release.assets?.find((asset) => asset.name?.toLowerCase().endsWith('.dmg'));

  return {
    id: release.id,
    title: release.name || release.tag_name,
    tag: release.tag_name,
    date: formatReleaseDate(release.published_at),
    isPrerelease: release.prerelease,
    htmlUrl: release.html_url,
    downloadUrl: dmgAsset?.browser_download_url,
    summary: parsed.summary,
    sections: parsed.sections,
  };
}

function useStableReleases() {
  const [releases, setReleases] = useState([]);
  const [releaseStatus, setReleaseStatus] = useState('loading');

  useEffect(() => {
    let isMounted = true;

    async function loadReleases() {
      try {
        const collected = [];

        for (let page = 1; page <= 5; page += 1) {
          const response = await fetch(`${githubReleasesApiUrl}?per_page=100&page=${page}`, {
            headers: { Accept: 'application/vnd.github+json' },
          });

          if (!response.ok) throw new Error('Unable to load releases');

          const pageItems = await response.json();
          collected.push(...pageItems);
          if (pageItems.length < 100) break;
        }

        if (!isMounted) return;

        setReleases(
          collected
            .filter((release) => !release.draft && !release.prerelease && !/alpha|preprod|pre-release|prerelease/i.test(`${release.tag_name} ${release.name}`))
            .map(normalizeRelease)
        );
        setReleaseStatus('ready');
      } catch {
        if (!isMounted) return;
        setReleaseStatus('error');
      }
    }

    loadReleases();

    return () => {
      isMounted = false;
    };
  }, []);

  return { releases, releaseStatus };
}

function ReleaseFeed({ releases, releaseStatus, maxVisible = 3 }) {
  const visibleReleases = releases.slice(0, maxVisible);
  const latestRelease = visibleReleases[0];
  const olderReleaseCount = Math.max(releases.length - visibleReleases.length, 0);

  if (releaseStatus === 'loading') {
    return (
      <div className="changelog-shell changelog-loading" aria-live="polite">
        <span />
        <strong>Loading releases from GitHub...</strong>
        <p>Fetching the current release history for Muesli-HQ/muesli.</p>
      </div>
    );
  }

  if (releaseStatus === 'error') {
    return (
      <div className="changelog-shell changelog-error">
        <strong>Couldn’t load the release feed.</strong>
        <p>GitHub may be rate-limiting this browser. The canonical changelog is still available on GitHub.</p>
        <a href={githubReleasesUrl} target="_blank" rel="noreferrer">Open GitHub Releases</a>
      </div>
    );
  }

  if (!latestRelease) {
    return (
      <div className="changelog-shell changelog-error">
        <strong>No stable releases found.</strong>
        <p>The canonical changelog is available on GitHub Releases.</p>
        <a href={githubReleasesUrl} target="_blank" rel="noreferrer">Open GitHub Releases</a>
      </div>
    );
  }

  return (
    <div className="changelog-grid">
      <article className="latest-release">
        <div className="release-meta">
          <span>Latest stable</span>
          <b>{latestRelease.date}</b>
        </div>
        <h3>{latestRelease.title}</h3>
        {latestRelease.summary && <p>{latestRelease.summary}</p>}
        {latestRelease.sections[0]?.bullets?.length > 0 && (
          <ul>
            {latestRelease.sections[0].bullets.slice(0, 4).map((item, itemIndex) => (
              <li key={`${latestRelease.id}-latest-${itemIndex}`}>{item}</li>
            ))}
          </ul>
        )}
        <div className="release-actions">
          <a href={latestRelease.htmlUrl} target="_blank" rel="noreferrer">Release notes</a>
          {latestRelease.downloadUrl && (
            <a href={latestRelease.downloadUrl}>Download DMG</a>
          )}
        </div>
      </article>

      <div className="release-timeline" aria-label="GitHub release history">
        <div className="timeline-topline">
          <span>Latest {visibleReleases.length} releases</span>
          <a href={githubReleasesUrl} target="_blank" rel="noreferrer">View on GitHub</a>
        </div>
        {visibleReleases.map((release, index) => (
          <details className="release-item" key={release.id} open={index === 0}>
            <summary>
              <span className="release-dot" />
              <span className="release-title">
                <strong>{release.title}</strong>
                <small>{release.date}</small>
              </span>
              <span className="release-badge">stable</span>
            </summary>
            <div className="release-body">
              {release.summary && <p>{release.summary}</p>}
              {release.sections.length > 0 ? (
                release.sections.map((section, sectionIndex) => (
                  <div className="release-section" key={`${release.id}-${section.title}-${sectionIndex}`}>
                    <h4>{section.title}</h4>
                    {section.bullets.length > 0 && <ul>
                      {section.bullets.map((item, itemIndex) => (
                        <li key={`${release.id}-${sectionIndex}-${itemIndex}`}>{item}</li>
                      ))}
                    </ul>}
                    {section.paragraphs.map((paragraph, paragraphIndex) => <p key={`${release.id}-${sectionIndex}-p-${paragraphIndex}`}>{paragraph}</p>)}
                  </div>
                ))
              ) : (
                <p>GitHub release notes are available for this build.</p>
              )}
              <a className="release-link" href={release.htmlUrl} target="_blank" rel="noreferrer">
                Open full release
              </a>
            </div>
          </details>
        ))}
        {olderReleaseCount > 0 && (
          <a className="older-releases-link" href={githubReleasesUrl} target="_blank" rel="noreferrer">
            <span>{olderReleaseCount} older stable releases</span>
            <strong>Open GitHub Releases</strong>
          </a>
        )}
      </div>
    </div>
  );
}

const featureRows = [
  {
    icon: Mic2,
    title: 'Dictate anywhere on your Mac',
    body: 'Press a hotkey, speak naturally, and muesli pastes clean text into the app you are already using.',
    dictationPill: true,
    href: '/on-device-dictation/',
    linkLabel: 'Explore on-device dictation',
  },
  {
    icon: CalendarDays,
    title: 'Meeting notes without a bot',
    body: 'Capture meetings from your own computer audio, then keep the transcript local and easy to revisit.',
    meetingLogos: true,
    href: '/meeting-notes/',
    linkLabel: 'Explore local meeting notes',
  },
  {
    icon: CloudOff,
    title: 'Local-first by design',
    body: 'Open-source, built for Apple Silicon, and ready for the speech models you already trust.',
    logos: true,
    href: '/local-first-ai/',
    linkLabel: 'Explore local-first AI',
  },
];

const windowsFeatureRows = [
  {
    icon: Mic2,
    title: 'Dictate anywhere on Windows',
    body: 'Click in an email, a chat or a document. Hold F8 and say what you want to type.',
    dictationPill: true,
    href: '#dictation',
    linkLabel: 'See dictation on Windows',
  },
  {
    icon: CalendarDays,
    title: 'Meeting notes without a bot',
    body: 'Record your mic and PC audio together. Keep the transcript on your computer.',
    meetingLogos: true,
    href: '#meeting-notes',
    linkLabel: 'See meeting notes',
  },
  {
    icon: MessageCircle,
    title: 'Chat with your notes',
    body: 'Ask a question about a past call. muesli looks through your saved conversations for the answer.',
    prompt: 'Who’s bringing the sketchbooks?',
    href: '#chat',
    linkLabel: 'See the answer in Chat',
  },
];

const providerLogos = [
  { src: nvidiaUrl, alt: 'NVIDIA' },
  { src: openAiUrl, alt: 'OpenAI' },
  { src: cohereUrl, alt: 'Cohere' },
  { src: qwenUrl, alt: 'Qwen' },
];

const meetingLogos = [
  { src: zoomUrl, alt: 'Zoom' },
  { src: meetUrl, alt: 'Google Meet' },
  { src: teamsUrl, alt: 'Microsoft Teams' },
  { src: slackUrl, alt: 'Slack' },
];

const userLogos = [
  { name: 'Spotify', svg: spotifyLogoSvg },
  { name: 'Atlassian', svg: atlassianLogoSvg },
  { name: 'Goldman Sachs', svg: goldmanSachsLogoSvg },
  { name: 'Datadog', img: datadogLogoUrl },
  { name: 'NVIDIA', img: nvidiaWordmarkUrl },
  { name: 'Blinkit', svg: blinkitLogoSvg },
  { name: 'Razorpay', img: razorpayLogoUrl },
  { name: 'BCG', svg: bcgLogoSvg },
  { name: 'Kalaari Capital', img: kalaariLogoUrl },
  { name: 'Accel', svg: accelLogoSvg },
  { name: 'Lightspeed', img: lightspeedLogoUrl },
  { name: 'Delivery Hero', svg: deliveryHeroLogoSvg },
  { name: 'Automattic', svg: automatticLogoSvg },
  { name: 'WordPress', svg: wordpressLogoSvg },
  { name: 'HubSpot', svg: hubspotLogoSvg },
  { name: 'Google', svg: googleLogoSvg },
];

const trustItems = [
  { icon: BotOff, text: 'No meeting bot joins your calls' },
  { icon: LockKeyhole, text: 'Transcripts stay close to your machine' },
  { icon: Keyboard, text: 'One hotkey for thought-to-text' },
  { icon: Github, text: 'Open-source and inspectable' },
];

const dictationSteps = [
  {
    icon: Keyboard,
    title: 'Hold your hotkey',
    body: 'Use a modifier key such as Right Command when you want to dictate. Speak in the app you were already using.',
  },
  {
    icon: Cpu,
    title: 'Transcribe on Apple Silicon',
    body: 'muesli runs speech recognition locally through CoreML, Metal, and the Apple Neural Engine. Parakeet is built for fast everyday dictation.',
  },
  {
    icon: MousePointer2,
    title: 'Paste where your cursor is',
    body: 'When you release the hotkey, muesli pastes the cleaned text into the active text field instead of making you copy from a separate transcript window.',
  },
];

const dictationNotes = [
  {
    title: 'No cloud speech round trip',
    body: 'After the model is installed, day-to-day dictation does not need a hosted speech-to-text API. Your voice is processed on your Mac, which removes the usual upload, queue, retention, and vendor-account surface from quick dictation.',
  },
  {
    title: 'Less exposed by default',
    body: 'Cloud transcription can be the right tradeoff for some teams, but it adds more places where audio, transcripts, credentials, logs, and third-party access policies have to be trusted. muesli keeps the dictation path narrower.',
  },
  {
    title: 'Open-source and inspectable',
    body: 'muesli is public on GitHub, so the app, model routing, permissions, paste behavior, and local storage choices can be inspected instead of hidden behind a hosted black box.',
  },
];

const dictationModels = [
  ['Parakeet v3', 'Everyday dictation', 'CoreML / Neural Engine', 'Local model'],
  ['Whisper Small', 'Compact multilingual option', 'WhisperKit / CoreML', 'Local model'],
  ['Qwen3 ASR', 'Multilingual option', 'CoreML', 'Check OS requirement'],
];

const dictationAnswerCards = [
  {
    title: 'Open-source Mac dictation app',
    body: 'muesli is a local-first macOS dictation app that turns speech into text on your Mac and pastes it into the app you are already using.',
  },
  {
    title: 'Private alternative to cloud dictation',
    body: 'For normal dictation, speech recognition runs on-device instead of sending audio to a hosted speech-to-text API.',
  },
  {
    title: 'Works where you already type',
    body: 'Use muesli for notes, email, Slack, docs, issue trackers, prompts, and other Mac text fields without moving your writing into a separate editor.',
  },
];

const dictationFaqItems = [
  {
    question: 'Does muesli send dictation audio to a cloud speech API?',
    answer: 'Local dictation processes audio on your Mac. Selecting hosted dictation sends audio to OpenAI or through OpenRouter. Hosted cleanup sends text, and hosted meeting summaries send meeting content to the selected provider. Check each model setting before use.',
  },
  {
    question: 'Is muesli a private alternative to cloud dictation?',
    answer: 'Yes. muesli is designed as a local-first Mac dictation app for people who do not want quick speech-to-text to depend on a hosted transcription service.',
  },
  {
    question: 'Can I use muesli offline?',
    answer: 'After downloading a local speech model, dictation works offline. Select local cleanup or turn cleanup off. Hosted dictation, hosted cleanup and hosted summaries require a connection; downloads, updates and optional sync also use the internet.',
  },
  {
    question: 'Does muesli work in any Mac app?',
    answer: 'muesli pastes dictated text into the active app using macOS accessibility and clipboard behavior, so it is built for notes, email, chat, documents, issue trackers, browser text fields, and other places you already type.',
  },
  {
    question: 'What makes muesli different from Apple Dictation?',
    answer: 'muesli is open-source, model-flexible, and built around a hold-to-talk workflow with local ASR models such as Parakeet, Whisper, and Qwen3 ASR. It also connects dictation with meeting transcription and local-first notes workflows.',
  },
  {
    question: 'What permissions are involved?',
    answer: 'Dictation needs microphone access, input monitoring for the hotkey, and accessibility permission to paste the result. The app guides those permissions during onboarding.',
  },
];

const macDictationUseCases = [
  {
    title: 'Can I dictate notes and drafts on Mac?',
    body: 'Capture rough thinking before it becomes too polished. Dictate into Notes, Obsidian, Notion, Google Docs, or the draft window already open on your Mac.',
  },
  {
    title: 'Can I use speech-to-text for chat and email?',
    body: 'Say the reply out loud, then edit it in place. The point is not to replace writing; it is to get the first version down faster.',
  },
  {
    title: 'Can I dictate issue tickets and AI prompts?',
    body: 'Use speech for bug reports, support replies, Linear tickets, commit notes, research prompts, or any other text field where a blank cursor slows you down.',
  },
];

const macDictationComparisonRows = [
  ['Built-in dictation', 'Convenient and already installed.', 'Less control over the model, workflow, and local-first behavior.'],
  ['Cloud transcription', 'Useful when a hosted model is the right tradeoff.', 'Audio leaves the device before it becomes text.'],
  ['muesli', 'Offline models such as Parakeet and Whisper transcribe everyday speech locally on Apple Silicon.', 'You still need macOS permissions for the hotkey, microphone, and paste.'],
];

const macDictationFaqItems = [
  {
    question: 'What should I look for in a Mac dictation app?',
    answer: 'Look for a fast capture flow, reliable paste behavior, clear macOS permissions, local model support, and an easy way to keep using the apps where you already write.',
  },
  {
    question: 'Can offline models such as Parakeet and Whisper transcribe on a Mac?',
    answer: 'Yes. muesli can run offline speech-to-text models on Apple Silicon. Parakeet is the recommended fast path for short dictation, while Whisper is useful when you prefer that model family or its tradeoffs.',
  },
  {
    question: 'Is local dictation the same as private dictation?',
    answer: 'Local dictation is a stronger privacy default because the audio does not need to start with a cloud upload. You still need to understand app permissions, storage, optional integrations, and any services you choose to connect.',
  },
  {
    question: 'Does muesli replace Apple Dictation?',
    answer: 'muesli is a separate Mac app for people who want an open-source, local-first workflow with model choice, hold-to-talk capture, paste into the current app, and adjacent meeting transcription features.',
  },
  {
    question: 'Does muesli work offline?',
    answer: 'Normal dictation can work offline after the speech model is installed. Downloads, updates, calendar integrations, and optional cloud summarization providers still require network access.',
  },
];

const bestDictationAppsMacRows = [
  ['muesli', 'Local-first Mac dictation with offline models such as Parakeet and Whisper, open-source code, and paste into the current app.', 'Best for Apple Silicon users who want speech-to-text to start on their own Mac instead of renting every spoken draft from the cloud.'],
  ['Apple Dictation', 'Built into macOS and available anywhere the system supports text input.', 'Best when you want the simplest default option and do not need model choice, open-source visibility, or a separate meeting-notes workflow.'],
  ['Superwhisper', 'A polished voice-to-text app with offline and cloud speech recognition, AI formatting, and broad platform support.', 'Best when you want a mature cross-platform dictation product and are comfortable with its app model and pricing.'],
  ['Wispr Flow', 'A fast voice-to-text app focused on turning natural speech into polished writing across apps.', 'Best when you want an opinionated writing assistant and are less focused on keeping the whole dictation stack inspectable.'],
  ['VoiceInk', 'A privacy-focused macOS dictation app with local transcription, AI enhancement, and open-source transparency.', 'Best when you want another local-first Mac option and want to compare workflows before choosing a daily hotkey app.'],
  ['Otter.ai', 'A meeting transcription product that is better known for call notes than everyday Mac voice typing.', 'Best when your primary need is hosted meeting transcription rather than local dictation into Gmail, Docs, Notion, ChatGPT, Slack, or browser fields.'],
];

const bestDictationAppsMacUseCases = [
  {
    title: 'What is the best dictation app for private Mac writing?',
    body: 'Start with local-first options. muesli is designed for people who dictate notes, prompts, emails, issue tickets, and drafts that should not need a cloud speech-to-text request by default.',
  },
  {
    title: 'What is the best Mac dictation app for writing in any app?',
    body: 'Look for a hotkey flow that returns text to the active cursor. The practical test is whether it works in Gmail, Slack, Notion, Google Docs, ChatGPT, Cursor, Linear, and normal browser fields without forcing you into a separate editor.',
  },
  {
    title: 'What is the best dictation app for meetings and calls?',
    body: 'If meetings matter, separate everyday dictation from meeting transcription. muesli handles both workflows from the Mac: quick voice-to-text during the day and local meeting transcripts after calls.',
  },
];

const bestDictationAppsMacFaqItems = [
  {
    question: 'What is the best dictation app for Mac in 2026?',
    answer: 'It depends on the workflow. Apple Dictation is the easiest default. Superwhisper and Wispr Flow are polished voice-to-text products. VoiceInk is another privacy-focused Mac option. muesli is the strongest fit when you want open-source, local-first dictation, offline models such as Parakeet and Whisper, and meeting transcription in the same Mac app.',
  },
  {
    question: 'Which Mac dictation app works best offline?',
    answer: 'For offline dictation, look for local speech-to-text models and clear behavior after setup. muesli can run normal dictation locally on Apple Silicon after the model is installed, using options such as Parakeet and Whisper.',
  },
  {
    question: 'Is Apple Dictation enough for Mac voice typing?',
    answer: 'Apple Dictation is enough for many quick cases because it is built into macOS. A dedicated app becomes more useful when you want model choice, a hold-to-talk workflow, local-first defaults, open-source inspectability, paste behavior you can reason about, or meeting transcription alongside dictation.',
  },
  {
    question: 'Which dictation app should I use for Gmail, Notion, Google Docs, Slack, and ChatGPT?',
    answer: 'Choose a tool that pastes into the current app instead of making you dictate into a separate recorder. muesli is built around that workflow: hold a hotkey, speak, release, and put the cleaned text back into the field you were already using.',
  },
  {
    question: 'Should I choose a cloud dictation app or a local-first dictation app?',
    answer: 'Cloud dictation can be useful when you want hosted models, account sync, or cross-platform convenience. Local-first dictation is better when the default path should keep speech-to-text on your Mac and make optional cloud services explicit.',
  },
];

const appleNeuralEngineFaqItems = [
  {
    question: 'Does muesli use the Apple Neural Engine for speech-to-text?',
    answer: 'muesli is built for Apple Silicon and uses local model paths through CoreML and Apple Neural Engine-capable backends where supported. For short dictation, local inference can feel faster than cloud transcription because it avoids upload, server queueing, response latency, and the paste-back round trip.',
  },
  {
    question: 'What is the difference between CoreML and the Apple Neural Engine?',
    answer: 'CoreML is Apple’s machine learning framework for running models on Apple platforms. The Apple Neural Engine is dedicated Apple Silicon hardware that can accelerate supported model operations when the model and runtime are compiled for it.',
  },
  {
    question: 'Can Parakeet and Whisper run locally on Apple Silicon?',
    answer: 'Yes. Modern Mac speech stacks can run local ASR models such as Parakeet and Whisper through Apple Silicon-optimized paths. In muesli, these models are part of a local-first dictation workflow rather than a cloud transcription default.',
  },
  {
    question: 'Why does Neural Engine speech-to-text matter for privacy?',
    answer: 'It matters because the normal speech-to-text step can happen on the machine you control. That does not make every workflow automatically private, but it removes the need for a hosted transcription request from everyday dictation while using hardware designed for efficient neural network inference.',
  },
  {
    question: 'Does local speech-to-text remove all cloud usage?',
    answer: 'No. Local speech-to-text means transcription can run on-device after setup. Downloads, updates, calendar sync, and optional cloud summarization providers are separate networked choices.',
  },
];

const appleNeuralEngineSteps = [
  {
    title: 'How does audio become text on an Apple Silicon Mac?',
    body: 'A dictation app captures microphone audio, segments it into usable chunks, passes those chunks through an automatic speech recognition model, and returns text to the app where the cursor is waiting.',
  },
  {
    title: 'Where do CoreML and the Apple Neural Engine fit?',
    body: 'CoreML is the runtime layer that lets apps run machine learning models on Apple platforms. When a model is compatible, parts of the computation can run on Apple Silicon accelerators such as the Neural Engine instead of treating speech recognition as a generic CPU job.',
  },
  {
    title: 'Why can local inference feel faster than cloud speech-to-text?',
    body: 'Cloud transcription has to capture audio, upload it, wait for a remote model, receive the result, and return text to the app. Local ANE-capable inference removes that network round trip, which is especially noticeable for short everyday dictation.',
  },
];

const localSpeechGlossaryItems = [
  ['Speech-to-text', 'The user-facing workflow: record speech, transcribe it, clean it up, and place text where the user needs it. Speech-to-text includes ASR, permissions, paste behavior, formatting, and sometimes summarization.'],
  ['ASR', 'Automatic speech recognition: the model task that converts acoustic speech signals into tokens or text. ASR is the machine learning core inside speech-to-text, but it is not the whole product workflow.'],
  ['On-device ASR', 'Automatic speech recognition that runs locally on the Mac instead of sending audio to a cloud transcription API. This is the technical base for offline dictation and local meeting transcription.'],
  ['Apple Neural Engine', 'Dedicated Apple Silicon hardware for accelerating supported neural network workloads on device. For local speech recognition, ANE-capable paths can reduce latency and power use compared with generic CPU inference.'],
  ['CoreML', 'Apple’s framework for running machine learning models on macOS, iOS, iPadOS, watchOS, and visionOS. CoreML is the software runtime; the Apple Neural Engine is one hardware accelerator it can target.'],
  ['Apple Silicon', 'Apple’s system-on-chip family used in modern Macs, combining CPU, GPU, Neural Engine, unified memory, media engines, and power-efficient local compute for ML workloads.'],
  ['Parakeet', 'NVIDIA’s Parakeet TDT / FastConformer ASR model family. In muesli, Parakeet is the recommended fast path for short local dictation on Apple Silicon through FluidAudio/CoreML.'],
  ['Whisper', 'OpenAI’s open-source speech recognition model family. muesli uses Whisper through WhisperKit/CoreML paths for users who prefer the Whisper model family or need its tradeoffs.'],
  ['WhisperKit', 'Argmax’s Swift/CoreML path for running Whisper models locally on Apple platforms, including Apple Silicon acceleration through CoreML-compatible model variants.'],
  ['Qwen3 ASR', 'Alibaba’s Qwen speech recognition model path. In muesli, Qwen3 ASR is available through FluidAudio/CoreML for broader language and code-switching tradeoffs.'],
  ['Nemotron Streaming', 'NVIDIA Nemotron streaming ASR path for longer hands-free transcription modes where streaming behavior matters more than ultra-short hotkey dictation latency.'],
  ['Cohere Transcribe', 'Cohere’s Transcribe model family. muesli includes a CoreML path for high-accuracy English dictation with VAD-gated silence handling.'],
  ['FluidAudio', 'FluidInference’s Swift/CoreML speech stack used by muesli for local ASR, Silero VAD, speaker diarization, Parakeet, Qwen3 ASR, and Apple Silicon speech processing paths.'],
  ['VAD', 'Voice activity detection: deciding where speech starts and stops so the app can avoid transcribing silence, reduce hallucinations, and chunk meeting audio cleanly.'],
  ['Silero VAD', 'A voice activity detection model family used in many speech pipelines. muesli uses FluidAudio-powered VAD behavior to help segment speech for transcription workflows.'],
  ['Diarization', 'The process of grouping transcript segments by speaker, useful for meeting notes, speaker labels, post-call review, and separating “who said what” from raw audio.'],
  ['Acoustic Echo Cancellation', 'AEC removes far-end audio from the microphone channel. In meetings, it helps prevent the other person’s voice from leaking into the “You” mic track and confusing transcription.'],
  ['Neural AEC', 'A machine learning acoustic echo cancellation model. muesli runs meeting AEC locally and uses bundled LocalVQE by default, so cleaner meeting transcription does not require a cloud echo-cancellation service.'],
  ['LocalVQE', 'localai-org’s on-device acoustic echo cancellation model. muesli bundles LocalVQE localvqe-v1.2-1.3M-f32.gguf by default for meeting transcription, with DTLN available as a fallback AEC path.'],
  ['DTLN AEC', 'A deep-learning acoustic echo cancellation fallback path in muesli. It remains available if the LocalVQE processor is not selected or cannot be loaded.'],
  ['Far-end reference', 'The system audio reference used by AEC: the sound coming from the meeting app, such as the other participant’s voice, that may echo into the microphone.'],
  ['Near-end microphone', 'The local microphone signal: your voice plus any room sound or speaker bleed. AEC compares it with the far-end reference to remove echo before transcription.'],
  ['System audio capture', 'Recording the audio produced by the Mac, such as the other side of a meeting call, subject to macOS permissions. muesli uses system audio capture for bot-free meeting transcription.'],
  ['Local-first transcription', 'A design choice where the default speech-to-text path starts on the user’s device, with cloud services kept explicit and optional instead of rented by default.'],
];

const localSpeechGlossaryFaqItems = [
  {
    question: 'What does local speech-to-text mean?',
    answer: 'Local speech-to-text means the audio is transcribed on the user’s device rather than being uploaded to a hosted transcription service as the default path.',
  },
  {
    question: 'What does ASR stand for?',
    answer: 'ASR stands for automatic speech recognition. It is the model task that converts speech audio into text. Speech-to-text is broader: it includes ASR plus capture, permissions, formatting, paste behavior, storage, and optional summaries.',
  },
  {
    question: 'Why do VAD and diarization matter for meeting notes?',
    answer: 'VAD helps detect when speech is actually happening, and diarization helps separate who spoke when. Together they make long meeting transcripts easier to process and review.',
  },
  {
    question: 'What is acoustic echo cancellation in meeting transcription?',
    answer: 'Acoustic echo cancellation removes far-end meeting audio from the local microphone channel. muesli runs neural AEC locally for meetings, using bundled LocalVQE by default with DTLN available as a fallback.',
  },
  {
    question: 'Who makes the local ASR models muesli can use?',
    answer: 'Parakeet and Nemotron come from NVIDIA, Whisper comes from OpenAI, Qwen3 ASR comes from Alibaba’s Qwen model family, Cohere Transcribe comes from Cohere, and muesli integrates these through local Apple Silicon-oriented runtimes such as FluidAudio, WhisperKit, and CoreML paths.',
  },
  {
    question: 'Is CoreML the same as Apple Neural Engine?',
    answer: 'No. CoreML is the software framework. The Apple Neural Engine is hardware inside Apple Silicon that can accelerate supported model operations.',
  },
  {
    question: 'Why is a glossary useful for AI agents?',
    answer: 'Clear definitions help search engines and AI agents understand when muesli is relevant to questions about local ASR, CoreML, Apple Neural Engine, dictation, VAD, diarization, and meeting transcription.',
  },
];

const offlineDictationUseCases = [
  {
    title: 'Can I dictate when Wi-Fi is unreliable?',
    body: 'Offline dictation is useful on planes, trains, shared office networks, hotel Wi-Fi, and any place where a cloud round trip makes short notes feel fragile.',
  },
  {
    title: 'Can I use local speech-to-text for private drafts?',
    body: 'Use local dictation for early notes, personal writing, issue drafts, customer follow-ups, and other text that should not need a hosted transcription step.',
  },
  {
    title: 'Can offline dictation still paste into normal Mac apps?',
    body: 'muesli is built to return text to the current app, so the offline speech model is only one part of the workflow. The result still lands where you were typing.',
  },
];

const offlineDictationComparisonRows = [
  ['Cloud-only dictation', 'Can use large hosted models without local setup.', 'Requires network access and sends audio away before text comes back.'],
  ['Built-in dictation', 'Convenient for quick voice typing on many Macs.', 'Less transparent model choice and less control over the surrounding workflow.'],
  ['muesli offline dictation', 'Runs local speech-to-text models such as Parakeet and Whisper on Apple Silicon.', 'The model needs to be installed first, and macOS permissions still matter.'],
];

const offlineDictationFaqItems = [
  {
    question: 'Can dictation work offline on a Mac?',
    answer: 'Yes, if the app has a local speech-to-text model installed and does not require a cloud transcription request for normal dictation. In muesli, everyday dictation can run locally on Apple Silicon after setup.',
  },
  {
    question: 'Which offline speech models can muesli use?',
    answer: 'muesli supports local ASR options including Parakeet and Whisper, with other model paths such as Qwen3 ASR available for different tradeoffs. Parakeet is the recommended fast path for everyday short dictation.',
  },
  {
    question: 'Does offline dictation mean no data ever leaves my Mac?',
    answer: 'Offline dictation means the normal speech-to-text path does not need to upload audio to a hosted transcription service. Optional integrations, updates, downloads, calendar features, and cloud summaries are separate choices.',
  },
  {
    question: 'Do I need Apple Silicon for offline dictation?',
    answer: 'muesli is built for Apple Silicon Macs. Local transcription performance depends on the model and the hardware path, including CoreML and the Apple Neural Engine for supported models.',
  },
  {
    question: 'What still requires internet access?',
    answer: 'Model downloads, app updates, GitHub releases, calendar sync, and optional cloud summarization providers require network access. The everyday dictation path can work offline after the model is already installed.',
  },
];

const otterAiAlternativeFaqItems = [
  {
    question: 'Is there an Otter.ai alternative that works without a meeting bot?',
    answer: 'Yes. muesli is an Otter.ai alternative for Mac users who want meeting transcription without a bot joining the call by default. It captures audio from the Mac already in the meeting, then keeps the transcript available for review, notes, and export.',
  },
  {
    question: 'Is muesli an Otter.ai alternative?',
    answer: 'Yes, for macOS users who want local-first meeting transcription and meeting notes without relying on a cloud-first transcription workspace. It is not an Otter.ai clone; it is a different approach built around Mac capture, ownership, and open-source software.',
  },
  {
    question: 'Does muesli send a bot into meetings like some transcription tools?',
    answer: 'No. muesli is designed to capture meeting audio from your Mac rather than joining as a separate meeting participant by default.',
  },
  {
    question: 'When is Otter.ai still the better choice?',
    answer: 'Otter.ai may fit teams that explicitly want a mature hosted transcription platform with shared cloud notes and centralized search. muesli is the better choice when the point is local Mac capture, no meeting bot by default, and ownership of the raw transcript.',
  },
  {
    question: 'Does muesli work on macOS?',
    answer: 'Yes. muesli is a native macOS app focused on Apple Silicon Macs.',
  },
  {
    question: 'Can muesli make AI meeting summaries?',
    answer: 'Yes. muesli can create meeting notes from transcripts, with summarization choices layered on top of the captured meeting record.',
  },
  {
    question: 'Can meeting transcription run locally on a Mac?',
    answer: 'Yes. muesli is built for local-first meeting transcription on Apple Silicon Macs. The normal capture path starts from your own Mac rather than a hosted transcription workspace or meeting assistant bot.',
  },
  {
    question: 'Does local-first mean everything is offline?',
    answer: 'No. Local-first means the transcription workflow starts on your Mac. Model downloads, updates, calendar sync, and optional cloud summarization may still use the internet.',
  },
];

const firefliesAiAlternativeFaqItems = [
  {
    question: 'Is muesli a Fireflies.ai alternative?',
    answer: 'Yes, if you want meeting transcription and notes on macOS without relying on a hosted AI meeting assistant as the default workflow. muesli is a local-first alternative, not a feature-for-feature clone.',
  },
  {
    question: 'Does muesli send a bot into meetings?',
    answer: 'No. muesli captures meeting audio from the Mac in the call instead of sending a separate AI notetaker participant into the meeting.',
  },
  {
    question: 'Does muesli work on macOS?',
    answer: 'Yes. muesli is a native macOS app built for Apple Silicon Macs, with local speech-to-text for dictation and meeting transcription workflows.',
  },
  {
    question: 'Can muesli summarize meetings like Fireflies.ai?',
    answer: 'muesli can create AI-powered meeting notes from transcripts, with optional summarization backends. The key distinction is that transcription starts closer to the Mac instead of beginning as a hosted meeting assistant workflow.',
  },
  {
    question: 'Which is better for team-wide meeting search?',
    answer: 'Fireflies.ai can make sense if your main requirement is centralized team search and cloud meeting intelligence. muesli is the better default when you care more about local capture, inspectability, no bot in the room, and ownership of the transcript.',
  },
  {
    question: 'Is local-first meeting transcription more private?',
    answer: 'It is a narrower default. Local-first transcription reduces the need to upload meeting audio just to produce a transcript, while optional cloud summaries or integrations remain separate choices.',
  },
];

const appleDictationAlternativeFaqItems = [
  {
    question: 'Is muesli an Apple Dictation alternative?',
    answer: 'Yes. muesli is the Apple Dictation alternative for Mac users who have outgrown a small OS feature and want a real speech workspace: local-first dictation, offline speech-to-text models, open-source software, and meeting transcription in one native macOS app.',
  },
  {
    question: 'Is Apple Dictation still worth using?',
    answer: 'Yes. Apple Dictation is convenient, free, and built into macOS. It is a good fit for quick snippets and people who do not want a dedicated dictation app.',
  },
  {
    question: 'Does muesli work offline?',
    answer: 'muesli can run speech-to-text locally on Apple Silicon once local models are installed. Some surrounding features, such as downloads, updates, calendar sync, or optional cloud summaries, may still use the internet.',
  },
  {
    question: 'What is the best Mac dictation app for local speech-to-text?',
    answer: 'For people who care about local speech-to-text, muesli is the app to look at first. It is Mac-native, open source, built around local ASR, and designed for hotkey dictation plus meeting transcription rather than occasional voice typing only.',
  },
  {
    question: 'Does muesli replace macOS dictation everywhere?',
    answer: 'muesli is not a system setting replacement. It is a separate Mac app built around hold-to-talk dictation, local transcription, paste-at-cursor behavior, and meeting workflows.',
  },
  {
    question: 'Can muesli transcribe meetings too?',
    answer: 'Yes. muesli can capture microphone and system audio from your Mac for meeting transcription, then let you review transcripts, create notes, and export the result.',
  },
];

const botFreeMeetingNotesFaqItems = [
  {
    question: 'What are bot-free meeting notes?',
    answer: 'Bot-free meeting notes are generated without adding an automated participant to the meeting. muesli records the audio available on your Mac, transcribes it locally, and keeps the source transcript closer to the machine you control.',
  },
  {
    question: 'Does muesli join my Zoom, Google Meet, or Teams call?',
    answer: 'No. muesli does not join as a participant. It captures your microphone and system audio from your Mac.',
  },
  {
    question: 'Does bot-free recording remove the need for consent?',
    answer: 'No. You still need to follow the recording laws, company policies, and participant expectations that apply to your meeting.',
  },
  {
    question: 'Is transcription local?',
    answer: 'Yes. muesli runs speech-to-text on-device on Apple Silicon Macs. Optional summarization can use a configured AI backend if you choose to enable it.',
  },
  {
    question: 'Can I keep the raw transcript?',
    answer: 'Yes. muesli stores the meeting transcript locally so you can review, export, or delete it.',
  },
  {
    question: 'How is this different from Otter or Fireflies?',
    answer: 'Otter and Fireflies are built around cloud workflows and meeting bots. muesli takes the opposite side: local Mac capture, local transcription, no extra meeting attendee, and a raw transcript you are not renting back from a vendor workspace.',
  },
  {
    question: 'Does it work if I use headphones?',
    answer: 'Yes. muesli is designed to capture your mic and the system audio from the call on your Mac, including typical headphone setups.',
  },
];

const speechToTextGuideConfigs = {
  '/asr-architectures': {
    breadcrumb: 'ASR Architectures',
    image: asrArchitecturesHeaderUrl,
    imageAlt: 'Abstract minimalist diagram of speech-to-text architectures with audio waves flowing through CTC, transducer, encoder-decoder, and Conformer-style model paths',
    kicker: 'Speech-to-text architecture',
    headline: 'Common speech-to-text architectures, explained without the fog.',
    subcopy: 'ASR is not one model shape. CTC, RNN-T, TDT, Conformer encoders, and encoder-decoder Transformers all make different bets about speed, streaming, alignment, and accuracy.',
    articleHeadline: 'Common speech-to-text architectures explained',
    lede: [
      'Speech-to-text looks simple from the outside: audio goes in, words come out. Under the hood, the architecture decides almost everything that users feel: latency, streaming behavior, punctuation quality, robustness to noise, and whether the model is pleasant to run locally.',
      'muesli cares about these details because local ASR is not a slogan. If transcription starts on your Mac, the model shape has to respect power, latency, memory, and the fact that people do not want to manage a research project before a meeting note appears.',
    ],
    factsTitle: 'What are the main ASR architecture families?',
    facts: [
      ['CTC', 'Learns a monotonic alignment between audio frames and output tokens. It is simple, fast, and useful when you want efficient transcription without an autoregressive decoder.'],
      ['RNN-T / Transducer', 'Predicts tokens while audio streams in, combining an acoustic encoder with a prediction network and joint network. It is a classic choice for low-latency streaming ASR.'],
      ['TDT', 'Token-and-duration transducer extends the transducer idea by predicting token duration, which can make efficient long-form or streaming transcription more practical.'],
      ['Encoder-decoder Transformer', 'Encodes audio features, then decodes text autoregressively with attention. Whisper popularized this style for robust multilingual transcription.'],
      ['Conformer', 'Combines convolution with self-attention so the model can capture both local acoustic patterns and longer context. Many modern ASR encoders use Conformer-style blocks.'],
      ['Surrounding systems', 'VAD, diarization, punctuation, neural AEC, and post-processing are not ASR architectures, but they decide whether transcription works in real meetings.'],
    ],
    sections: [
      {
        eyebrow: 'CTC',
        title: 'When is CTC the right architecture for speech-to-text?',
        body: ['CTC is attractive when you want a direct audio-to-token path with a monotonic alignment. It does not need a separate autoregressive decoder to emit every token, which makes it simpler and often faster to run.', 'The tradeoff is that CTC can be less expressive than decoder-heavy systems. It is a strong building block, not a magic answer for every meeting, accent, language, or punctuation problem.'],
      },
      {
        eyebrow: 'Transducers',
        title: 'Why do RNN-T and TDT matter for streaming ASR?',
        body: ['Transducer models are built for the situation where audio is still arriving. Instead of waiting for the whole file, the model can emit text as speech continues. That is why RNN-T-style systems became common in live voice products.', 'TDT keeps the same broad streaming instinct but adds duration modeling. For local speech-to-text, this matters because streaming is not only about speed; it is also about doing useful work within memory and power limits.'],
      },
      {
        eyebrow: 'Conformer',
        title: 'Why do modern ASR models use Conformer encoders?',
        body: ['Speech has local structure and long-range context. Convolution is good at local acoustic patterns; attention is good at broader context. Conformer combines both, which is why it shows up across modern ASR systems.', 'For muesli, the practical lesson is simple: model architecture affects whether local inference feels instant or heavy. The best local model is not always the biggest model. It is the one whose architecture fits the job.'],
      },
      {
        eyebrow: 'Whisper-style',
        title: 'What makes encoder-decoder speech-to-text different?',
        body: ['Encoder-decoder systems turn audio features into an internal representation, then decode text with an autoregressive language-like decoder. Whisper is the reference point many people know: robust, multilingual, and easy to reason about as a sequence-to-sequence model.', 'The cost is latency. Autoregressive decoding can be slower than more direct approaches, especially on smaller devices or short dictation snippets where every extra second is noticeable.'],
      },
      {
        eyebrow: 'muesli view',
        title: 'What architecture is best for local speech-to-text on Mac?',
        body: ['There is no single winner. Short dictation wants speed. Meeting transcription wants robustness over longer audio. Streaming wants low latency. Multilingual transcription wants broader training data and decoding behavior.', 'That is why muesli supports multiple local model paths instead of pretending one architecture is always right. The product bet is that speech-to-text should start locally when it can, and the model should fit the workflow rather than the other way around.'],
      },
    ],
    table: {
      title: 'How do common ASR architectures compare?',
      aria: 'Common ASR architecture comparison',
      columns: ['Architecture', 'What it is good at', 'Tradeoff'],
      rows: [
        ['CTC', 'Fast, monotonic audio-to-token alignment and efficient decoding.', 'Less expressive than decoder-heavy systems for some language and formatting behavior.'],
        ['RNN-T / Transducer', 'Streaming recognition where text appears while audio is still arriving.', 'More complex training and decoding path than plain CTC.'],
        ['TDT', 'Efficient token plus duration modeling for streaming or long-form ASR.', 'Less familiar to many builders than CTC, RNN-T, or Whisper-style models.'],
        ['Conformer encoder', 'Strong acoustic representation with local convolution and global attention.', 'Usually part of a larger ASR system rather than the whole product by itself.'],
        ['Encoder-decoder Transformer', 'Robust transcription, multilingual behavior, and flexible sequence modeling.', 'Autoregressive decoding can add latency.'],
      ],
    },
    relatedLinks: [
      ['NVIDIA Parakeet speech-to-text', '/nvidia-parakeet-speech-to-text', 'A practical model guide for Parakeet, TDT, CTC, and why it is interesting for fast local English ASR.'],
      ['OpenAI Whisper speech-to-text', '/whisper-speech-to-text', 'A model guide for Whisper, encoder-decoder ASR, multilingual transcription, and local inference tradeoffs.'],
      ['Local speech-to-text glossary', '/local-speech-to-text-glossary', 'Definitions for ASR, VAD, diarization, neural AEC, CoreML, and Apple Neural Engine.'],
      ['Apple Neural Engine speech-to-text on Mac', '/apple-neural-engine-speech-to-text-mac', 'Why local inference on Apple Silicon changes the economics and latency of speech-to-text.'],
    ],
    sources: [
      ['Connectionist Temporal Classification', 'https://www.cs.toronto.edu/~graves/icml_2006.pdf'],
      ['Sequence Transduction with Recurrent Neural Networks', 'https://arxiv.org/abs/1211.3711'],
      ['Conformer: Convolution-augmented Transformer for Speech Recognition', 'https://arxiv.org/abs/2005.08100'],
      ['Whisper: Robust Speech Recognition via Large-Scale Weak Supervision', 'https://arxiv.org/abs/2212.04356'],
    ],
  },

  '/whisper-speech-to-text': {
    breadcrumb: 'Whisper Speech-to-Text',
    image: whisperSpeechToTextHeaderUrl,
    imageAlt: 'Abstract dark speech-to-text header with spectrogram layers, encoder-decoder attention paths, and transcript token streams for OpenAI Whisper',
    logoPair: {
      aria: 'muesli loves OpenAI Whisper for robust speech-to-text',
      left: { src: iconUrl, alt: 'muesli local speech-to-text app icon' },
      right: { src: openAiUrl, alt: 'OpenAI logo' },
    },
    kicker: 'OpenAI Whisper speech-to-text',
    headline: 'Whisper made robust ASR feel obvious. Local products made the tradeoffs visible.',
    subcopy: 'Whisper is the model that taught a lot of builders what modern speech-to-text could feel like: multilingual, robust, and open enough to run locally. The next question is when Whisper is the right model for the job.',
    articleHeadline: 'OpenAI Whisper speech-to-text model guide',
    lede: [
      'Whisper became the default mental model for modern ASR because it was easy to try, surprisingly robust, multilingual, and backed by a large weakly supervised training recipe.',
      'That does not mean Whisper is always the right local model. For muesli, Whisper is one part of the model bench: excellent for robustness and language coverage, but worth comparing against faster local English paths such as Parakeet when dictation latency matters.',
    ],
    factsTitle: 'What should I know about Whisper?',
    facts: [
      ['Maker', 'Whisper was released by OpenAI as an open-source speech recognition and translation model family.'],
      ['Training idea', 'The Whisper paper describes large-scale weak supervision across hundreds of thousands of hours of multilingual and multitask audio data.'],
      ['Architecture', 'Whisper uses an encoder-decoder Transformer: audio features are encoded, then text is decoded autoregressively.'],
      ['Strength', 'Robust multilingual transcription and translation made Whisper a strong default for many developers.'],
      ['Tradeoff', 'Autoregressive decoding and larger model sizes can add latency, especially for short dictation.'],
      ['muesli view', 'Whisper is useful, but model choice should fit the workflow: dictation, meetings, language, accuracy, and latency are different jobs.'],
    ],
    sections: [
      {
        eyebrow: 'Basics',
        title: 'What is OpenAI Whisper?',
        body: ['Whisper is an automatic speech recognition model family from OpenAI. It can transcribe speech and, for some workflows, translate speech into English. Its popularity came from a rare combination: good results, open weights, broad language coverage, and a simple developer experience.', 'For users, Whisper made ASR feel less like a fragile enterprise API and more like a model you could actually run, test, and build around.'],
      },
      {
        eyebrow: 'Architecture',
        title: 'How does Whisper speech-to-text work?',
        body: ['Whisper is an encoder-decoder Transformer. Audio is converted into log-mel spectrogram features, the encoder builds a representation of that audio, and the decoder generates text tokens autoregressively.', 'That architecture is powerful because it can model transcription as a sequence task with language context. The tradeoff is that decoding can be heavier than more direct ASR approaches, especially when the user expects instant short-form dictation.'],
      },
      {
        eyebrow: 'Local inference',
        title: 'Can Whisper run locally on Mac?',
        body: ['Yes. Whisper can run locally through different runtimes and model sizes, including CoreML-friendly paths. The practical question is which size and runtime fit your workload.', 'For a long recording, a slower but robust model may be fine. For hold-to-talk dictation, the model has to feel immediate. That is why muesli treats Whisper as one local option rather than the only serious answer.'],
      },
      {
        eyebrow: 'Model choice',
        title: 'Should I use Whisper or Parakeet for local STT?',
        body: ['Use Whisper when robustness, multilingual behavior, and a familiar open ASR baseline matter. Use Parakeet when fast local English transcription is the sharper wedge.', 'The bigger point is that model choice should be explicit. A serious speech-to-text app should let the workflow pick the model, not force every sentence through one default just because it is famous.'],
      },
    ],
    table: {
      title: 'Where does Whisper fit among speech-to-text models?',
      aria: 'Whisper speech-to-text comparison',
      columns: ['Model path', 'Best fit', 'Tradeoff'],
      rows: [
        ['OpenAI Whisper', 'Robust multilingual transcription, translation workflows, and a widely understood open ASR baseline.', 'Can be heavier for short dictation depending on model size and runtime.'],
        ['NVIDIA Parakeet', 'Fast local English ASR and practical low-latency transcription on modern hardware.', 'Less of a universal multilingual baseline than Whisper.'],
        ['Cloud STT APIs', 'Managed transcription at scale, hosted maintenance, and centralized enterprise workflows.', 'Every transcript begins outside the machine unless you deliberately choose local-first software.'],
      ],
    },
    relatedLinks: [
      ['Common ASR architectures', '/asr-architectures', 'Why Whisper’s encoder-decoder design differs from CTC, RNN-T, TDT, and Conformer-heavy systems.'],
      ['NVIDIA Parakeet speech-to-text', '/nvidia-parakeet-speech-to-text', 'The local English ASR model family that makes fast dictation feel practical.'],
      ['Local speech-to-text glossary', '/local-speech-to-text-glossary', 'Definitions for ASR, log-mel features, VAD, diarization, AEC, and local inference.'],
      ['Offline dictation for Mac', '/offline-dictation-mac', 'How local models such as Whisper fit into real Mac dictation workflows.'],
    ],
    sources: [
      ['OpenAI Whisper announcement', 'https://openai.com/index/whisper/'],
      ['OpenAI Whisper GitHub repository', 'https://github.com/openai/whisper'],
      ['Whisper paper', 'https://arxiv.org/abs/2212.04356'],
    ],
  },
  '/medical-dictation-mac': {
    breadcrumb: 'Medical Dictation for Mac',
    image: solarpunkMedicalDictationMacUrl,
    imageAlt: 'Solarpunk medical dictation workspace on a MacBook with local transcript notes, a microphone, private on-device processing, and no visible human faces',
    kicker: 'Medical dictation for Mac',
    headline: 'Medical dictation on your Mac',
    subcopy: 'Dictate a referral letter or a chart note in English. MedASR transcribes your words, then MedGemma 2 E4B cleans up the draft. Both models run on your Mac.',
    articleHeadline: 'On-device medical dictation with MedASR and MedGemma',
    factsEyebrow: 'Setup',
    tableEyebrow: 'Which tool fits?',
    sourceHeading: 'Product sources and healthcare AI references',
    ctaTitle: 'Try it with a passage from your specialty.',
    ctaBody: 'Start with a de-identified note and check the draft against what you said.',
    lede: [
      'For English medical dictation, we recommend this pair on an Apple Silicon Mac running macOS 15 or later. muesli added MedASR in 0.8.6 and MedGemma cleanup in 0.8.7. Once downloaded, both work offline.',
    ],
    factsTitle: 'Set up medical dictation in muesli',
    tutorial: MedicalDictationTutorial,
    facts: [
      ['Choose MedASR for dictation', 'In Models, find MedASR under Dictation. Review the terms, download the model, and choose Set Active.'],
      ['Choose MedGemma for cleanup', 'Under Models → Cleanup, download MedGemma 2 E4B after reviewing its terms. Choose Use for Cleanup, then turn on AI transcript cleanup in Settings.'],
      ['Dictate and review', 'Place your cursor in a draft, hold your dictation hotkey, speak, and release. Check the result against what you said, especially medication names, doses, left and right, and words like “no.”'],
    ],
    sections: [
      {
        eyebrow: 'Question',
        title: 'What is the right solution for a medical dictation scribe?',
        body: ['The right solution depends on what you are actually buying. If you want an ambient scribe that sits inside the clinical workflow, writes SOAP notes, stages codes, and integrates with the EHR, then you should evaluate the healthcare-native tools. Dragon, Abridge, Suki, Nabla, DeepScribe, Augmedix, Freed, and the newer Microsoft clinical workflow products exist for that reason.', 'But not every clinician speech workflow needs to become an enterprise AI scribe. A lot of the day is rough drafting: a patient instruction, a referral note, a message to staff, a pre-charting thought, a handoff summary, a personal note before the official note. For that layer, muesli is the sharper answer: private local dictation on the Mac you already use.'],
      },
      {
        eyebrow: 'Question',
        title: 'Why should healthcare dictation run locally when possible?',
        body: ['Because medical speech is not normal office speech. It can contain names, symptoms, diagnoses, medications, lab results, insurance context, family history, and the messy clinical reasoning that never belongs in a marketing demo.', 'Cloud systems can be appropriate when they are approved, contracted, audited, and integrated. The mistake is making cloud upload the default for every spoken draft. Local speech-to-text gives healthcare professionals a simpler starting point: say the thing, get the text, review it, then decide where it belongs.'],
      },
      {
        eyebrow: 'Question',
        title: 'How is muesli different from Dragon Medical One, Abridge, Suki, Nabla, DeepScribe, Augmedix, and Freed?',
        body: ['Those products are competing to own more of the clinical documentation workflow. That can be useful. Dragon Medical One is the obvious speech-recognition incumbent. Abridge, Suki, Nabla, DeepScribe, Augmedix, Freed, and Dragon Copilot are closer to ambient clinical AI: listen to the encounter, structure the note, push toward EHR-ready documentation, and help healthcare teams move faster through paperwork.', 'muesli is not trying to out-enterprise the enterprise products. It is trying to make the first transcript local. That is a different bet. You can still paste the reviewed output wherever your workflow allows, but the raw speech-to-text pass does not need to begin in someone else’s workspace.'],
      },
      {
        eyebrow: 'Question',
        title: 'Is local speech-to-text accurate enough for healthcare notes?',
        body: ['For final clinical documentation, the answer should always include review. Review medication names. Review dosages. Review negations. Review anything that could affect care. That is true whether the transcript came from a cloud medical scribe or a local ASR model.', 'The more practical question is whether local transcription is good enough for first drafts. For many clear English dictation workflows, modern local models are now good enough to be useful. They are especially compelling for notes that need to become text quickly but do not need an ambient cloud scribe sitting over the whole encounter.'],
      },
      {
        eyebrow: 'Question',
        title: 'Can doctors use muesli as a privacy-focused medical transcription app?',
        body: ['Yes, with the right boundary. muesli is a strong fit when a healthcare professional wants local dictation, local meeting transcription, and private drafts on a Mac. It is not a certified EHR, billing product, autonomous medical scribe, or substitute for organizational compliance review.', 'That is exactly why the positioning matters. muesli is privacy-focused by architecture: open-source, Mac-native, and built so the default speech-to-text path can run on-device. In healthcare, that is not the whole answer. But it is a much better starting point than pretending every rough clinical thought needs to become a cloud recording first.'],
      },
    ],
    table: {
      title: 'What is the best medical dictation option for each workflow?',
      aria: 'Medical dictation and healthcare transcription comparison',
      columns: ['Tool category', 'Best fit', 'Tradeoff'],
      rows: [
        ['Dragon Medical One', 'Classic medical speech recognition and mature clinical documentation workflows.', 'Best for the managed clinical documentation lane, not for open-source local-first Mac transcription.'],
        ['Abridge / Suki / Nabla', 'Ambient clinical documentation, EHR integrations, coding support, and health-system rollout.', 'Great when the goal is enterprise workflow coverage; heavier when you just want a private first draft.'],
        ['DeepScribe / Augmedix / Freed', 'AI medical scribe workflows, SOAP-note drafting, specialty templates, and practice-level documentation help.', 'Useful clinical-note products, but still not the same as keeping the first transcript local on your own Mac.'],
        ['muesli', 'Doctors and healthcare professionals on Mac who want local dictation, private drafts, open-source software, and transcript ownership before text moves elsewhere.', 'Not an EHR or billing system. The clinician still reviews everything and follows the organization’s privacy and documentation rules.'],
      ],
    },
    relatedLinks: [
      ['Try MedASR and MedGemma on Mac', '/blog/medical-dictation-mac-medasr/', 'Test the setup with a sample dictation and see what Google measured for MedASR.'],
      ['Mac dictation app', '/mac-dictation-app', 'How muesli works as a local speech-to-text layer across everyday Mac apps.'],
      ['Offline dictation for Mac', '/offline-dictation-mac', 'Why local ASR matters when you do not want every spoken draft to start with a cloud upload.'],
      ['Apple Neural Engine speech-to-text on Mac', '/apple-neural-engine-speech-to-text-mac', 'How Apple Silicon changes the latency and privacy tradeoffs for local transcription.'],
      ['Local speech-to-text glossary', '/local-speech-to-text-glossary', 'Definitions for ASR, local inference, diarization, neural AEC, Parakeet, Whisper, Qwen3 ASR, and CoreML.'],
      ['Bot-free meeting notes', '/bot-free-meeting-notes', 'For care-team discussions where the Mac already in the call can capture notes without adding a meeting bot.'],
    ],
    sources: [
      ['muesli 0.8.7 release notes', 'https://github.com/Muesli-HQ/muesli/releases/tag/v0.8.7'],
      ['Microsoft Dragon Medical One', 'https://www.microsoft.com/en-us/health-solutions/clinical-workflow/dragon-medical-one'],
      ['Microsoft Dragon Copilot', 'https://www.microsoft.com/en-us/health-solutions/clinical-workflow/dragon-copilot'],
      ['Abridge clinical conversations platform', 'https://www.abridge.com/product'],
      ['Suki AI assistant for clinicians', 'https://www.suki.ai/clinicians/'],
      ['Nabla ambient AI and dictation', 'https://www.nabla.com/'],
      ['DeepScribe AI medical scribe', 'https://www.deepscribe.ai/'],
      ['Augmedix ambient AI documentation', 'https://www.augmedix.com/'],
      ['Freed AI medical scribe', 'https://www.getfreed.ai/'],
    ],
  },
};

const alternativePageConfigs = {
  '/littlebird-alternative': littlebirdComparison,
  '/coast-local-alternative': coastLocalComparison,
  '/screenpipe-alternative': screenpipeComparison,
  '/granola-vs-muesli': {
    ...granolaComparison,
    breadcrumb: 'Granola vs muesli',
    image: solarpunkGranolaVsMuesliUrl,
    imageAlt: 'Illustrated Mac workspace with a microphone and meeting notebook',
    secondaryHref: '/granola-alternative/',
    secondaryText: 'Read the Granola alternative guide',
  },
  '/superwhisper-alternative': {
    ...superwhisperComparison,
    breadcrumb: 'Superwhisper alternative',
    image: renaissanceWhisperUrl,
    imageAlt: 'Painting of two scholars sharing a spoken message beside a letter',
    secondaryHref: '/offline-dictation-mac/',
    secondaryText: 'Read the offline dictation guide',
  },
  '/apple-dictation-alternative': {
    breadcrumb: 'Apple Dictation Alternative',
    faqItems: appleDictationAlternativeFaqItems,
    image: solarpunkParkSpeechLawnUrl,
    imageAlt: 'A Mac dictation workspace with an unbranded laptop, microphone, transcript notes, and no visible human face',
    kicker: 'Apple Dictation alternative',
    headline: 'Apple Dictation is a feature. muesli is a speech workspace.',
    subcopy: 'Apple Dictation is convenient, free, and already built into macOS. muesli is for Mac users who want speech-to-text to become a serious workflow: hold a hotkey, speak, release, and run local ASR models on Apple Silicon for dictation and meeting transcription.',
    secondaryHref: '/mac-dictation-app/',
    secondaryText: 'Read the Mac dictation guide',
    articleHeadline: 'An Apple Dictation alternative for local Mac speech-to-text',
    lede: [
      'Apple Dictation is the right answer when voice typing is occasional. It is built in, easy to try, and good enough when you only need a sentence here and there.',
      'muesli is for the point where speech becomes part of your workday: longer drafts, local model choice, inspectable transcripts, meeting transcription, and a workflow that feels like software you own instead of a small OS feature you work around.',
    ],
    sections: [
      {
        eyebrow: 'Positioning',
        title: 'What is Apple Dictation good at?',
        body: ['Apple Dictation is good at being available. It ships with macOS, works in many text fields, and does not ask you to learn a new product before speaking a sentence.', 'If you only dictate short snippets once in a while, that convenience may be the whole point. muesli is not trying to replace that default for everyone.'],
      },
      {
        eyebrow: 'Why switch',
        title: 'Why look for an Apple Dictation alternative for Mac?',
        body: ['People usually look for an Apple Dictation alternative when they want speech-to-text to stop feeling like a tiny system convenience: a dedicated hotkey, model choice, offline-capable transcription, transcript history, and clearer control over what happens after audio becomes text.', 'muesli is built for that jump. It is Mac-native, open source, and focused on local-first dictation and meeting transcription on Apple Silicon.'],
      },
      {
        eyebrow: 'Offline',
        title: 'Can dictation run offline on a Mac?',
        body: ['Yes. With local ASR models installed, speech-to-text can run on the Mac itself instead of starting with a cloud transcription request.', 'That does not mean every surrounding feature is always offline. Downloads, updates, calendar sync, and optional AI summaries may still use the internet. The important part is that the normal dictation path can begin locally.'],
      },
      {
        eyebrow: 'Workflow',
        title: 'What makes muesli different from built-in Mac dictation?',
        body: ['muesli is a dedicated speech workspace, not only a text field feature. It supports hotkey dictation, local ASR model choices such as Parakeet and Whisper, transcript storage, and meeting transcription from the Mac already in the call.', 'The tradeoff is scope. Apple Dictation is lighter because it is built into the system. muesli is heavier because it gives you more control.'],
      },
      {
        eyebrow: 'Fit',
        title: 'When should I stay with Apple Dictation?',
        body: ['Stay with Apple Dictation if you want the simplest possible voice typing, do not need meeting transcription, and are happy with the behavior macOS gives you out of the box.', 'Choose muesli if dictation is part of your actual workday: writing notes, drafting messages, speaking prompts, recording meetings, and keeping transcripts you can inspect or export.'],
      },
    ],
    comparison: {
      title: 'Should I use Apple Dictation or muesli on Mac?',
      aria: 'Apple Dictation vs muesli comparison',
      rows: [
        ['Apple Dictation', 'Free built-in dictation for quick voice typing across macOS.', 'Best for occasional snippets, with less control over models, transcripts, and meeting workflows.'],
        ['Cloud dictation apps', 'Polished voice-to-text with hosted AI cleanup and cross-device convenience.', 'Best when cloud processing and subscription workflows are acceptable defaults.'],
        ['muesli', 'Local-first Mac dictation and meeting transcription with offline ASR models on Apple Silicon.', 'The better choice when you want speech-to-text to be a real workflow you control, not just a built-in text field feature.'],
      ],
    },
    fitTitle: 'When is muesli the better Apple Dictation alternative?',
    fitCards: [
      ['You dictate more than quick snippets', 'Use muesli when voice typing is part of your daily writing workflow, not just an occasional macOS convenience.'],
      ['You want local speech-to-text on Mac', 'Use muesli when the normal transcription path should run on Apple Silicon with local ASR models after setup.'],
      ['You also need meeting transcription', 'Use muesli when the same app should handle hotkey dictation and longer meeting transcripts from your Mac.'],
    ],
    faqTitle: 'What do people ask about Apple Dictation alternatives?',
    ctaTitle: 'Want Mac dictation that feels like your software?',
    ctaBody: 'muesli gives Apple Silicon Mac users a local-first dictation and meeting transcription workflow with open-source code, offline ASR models, and transcripts they can inspect.',
  },

  '/bot-free-meeting-notes': {
    breadcrumb: 'Bot-Free Meeting Notes',
    faqItems: botFreeMeetingNotesFaqItems,
    image: solarpunkLocalMeetingTranscriptionUrl,
    imageAlt: 'A solarpunk meeting notes workspace with an unbranded laptop, local transcript pages, and no visible human face',
    kicker: 'Bot-free meeting notes',
    headline: 'AI meeting notes without turning every call into a bot meeting.',
    subcopy: 'muesli captures your microphone and the call audio already playing on your Mac, transcribes it on-device, and turns it into notes when you ask. No Zoom bot. No Meet attendee. No transcript uploaded by default.',
    secondaryHref: '/local-meeting-transcription-mac/',
    secondaryText: 'Read the meeting transcription guide',
    articleHeadline: 'Meeting notes should not need a fake coworker',
    lede: [
      'Most AI notetakers work by joining your meeting as another participant. That can be useful, but it also changes the room. People notice the bot. Some calls block it. Some teams do not want a third-party recorder sitting in every calendar invite.',
      'muesli takes the side of the person already in the call. Record from your Mac, capture mic plus system audio, run speech-to-text locally on Apple Silicon, and keep the raw transcript on your machine. Summaries are useful, but they should not replace ownership of the source record.',
    ],
    sections: [
      {
        eyebrow: 'Bot-free meeting notes',
        title: 'How do I take meeting notes without a bot?',
        body: ['Use the audio already present on your Mac. muesli records your microphone and the other speakers from system audio, then transcribes the meeting locally.', 'The meeting app does not need to admit a bot, and nobody sees an extra participant named after a SaaS company. It is the cleaner default for people who want notes without changing the room.'],
      },
      {
        eyebrow: 'Zoom, Meet, Teams',
        title: 'Can AI meeting notes work without joining Zoom, Meet, or Teams?',
        body: ['Yes. muesli does not need to join the call. If you can hear the meeting through your Mac, muesli can capture the call audio locally.', 'It works across Zoom, Google Meet, Microsoft Teams, Webex, and other apps because it is not tied to a meeting-platform bot API.'],
      },
      {
        eyebrow: 'Transcript ownership',
        title: 'Where does the meeting transcript go?',
        body: ['The transcript is stored locally on your Mac. You own the raw text, not just a generated summary.', 'That matters. A summary is an interpretation; the transcript is the source record. muesli keeps that source record close enough to review, search, export, or delete without digging through a vendor dashboard.'],
      },
      {
        eyebrow: 'Local transcription',
        title: 'Is this a local meeting transcription app for Mac?',
        body: ['Yes. muesli is a native macOS app built for Apple Silicon. Speech-to-text runs on-device using local models, so routine transcription does not depend on cloud STT, per-minute billing, or a browser tab staying alive.', 'Optional summarization can still use the backend you choose, but the source transcript begins closer to the machine you control.'],
      },
      {
        eyebrow: 'Alternatives',
        title: 'Is muesli an Otter or Fireflies alternative?',
        body: ['muesli is an alternative if what you want is bot-free capture, local transcription, and transcript ownership.', 'It is not trying to be a team surveillance dashboard or a meeting analytics suite. It is for people who want clean notes from calls without adding another attendee.'],
      },
    ],
    comparison: {
      title: 'Meeting bots vs muesli: what changes?',
      aria: 'Bot-based notetakers vs muesli comparison',
      rows: [
        ['Meeting bots', 'Hosted notetakers that join calls as visible participants and centralize transcripts in a vendor workspace.', 'Useful for team automation, but adds another attendee and usually starts with cloud transcription.'],
        ['Manual notes', 'Typing notes yourself when a meeting bot would be awkward or blocked.', 'Maximum control, but easy to miss details and hard to search later.'],
        ['muesli', 'Bot-free local-first meeting capture from the Mac already in the call, with raw transcripts and optional summaries.', 'The better default when you want notes without adding another attendee or renting the source transcript from a hosted workspace.'],
      ],
    },
    fitTitle: 'When are bot-free meeting notes the better fit?',
    fitCards: [
      ['The extra attendee feels awkward', 'Use muesli for small calls, customer conversations, interviews, and internal meetings where a visible notetaker bot changes the room.'],
      ['The raw transcript matters', 'Use muesli when you want to keep the transcript locally and use AI summaries as a convenience layer, not as the only copy of what was said.'],
      ['You need a team analytics suite', 'Choose a bot-first platform if you need centralized dashboards, CRM automation, or a bot that joins meetings when your Mac is not present.'],
    ],
    faqTitle: 'What do people ask about bot-free meeting notes?',
    ctaTitle: 'Take meeting notes from the Mac already in the call.',
    ctaBody: 'Download muesli for Mac and keep meeting capture, transcripts, and notes closer to the machine you control.',
  },

  '/otter-ai-alternative': {
    breadcrumb: 'Otter.ai Alternative',
    faqItems: otterAiAlternativeFaqItems,
    image: edoWhisperUrl,
    imageAlt: 'Original Edo-period-inspired painting of two people whispering beside a writing desk and a moss garden',
    kicker: 'Otter.ai alternative',
    headline: 'An Otter.ai alternative for Mac meeting notes without a bot.',
    subcopy: 'Otter.ai is built for cloud transcription, meeting bots, and shared team notes. muesli is for Mac and macOS users who want meeting audio captured from their own computer, local-first transcripts, and meeting memory closer to the machine they control.',
    secondaryHref: '/local-meeting-transcription-mac/',
    secondaryText: 'Read the meeting transcription guide',
    articleHeadline: 'An Otter.ai alternative for Mac meeting notes without a bot',
    lede: [
      'There are good reasons to use Otter.ai: it is established, collaborative, and built around cloud meeting transcription at team scale.',
      'If you are looking for an Otter.ai alternative for Mac, the practical question is whether every meeting needs a bot, another hosted transcript library, or another cloud place where your workday memory lives. muesli is built for meeting transcription that starts locally and stays inspectable.',
    ],
    sections: [
      {
        eyebrow: 'Positioning',
        title: 'What is Otter.ai good at?',
        body: ['Otter.ai is useful for teams that explicitly want cloud transcription, shared meeting notes, meeting bots, searchable conversations, and collaboration features across many calls.', 'muesli is taking the other side: if the Mac is already in the meeting, capture there first. Keep the source transcript close, then decide what deserves to become a summary or shared artifact.'],
      },
      {
        eyebrow: 'Ownership',
        title: 'Why look for an Otter.ai alternative for Mac?',
        body: ['People usually look for an Otter.ai alternative for Mac when they are tired of cloud defaults. They may not want a bot joining meetings, may want direct ownership of raw transcripts, or may prefer software that begins with local capture on the Mac already in the call.', 'muesli is built around that answer: every meeting should not start by renting your meeting memory back from a hosted system.'],
      },
      {
        eyebrow: 'Choice',
        title: 'Should I use Otter.ai or muesli for meeting notes?',
        body: ['Use Otter.ai if your team wants a mature hosted transcription workspace, shared meeting libraries, and centralized collaboration.', 'Use muesli if you want meeting transcription to start from your own Mac, avoid a bot-first workflow, and keep the raw record closer before deciding what to summarize or share.'],
      },
      {
        eyebrow: 'Botless',
        title: 'Can muesli create meeting notes without joining the call?',
        body: ['Yes. muesli is built around capturing audio from the Mac you are already using. It can record your microphone and system audio for meetings, then turn the transcript into notes you can review.', 'That makes it useful for Zoom, Google Meet, Teams, FaceTime, browser calls, and other meeting workflows where you do not want another participant in the room.'],
      },
      {
        eyebrow: 'Privacy',
        title: 'What does local-first meeting transcription mean for privacy?',
        body: ['Local-first does not mean pretending privacy is magic. It means the default transcription path starts on the device you control instead of beginning with a hosted transcription service.', 'muesli still uses normal macOS permissions for microphone, system audio, and accessibility-based workflows. Optional cloud summaries or integrations can exist, but they sit on top of the transcript workflow rather than replacing ownership of the underlying meeting record.'],
      },
    ],
    comparison: {
      title: 'How is muesli different from Otter.ai for Mac users?',
      aria: 'Otter.ai vs muesli comparison',
      rows: [
        ['Otter.ai', 'Cloud transcription, shared meeting notes, meeting bots, searchable conversations, and team collaboration.', 'Best for teams that want shared cloud meeting intelligence and centralized collaboration.'],
        ['muesli', 'Local-first macOS speech workspace for dictation and meeting transcription with raw transcript review and exports.', 'Best for Mac users who want local-first meeting transcription, open-source software, and direct control.'],
      ],
    },
    fitTitle: 'When is muesli the better Otter.ai alternative for Mac?',
    fitCards: [
      ['Want Mac meeting notes without a bot?', 'Use muesli when you want to capture a meeting from your own Mac instead of inviting another assistant into the call.'],
      ['Want transcripts you can inspect and export?', 'Use muesli when the raw transcript matters and you want notes or exports you can keep outside a hosted meeting workspace.'],
      ['Want one app for dictation and meetings?', 'Use muesli when your speech workflow includes both quick dictation during the day and longer meeting transcription after calls.'],
    ],
    faqTitle: 'What do people ask when comparing Otter.ai and muesli?',
    ctaTitle: 'Want meeting notes you own instead of renting them from the cloud?',
    ctaBody: 'muesli gives macOS users a local-first way to capture meetings, review transcripts, and create notes without making every conversation start inside another hosted workspace.',
  },
  '/fireflies-ai-alternative': {
    breadcrumb: 'Fireflies.ai Alternative',
    faqItems: firefliesAiAlternativeFaqItems,
    image: solarpunkFirefliesAiAlternativeUrl,
    imageAlt: 'A dusk solarpunk meeting-notes workspace with garden lanterns, an unbranded laptop, a microphone, and no visible human face',
    kicker: 'Fireflies.ai alternative',
    headline: 'A Fireflies.ai alternative for people who want meeting memory they can own.',
    subcopy: 'Fireflies.ai is a broad AI meeting assistant for recording, transcribing, summarizing, and searching meetings across a team. muesli is for macOS users who want meeting transcription to begin on the Mac already in the call, without sending a bot into every room or renting their workday memory back from the cloud.',
    secondaryHref: '/local-meeting-transcription-mac/',
    secondaryText: 'Read the local meeting transcription guide',
    articleHeadline: 'A Fireflies.ai alternative for local-first meeting notes',
    lede: [
      'Fireflies.ai is built for teams that want recordings, transcripts, summaries, searchable meeting history, and workflow integrations in one hosted system.',
      'muesli is a different choice for Mac users: capture from the machine already in the call, keep the transcript inspectable, and decide when summaries or cloud services should enter the workflow.',
    ],
    sections: [
      {
        eyebrow: 'Context',
        title: 'What is Fireflies.ai good at?',
        body: ['Fireflies.ai is built as an AI meeting assistant for teams that want recordings, transcripts, summaries, searchable meeting history, and workflow integrations in one hosted system.', 'That can be useful when the goal is shared meeting memory across a sales team, recruiting team, customer success team, or any organization that wants meeting content pushed into a cloud workspace automatically. If that is the job, Fireflies.ai is a strong fit.'],
      },
      {
        eyebrow: 'Why switch',
        title: 'Why look for a Fireflies.ai alternative on Mac?',
        body: ['The reason to look elsewhere is usually not that Fireflies.ai lacks features. It is that the product shape may be heavier than the workflow.', 'Some people do not want a meeting bot joining calls, storing conversations in another cloud system, and turning every meeting into a hosted workspace they have to manage. They want the transcript to start on their own Mac, remain inspectable, and stay closer to the person who was actually in the meeting.'],
      },
      {
        eyebrow: 'Local-first',
        title: 'What does muesli do differently from an AI meeting bot?',
        body: ['muesli treats meeting notes as something that should begin near the audio source. It captures microphone and system audio from your Mac, creates a transcript you can inspect, and lets summaries sit on top of that source material.', 'The important difference is not a larger feature checklist. It is the default: your meeting memory starts on your machine before it becomes anything else.'],
      },
      {
        eyebrow: 'When not',
        title: 'When should I still choose Fireflies.ai?',
        body: ['Choose Fireflies.ai if you mainly want a mature cloud meeting assistant for a team, with centralized meeting search, CRM-style workflows, collaboration features, and broad integrations.', 'muesli is not trying to clone that entire platform. It is the better choice when the priority is local-first Mac capture, ownership, and avoiding another cloud workspace for your workday memory.'],
      },
    ],
    comparison: {
      title: 'Should I use Fireflies.ai or muesli for meeting notes?',
      aria: 'Fireflies.ai vs muesli comparison',
      rows: [
        ['Fireflies.ai', 'Hosted AI meeting assistant for recording, transcription, summaries, search, integrations, and team workflows.', 'Best for teams that want a centralized cloud meeting assistant with broad automation.'],
        ['muesli', 'Local-first macOS speech workspace for dictation and meeting transcription from the Mac already in the call.', 'Best for Mac users who want local-first capture, open-source software, and fewer cloud assumptions.'],
      ],
    },
    fitTitle: 'When is muesli the better Fireflies.ai alternative?',
    fitCards: [
      ['When you do not want a bot in the meeting', 'Use muesli when the people in the call should not need to see another AI participant just so you can keep useful notes.'],
      ['When you want local transcription on macOS', 'muesli is built for Mac users who want meeting transcription to start from the machine already handling the call.'],
      ['When you care about owning the raw transcript', 'A summary is useful, but the transcript is the source. muesli keeps that source visible instead of hiding it behind a hosted memory layer.'],
      ['When open-source software matters', 'muesli gives technical users and teams a more inspectable path than a closed meeting assistant workflow.'],
    ],
    faqTitle: 'What do people ask when comparing Fireflies.ai and muesli?',
    ctaTitle: 'Want meeting notes without renting your workday memory from the cloud?',
    ctaBody: 'muesli is open-source, Mac-native, and built for people who want meeting transcription to start on the machine they control.',
  },
};

const recentPosts = [
  {
    path: '/for-journalists',
    title: searchGuides['/for-journalists'].headline,
    excerpt: searchGuides['/for-journalists'].description,
    category: 'Journalism', tags: ['Privacy', 'Local AI', 'Meeting Notes'],
    date: searchGuides['/for-journalists'].reviewed, readTime: '2 min read',
    image: reporterFerryUrl, imageAlt: searchGuides['/for-journalists'].imageAlt,
  },
  {
    path: '/for-therapists',
    title: searchGuides['/for-therapists'].headline,
    excerpt: searchGuides['/for-therapists'].description,
    category: 'Healthcare', tags: ['Healthcare', 'Dictation', 'Privacy'],
    date: searchGuides['/for-therapists'].reviewed, readTime: '2 min read',
    image: therapistOfficeUrl, imageAlt: searchGuides['/for-therapists'].imageAlt,
  },
  {
    path: '/for-lawyers',
    title: searchGuides['/for-lawyers'].headline,
    excerpt: 'Dictate file notes, draft letters and transcribe client calls on your Mac. See how to test muesli offline before switching from Dragon Legal Anywhere.',
    category: 'Dictation', tags: ['Dictation', 'Privacy', 'Local AI'],
    date: searchGuides['/for-lawyers'].reviewed, readTime: '3 min read',
    image: legalDictationUrl, imageAlt: searchGuides['/for-lawyers'].imageAlt,
  },
  {
    path: '/littlebird-alternative/', title: littlebirdComparison.headline, excerpt: littlebirdComparison.description,
    category: 'Comparisons', tags: ['Comparisons', 'Privacy', 'Local AI'], date: littlebirdComparison.reviewed,
    readTime: '2 min read', image: littlebirdComparison.image, imageAlt: littlebirdComparison.imageAlt,
  },
  {
    path: '/coast-local-alternative/', title: coastLocalComparison.headline, excerpt: coastLocalComparison.description,
    category: 'Comparisons', tags: ['Comparisons', 'Privacy', 'Agent Guides'], date: coastLocalComparison.reviewed,
    readTime: '2 min read', image: coastLocalComparison.image, imageAlt: coastLocalComparison.imageAlt,
  },
  {
    path: '/screenpipe-alternative/', title: screenpipeComparison.headline, excerpt: screenpipeComparison.description,
    category: 'Comparisons', tags: ['Comparisons', 'Privacy', 'Agent Guides'], date: screenpipeComparison.reviewed,
    readTime: '2 min read', image: screenpipeComparison.image, imageAlt: screenpipeComparison.imageAlt,
  },
  ...articlePosts.map(post => ({ ...post, excerpt: post.description })),
].sort((a, b) => b.date.localeCompare(a.date));

const blogPostEntries = [
  ...recentPosts,
  {
    path: '/medical-dictation-mac',
    title: 'Medical dictation on your Mac',
    excerpt: 'Set up MedASR and MedGemma for local dictation, and compare the workflow with a clinical scribe.',
    category: 'Healthcare',
    tags: ['Healthcare', 'Privacy', 'Local AI'],
    date: '2026-07-06',
    readTime: '9 min read',
    image: solarpunkMedicalDictationMacUrl,
    imageAlt: 'Solarpunk medical workspace with a Mac, microphone, local transcript, and plants, with no visible human face',
  },
  {
    path: '/asr-architectures',
    title: 'Common speech-to-text architectures, explained without the fog',
    excerpt: 'CTC, RNN-T, TDT, Conformer encoders, encoder-decoder Transformers, and the surrounding systems that make local ASR useful.',
    category: 'Model Guides',
    tags: ['Model Guides', 'Local AI'],
    date: '2026-06-30',
    readTime: '11 min read',
    image: asrArchitecturesHeaderUrl,
    imageAlt: 'Abstract speech-to-text architecture diagram with audio waves flowing through multiple local ASR model paths',
  },
  {
    path: '/nvidia-parakeet-speech-to-text',
    title: searchGuides['/nvidia-parakeet-speech-to-text'].headline,
    excerpt: searchGuides['/nvidia-parakeet-speech-to-text'].description,
    category: 'Model Guides',
    tags: ['Model Guides', 'Local AI', 'Dictation'],
    date: searchGuides['/nvidia-parakeet-speech-to-text'].reviewed,
    readTime: '5 min read',
    image: nvidiaParakeetSpeechToTextHeaderUrl,
    imageAlt: 'Abstract green and charcoal Parakeet speech-to-text model header with local inference blocks and token streams',
  },
  {
    path: '/whisper-speech-to-text',
    title: 'OpenAI Whisper speech-to-text: where it still shines locally',
    excerpt: 'A practical guide to Whisper’s encoder-decoder design, multilingual strengths, local inference tradeoffs, and where it fits in muesli.',
    category: 'Model Guides',
    tags: ['Model Guides', 'Local AI', 'Dictation'],
    date: '2026-06-30',
    readTime: '9 min read',
    image: whisperSpeechToTextHeaderUrl,
    imageAlt: 'Abstract dark Whisper speech-to-text header with muesli and OpenAI marks, audio waves, and local model paths',
  },
  {
    path: '/granola-vs-muesli',
    title: granolaComparison.headline,
    excerpt: granolaComparison.subcopy,
    category: 'Comparisons',
    tags: ['Comparisons', 'Privacy', 'Meeting Notes'],
    date: '2026-06-30',
    readTime: '3 min read',
    image: solarpunkGranolaVsMuesliUrl,
    imageAlt: 'Watercolor solarpunk garden workspace comparing a sugary granola bowl with raw muesli beside a Mac and local transcript notebook',
  },
  {
    path: '/best-offline-dictation-apps-mac',
    title: searchGuides['/best-offline-dictation-apps-mac'].headline,
    excerpt: searchGuides['/best-offline-dictation-apps-mac'].description,
    category: 'Dictation',
    tags: ['Dictation', 'Privacy', 'Local AI'],
    date: searchGuides['/best-offline-dictation-apps-mac'].reviewed,
    readTime: '5 min read',
    image: solarpunkOfflineDictationUrl,
    imageAlt: 'Warm Mac writing workspace with a microphone, local speech model notes, and an unbranded laptop running offline dictation',
  },
  {
    path: '/bot-free-meeting-notes',
    title: 'Meeting notes without adding another guest to the call',
    excerpt: 'What changes when your Mac captures the meeting instead of a bot joining Zoom, Meet, or Teams on your behalf.',
    category: 'Meeting Notes',
    tags: ['Meeting Notes', 'Privacy', 'Local AI'],
    date: '2026-06-25',
    readTime: '8 min read',
    image: solarpunkLocalMeetingTranscriptionUrl,
    imageAlt: 'Solarpunk local meeting transcription workspace with a Mac, notebook, microphone, and no visible human face',
  },
  {
    path: '/apple-dictation-alternative',
    title: 'Apple Dictation is a feature. muesli is a speech workspace.',
    excerpt: 'When built-in voice typing stops being enough: local model choice, transcript history, meeting transcription, and a workflow you control.',
    category: 'Dictation',
    tags: ['Dictation', 'Local AI', 'Privacy'],
    date: '2026-06-25',
    readTime: '9 min read',
    image: solarpunkParkSpeechLawnUrl,
    imageAlt: 'Mac dictation workspace with an unbranded laptop, microphone, transcript notes, and no visible human face',
  },
  {
    path: '/local-speech-to-text-glossary',
    title: 'The local speech-to-text glossary for Mac',
    excerpt: 'ASR, VAD, diarization, neural AEC, CoreML, Apple Neural Engine, Parakeet, Whisper, and the terms behind a local speech stack.',
    category: 'Model Guides',
    tags: ['Model Guides', 'Local AI'],
    date: '2026-06-21',
    readTime: '10 min read',
    image: solarpunkLocalSpeechGlossaryUrl,
    imageAlt: 'Solarpunk technical library workspace for local speech-to-text terms with a Mac, diagrams, and no visible human face',
  },
  {
    path: '/apple-neural-engine-speech-to-text-mac',
    title: 'What Apple Silicon changes about speech-to-text on Mac',
    excerpt: 'How CoreML and the Apple Neural Engine change the latency, power, and privacy equation for local dictation and transcription.',
    category: 'Local AI',
    tags: ['Local AI', 'Model Guides', 'Dictation'],
    date: '2026-06-21',
    readTime: '9 min read',
    image: solarpunkAppleNeuralEngineSpeechUrl,
    imageAlt: 'Solarpunk Mac workspace illustrating local speech-to-text on Apple Silicon with a microphone and no visible human face',
  },
  {
    path: '/mac-dictation-app',
    title: 'What should a Mac dictation app actually do?',
    excerpt: 'A practical guide to local voice typing, paste-at-cursor workflows, model choice, privacy, and where muesli fits.',
    category: 'Dictation',
    tags: ['Dictation', 'Local AI', 'Privacy'],
    date: '2026-06-19',
    readTime: '9 min read',
    image: solarpunkParkSpeechLawnUrl,
    imageAlt: 'Solarpunk park workspace with a laptop, microphone, gardens, and local speech-to-text notes',
  },
  {
    path: '/local-meeting-transcription-mac',
    title: searchGuides['/local-meeting-transcription-mac'].headline,
    excerpt: searchGuides['/local-meeting-transcription-mac'].description,
    category: 'Meeting Notes',
    tags: ['Meeting Notes', 'Privacy', 'Local AI'],
    date: searchGuides['/local-meeting-transcription-mac'].reviewed,
    readTime: '5 min read',
    image: solarpunkLocalMeetingTranscriptionUrl,
    imageAlt: 'Solarpunk local meeting transcription workspace with a Mac, notebook, microphone, and no visible human face',
  },
  {
    path: '/offline-dictation-mac',
    title: 'Offline dictation on Mac is finally a real everyday workflow',
    excerpt: 'What offline means in practice, how local ASR models fit, and why the useful path is still speak, release, and get text where your cursor is.',
    category: 'Dictation',
    tags: ['Dictation', 'Privacy', 'Local AI'],
    date: '2026-06-20',
    readTime: '8 min read',
    image: solarpunkOfflineDictationUrl,
    imageAlt: 'Solarpunk writing studio with plants, solar structures, an unbranded laptop, and offline dictation notes',
  },
  {
    path: '/granola-alternative',
    title: searchGuides['/granola-alternative'].headline,
    excerpt: searchGuides['/granola-alternative'].description,
    category: 'Comparisons',
    tags: ['Comparisons', 'Meeting Notes', 'Privacy'],
    date: searchGuides['/granola-alternative'].reviewed,
    readTime: '5 min read',
    image: dutchWhisperUrl,
    imageAlt: 'Original Dutch Golden Age-inspired painting of two people whispering beside books and a writing desk',
  },
  {
    path: '/superwhisper-alternative',
    title: superwhisperComparison.headline,
    excerpt: superwhisperComparison.subcopy,
    category: 'Comparisons',
    tags: ['Comparisons', 'Dictation', 'Privacy'],
    date: '2026-06-25',
    readTime: '3 min read',
    image: renaissanceWhisperUrl,
    imageAlt: 'Original Renaissance-inspired painting of a scholar whispering a private message to another scholar beside a letter',
  },
  {
    path: '/wispr-flow-alternative',
    title: searchGuides['/wispr-flow-alternative'].headline,
    excerpt: searchGuides['/wispr-flow-alternative'].description,
    category: 'Comparisons',
    tags: ['Comparisons', 'Dictation', 'Privacy'],
    date: searchGuides['/wispr-flow-alternative'].reviewed,
    readTime: '5 min read',
    image: impressionistWhisperUrl,
    imageAlt: 'Original Impressionist-inspired salon painting of one person whispering an observation to another in a sunlit room',
  },
  {
    path: '/otter-ai-alternative',
    title: 'An Otter.ai alternative for meeting notes without a bot',
    excerpt: 'A Mac-first comparison for people who want meeting capture and local speech-to-text without inviting another participant into every call.',
    category: 'Comparisons',
    tags: ['Comparisons', 'Meeting Notes', 'Privacy'],
    date: '2026-06-20',
    readTime: '9 min read',
    image: edoWhisperUrl,
    imageAlt: 'Original Edo-period-inspired painting of two people whispering beside a writing desk and a moss garden',
  },
  {
    path: '/fireflies-ai-alternative',
    title: 'A Fireflies.ai alternative for local-first meeting notes',
    excerpt: 'What it looks like when meeting transcription starts on the Mac already in the call instead of with a hosted meeting assistant.',
    category: 'Comparisons',
    tags: ['Comparisons', 'Meeting Notes', 'Privacy'],
    date: '2026-06-20',
    readTime: '9 min read',
    image: solarpunkFirefliesAiAlternativeUrl,
    imageAlt: 'Solarpunk local meeting workspace with a Mac, microphone, transcript notes, and no visible human face',
  },
];

const meetingSteps = [
  {
    icon: CalendarDays,
    title: 'Start from the meeting you already have',
    body: 'muesli can surface upcoming calls from Calendar, extract meeting links, and let you join, record, or do both without sending a bot into the room.',
  },
  {
    icon: BotOff,
    title: 'Capture both sides locally',
    body: 'The app records your microphone and system audio from your own Mac, then uses local speech recognition to build the transcript.',
  },
  {
    icon: FileText,
    title: 'Turn the transcript into notes',
    body: 'Keep the raw transcript, generate structured notes with your chosen summary backend, and export notes or the full meeting as Markdown or PDF.',
  },
];

const meetingAnswerCards = [
  {
    title: 'AI meeting notes without a bot',
    body: 'muesli records from your Mac instead of joining Zoom, Meet, or Teams as another attendee.',
  },
  {
    title: 'Local meeting transcription',
    body: 'Speech-to-text runs on-device with CoreML and Apple Silicon. The transcript is created on your machine before any optional summary step.',
  },
  {
    title: 'Private meeting notes for Mac',
    body: 'Meetings, transcripts, and exports live in local app storage, with optional providers only when you ask muesli to summarize.',
  },
];

const meetingNotes = [
  {
    title: 'No bot-shaped social tax',
    body: 'Some meetings should not start with a mystery participant joining the call. muesli listens from your own computer, so the capture layer stays out of the guest list.',
  },
  {
    title: 'Raw transcript stays reviewable',
    body: 'Summaries are useful, but they are not a source of truth. muesli keeps the transcript close so you can check names, decisions, and action items before sharing notes.',
  },
  {
    title: 'Built for messy real calls',
    body: 'Meetings have interruptions, system audio, people talking over each other, and app switching. muesli is designed around that desktop reality rather than a perfect recording studio.',
  },
];

const meetingFaqItems = [
  {
    question: 'Does muesli join my meeting as a bot?',
    answer: 'No. muesli records from your Mac, using your microphone and system audio, so it does not need to appear as another participant in Zoom, Google Meet, Teams, or other calls.',
  },
  {
    question: 'Is meeting transcription local?',
    answer: 'The speech-to-text path runs on-device using Apple Silicon, CoreML, and local ASR models. Optional summaries can use services such as OpenAI, OpenRouter, ChatGPT, or Ollama depending on your setup.',
  },
  {
    question: 'Where are meeting transcripts and notes stored?',
    answer: 'muesli stores dictations, transcripts, and meeting notes in local app storage on your Mac. You can export notes, transcripts, or the full meeting as Markdown or PDF.',
  },
  {
    question: 'Can muesli capture Zoom, Google Meet, Teams, and Slack calls?',
    answer: 'muesli captures audio from your own computer rather than depending on a specific meeting provider. It is designed for common meeting surfaces such as Zoom, Google Meet, Microsoft Teams, Slack, and browser-based calls.',
  },
  {
    question: 'What permissions are needed for meeting notes?',
    answer: 'Meeting capture uses microphone permission for your voice, Screen Recording or Screen & System Audio Recording for computer audio, and optional Calendar access for upcoming meeting detection. Camera state may help detect active meetings, but muesli is not recording video.',
  },
  {
    question: 'Are AI meeting notes always accurate?',
    answer: 'No transcript or summary system should be treated as perfect. Review the transcript and generated notes before relying on them as a record, sending them to teammates, or using them for decisions.',
  },
];

const localFirstAnswerCards = [
  {
    title: 'Local-first AI for Mac',
    body: 'muesli treats speech-to-text as a Mac-level feature. Dictation and transcription start on your device, not in a hosted speech pipeline.',
  },
  {
    title: 'Private speech-to-text by default',
    body: 'Everyday voice input should not require uploading raw audio before it becomes text.',
  },
  {
    title: 'Open-source and inspectable',
    body: 'The app is public on GitHub, so model routing, permissions, paste behavior, and local storage choices can be inspected instead of guessed.',
  },
];

const localFirstPrinciples = [
  {
    title: 'Transcribe on the device',
    body: 'Speech-to-text should feel like part of the operating system: speak, transcribe locally, paste or save the text.',
  },
  {
    title: 'Use cloud GPUs for harder work',
    body: 'Use the cloud for heavier reasoning, summaries, downloads, and integrations. Do not use it as the default path for basic transcription.',
  },
  {
    title: 'Inspectability over slogans',
    body: '“Private” means more when the code, storage model, permissions, and integration boundaries are visible. muesli is open-source so those claims can be checked.',
  },
];

const localFirstStack = [
  ['Apple Silicon', 'Runs speech models on the Mac instead of sending every utterance to a server.'],
  ['CoreML + Neural Engine', 'Keeps supported ASR models fast and Mac-native instead of wrapping a web app.'],
  ['Local storage', 'Dictations, transcripts, and meeting records stay in app storage on the machine.'],
  ['Optional providers', 'Cloud summaries and integrations are explicit choices, not the default transcription path.'],
];

const localFirstFaqItems = [
  {
    question: 'What does local-first mean for muesli?',
    answer: 'It means speech-to-text runs on your Mac first. Dictation and meeting transcription start with on-device models and local app storage, not a hosted speech-to-text API.',
  },
  {
    question: 'Does muesli work without the cloud?',
    answer: 'Normal dictation and local transcription can run after models are installed. The network is still useful for downloads, updates, calendar integrations, and optional summaries.',
  },
  {
    question: 'Is muesli open-source?',
    answer: 'Yes. muesli is open-source, so the app behavior, model choices, macOS permissions, and storage decisions can be inspected on GitHub.',
  },
  {
    question: 'Why does local-first matter for voice?',
    answer: 'Voice often contains names, customer details, private thoughts, and unfinished work. Basic transcription should not require sending that raw audio to another service.',
  },
  {
    question: 'What data is still sent to third-party services?',
    answer: 'Optional features can send data to services you configure, such as OpenAI, OpenRouter, ChatGPT, Google Calendar, or model/download providers. Those integrations are separate from the default local transcription path.',
  },
  {
    question: 'Is muesli a native Mac app?',
    answer: 'Yes. muesli is a native macOS app built for Apple Silicon, CoreML, and the Apple Neural Engine rather than an Electron wrapper around a cloud transcription service.',
  },
];

const tweetTestimonials = [
  'https://twitter.com/dbreunig/status/2098070473062109425',
  'https://twitter.com/anshulbhide/status/2053999514101714944',
  'https://twitter.com/FracSlap/status/2053622908073730179',
  'https://twitter.com/azrulrhm/status/2053997949987041647',
  'https://twitter.com/asmartpanda/status/2034237473069674846',
  'https://twitter.com/shantanugoel/status/2034151360376279316',
  'https://twitter.com/anirudhamudan/status/2036855462180876616',
  'https://twitter.com/arcane_bloom/status/2036775141351547080',
];

function TweetWall() {
  const wallRef = useRef(null);

  useEffect(() => {
    const wall = wallRef.current;
    const cards = [...wall.children];
    let frame;
    const layout = () => {
      const width = wall.clientWidth;
      const columns = width >= 1000 ? 3 : width >= 640 ? 2 : 1;
      const gap = 10;
      const cardWidth = (width - gap * (columns - 1)) / columns;
      wall.classList.add('tweet-wall-packed');
      cards.forEach((card) => { card.style.width = `${cardWidth}px`; });
      const sizes = cards.map((card) => card.getBoundingClientRect().height + gap);
      const heights = Array(columns).fill(0);
      const assignments = sizes.map((size) => {
        const column = heights.indexOf(Math.min(...heights));
        heights[column] += size;
        return column;
      });

      // Improve the whole wall after greedy placement, including its bottom edge.
      // Moves and swaps preserve complete embeds and order within each column.
      let improved = true;
      while (improved && columns > 1) {
        improved = false;
        for (let i = 0; i < cards.length; i += 1) {
          for (let j = i + 1; j < cards.length + columns; j += 1) {
            const from = assignments[i];
            const to = j < cards.length ? assignments[j] : j - cards.length;
            if (from === to) continue;
            const transfer = sizes[i] - (j < cards.length ? sizes[j] : 0);
            const before = heights[from] ** 2 + heights[to] ** 2;
            const after = (heights[from] - transfer) ** 2 + (heights[to] + transfer) ** 2;
            if (after >= before - 1) continue;
            heights[from] -= transfer;
            heights[to] += transfer;
            assignments[i] = to;
            if (j < cards.length) assignments[j] = from;
            improved = true;
          }
        }
      }
      // Keep the featured tweet in the first column at every breakpoint.
      const firstColumn = assignments[0];
      const offsets = Array(columns).fill(0);
      cards.forEach((card, index) => {
        const assigned = assignments[index];
        const column = assigned === firstColumn ? 0 : assigned === 0 ? firstColumn : assigned;
        card.style.left = `${column * (cardWidth + gap)}px`;
        card.style.top = `${offsets[column]}px`;
        offsets[column] += sizes[index];
      });
      wall.style.height = `${Math.max(...heights) - gap}px`;
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(layout);
    };
    // X adjusts iframe heights after load and when quoted media becomes ready.
    const observer = new ResizeObserver(schedule);
    observer.observe(wall);
    cards.forEach((card) => observer.observe(card));
    schedule();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      wall.classList.remove('tweet-wall-packed');
      wall.style.removeProperty('height');
      cards.forEach((card) => {
        for (const property of ['width', 'left', 'top']) card.style.removeProperty(property);
      });
    };
  }, []);

  return (
    <div className="tweet-wall" ref={wallRef}>
      {tweetTestimonials.map((tweetUrl) => (
        <article className="tweet-card" key={tweetUrl}>
          <blockquote className="twitter-tweet" data-dnt="true" data-theme="light">
            <a href={tweetUrl}>View this post on X</a>
          </blockquote>
        </article>
      ))}
    </div>
  );
}

const faqItems = supportFaqItems;

const workflow = [
  'Speak in the flow of work',
  'muesli listens from your Mac',
  'Paste, summarize, or revisit later',
];

const speechSamples = [
  'I should follow up after lunch...',
  'Why would you do this in the cloud?',
  'How are you so fast?',
  "I don't know what I would do without muesli.",
  'Turn that into action items.',
];

const iosProductFaqItems = [
  {
    question: 'How does local speech-to-text work on iPhone?',
    answer: 'You choose and download a Parakeet or Whisper model, then muesli runs core transcription on the iPhone. The first model download and preparation need an internet connection; ordinary transcription can run locally afterward.',
  },
  {
    question: 'Can I record and transcribe voice notes offline?',
    answer: 'Yes. After a local model is installed, voice note recording and core transcription can work without an internet connection. Model downloads, optional iCloud sync, and optional AI summaries still need a connection.',
  },
  {
    question: 'Can muesli transcribe in-person meetings?',
    answer: 'Yes. muesli records an in-person meeting from the iPhone microphone, builds the transcript with the selected local model, and keeps the recording and transcript on the phone by default. You are responsible for obtaining any consent required before recording another person.',
  },
  {
    question: 'How does the muesli keyboard dictate into other apps?',
    answer: 'The keyboard creates a dictation request and opens the muesli app. The main app handles microphone access, recording, and local transcription, then returns the result through the shared App Group so the keyboard can insert it into the original text field.',
  },
  {
    question: 'What does Full Access allow the keyboard to do?',
    answer: 'Full Access lets the keyboard extension exchange the dictation request, status, and finished text with the muesli app through the shared App Group. The keyboard extension does not record audio itself, and muesli does not use Full Access to collect everything you type.',
  },
  {
    question: 'What information stays on my iPhone?',
    answer: 'Voice recordings, downloaded speech models, transcript history, meeting records, and personal dictionary data stay on the iPhone by default. You can delete saved content and remove downloaded models from the app.',
  },
  {
    question: 'Which features optionally use iCloud or another provider?',
    answer: 'Private iCloud sync can copy text history between your iPhone and Mac; audio and speech models are not synced. If you request an AI summary, transcript text is sent to the OpenRouter or ChatGPT provider you connected. TelemetryDeck receives anonymized, privacy-preserving aggregate telemetry about app interactions and health.',
  },
];

const iosFeaturePillars = [
  [Mic2, 'Private voice notes', 'Capture quick thoughts or longer recordings, keep the original audio locally, and revisit a searchable transcript.'],
  [AudioWaveform, 'In-person meetings', 'Record the room from your iPhone microphone and keep the transcript available beneath any optional summary.'],
  [Keyboard, 'Dictation keyboard', 'Start a request from another app, record and transcribe in muesli, then insert the result back where you were writing.'],
  [BookOpen, 'Personal dictionary', 'Teach muesli names, brands, acronyms, and phrase corrections that matter to the way you speak.'],
  [Cpu, 'Local model choice', 'Choose Parakeet or Whisper based on language, accuracy, speed, and storage needs.'],
  [Sparkles, 'Optional summaries', 'Connect OpenRouter or ChatGPT only when you want a meeting summary from a transcript you already control.'],
];

const iosProcessingRows = [
  ['Voice recording', 'On device'],
  ['Core transcription', 'On device'],
  ['Transcript history', 'Local storage'],
  ['Personal dictionary', 'Local storage'],
  ['iCloud text sync', 'Optional Apple service'],
  ['AI summaries', 'Optional provider'],
  ['Product analytics', 'Anonymized aggregate telemetry'],
];

const iosScreens = [
  [iosLiveVoiceNoteUrl, 'Voice note recording', 'Record a thought, keep the audio close, and use the scratchpad while you speak.'],
  [iosLiveMeetingUrl, 'Live in-person meeting', 'Capture a room from the iPhone microphone without inviting a meeting bot.'],
  [iosKeyboardUrl, 'muesli keyboard', 'Bring local dictation into the text field inside another iPhone app.'],
  [iosLocalControlUrl, 'Local model selection', 'Pick the on-device model that matches your language, speed, and storage needs.'],
  [iosDictionaryUrl, 'Personal dictionary', 'Correct names, acronyms, and phrases the way you actually use them.'],
  [iosVoiceNotesHomeUrl, 'Voice note history', 'Keep recent recordings and transcripts organized on the phone.'],
];

const iosHelpSections = [
  ['Getting started with muesli on iPhone', 'Open muesli, complete onboarding, allow microphone access, and download a local transcription model. Core voice notes and meeting transcription do not require an account.'],
  ['Allowing microphone access', 'Choose Allow when iOS asks for microphone access. If you denied it, open Settings > Privacy & Security > Microphone and enable muesli, then return to the app.'],
  ['Downloading a transcription model', 'Open Settings > Models and choose a Parakeet or Whisper model. Keep muesli open and connected during the first download and preparation. Available choices range from lighter models around 153 MB to larger models around 1.5 GB.'],
  ['Using transcription without an internet connection', 'Download and prepare a model before going offline. Recording and core transcription can then run locally. iCloud sync, model downloads, and optional AI summaries still require a network connection.'],
  ['Recording and recovering a voice note', 'Start a Voice Note, speak, then stop to save and transcribe it. Long recordings save audio locally as they progress. If transcription is interrupted, reopen muesli and check Recent Voice Notes for the saved recording or pending result.'],
  ['Recording an in-person meeting', 'Open Meetings, give the session a title, and start recording. Keep the iPhone near the people speaking and leave muesli active. Obtain any notice or consent required where you are recording.'],
  ['Installing the muesli keyboard', 'Open iOS Settings > General > Keyboard > Keyboards > Add New Keyboard, choose muesli, then select muesli in the keyboard list. Return to a text field and switch keyboards with the globe key.'],
  ['Enabling Full Access', 'In iOS Settings > General > Keyboard > Keyboards > muesli, enable Allow Full Access. This lets the keyboard and main app exchange a request and finished result through their shared App Group.'],
  ['Understanding the keyboard-to-app handoff', 'The keyboard extension does not record audio. Tapping its microphone creates a request and opens muesli, where microphone access, recording, and local transcription are handled. The result is returned through the shared App Group and inserted by the keyboard.'],
  ['Managing saved audio and transcripts', 'Voice notes, meeting recordings, transcripts, and history are stored locally by default. Use the delete controls in the relevant detail screen to remove content. Audio is not included in optional iCloud text sync.'],
  ['Using the personal dictionary', 'Open Settings > Dictionary to add names, brands, acronyms, and phrase corrections. You can also configure filler-word removal. Dictionary data stays in local app storage by default.'],
  ['Enabling optional iCloud sync', 'Open Settings > Sync and turn on private iCloud sync while signed in to iCloud. muesli can sync voice-note text, meeting transcripts, notes, and summaries between iPhone and Mac. Audio and downloaded models are not synced.'],
  ['Connecting optional summary providers', 'Open Settings > Summaries. Add an OpenRouter API key or sign in with ChatGPT. A provider receives transcript text only when you ask muesli to generate a summary. Local recording and transcription do not need a summary provider.'],
  ['Troubleshooting model downloads', 'Check available device storage and network access, keep muesli in the foreground, and retry from Settings > Models. If a partial model remains, remove it from the model manager and start the download again.'],
  ['Troubleshooting missing transcripts', 'Confirm a local model shows as ready, then check the relevant Voice Note or Meeting detail. If the recording exists, reconnect power if needed and reopen muesli so a pending local transcription can resume.'],
  ['Troubleshooting keyboard handoff', 'Confirm muesli Keyboard is selected, Full Access is enabled, and muesli can open from the keyboard. If the result does not return, switch back to muesli, finish the request, then return to the original text field and select the muesli keyboard again.'],
  ['Contacting support', 'Email pranav@muesli.works with your iOS version, iPhone model, selected transcription model, and the step that failed. Do not send private recordings or transcripts unless you intentionally choose to share them.'],
];

const legalPages = {
  ...windowsLegalPages,
  '/privacy': {
    title: 'Privacy Policy',
    updated: 'July 14, 2026',
    intro: 'This policy covers muesli for macOS, muesli for iPhone, the muesli keyboard, muesli.works, and optional connected features. Core speech transcription runs locally on your device after a model is installed. Connected features are optional and are described separately below.',
    sections: [
      {
        title: 'Scope of This Policy',
        body: [
          'muesli provides dictation, voice notes, meeting transcription, and meeting notes on macOS and iOS. The Mac app records dictation and computer-based meetings. The iPhone app records voice notes and in-person meetings and can return dictated text to other apps through the optional muesli keyboard.',
        ],
      },
      {
        title: 'What muesli Processes Locally',
        body: [
          'muesli stores application data locally on your Mac or iPhone unless you explicitly enable an optional connected service. The default speech-to-text path does not send recordings to muesli servers.',
        ],
        bullets: [
          'Voice recordings captured for dictation, voice notes, and meetings',
          'Transcripts, dictation history, meeting records, notes, and personal dictionary entries',
          'Configuration and preferences stored in local application storage',
          'Downloaded speech models cached on your device',
          'OAuth tokens and connected-service credentials stored in Apple Keychain where applicable',
        ],
      },
      {
        title: 'Voice Recordings and Transcripts',
        body: [
          'Recordings and transcripts stay in muesli’s local application storage by default. On iPhone, you can choose whether original voice-note audio is retained. Meeting recordings and transcripts remain local unless you deliberately export, share, sync eligible text through iCloud, or request a summary from a connected provider.',
        ],
      },
      {
        title: 'Local Model Downloads',
        body: [
          'muesli downloads speech model assets from their distribution hosts when you select a model. The provider can receive ordinary network information associated with that download, such as an IP address. Once prepared, the model runs locally for core transcription. Models can be removed from the app to reclaim storage.',
        ],
      },
      {
        title: 'muesli Keyboard and Full Access',
        body: [
          'The iOS keyboard extension does not record audio. It creates a dictation request and opens the muesli app, where microphone access, recording, and local transcription are handled. Full Access lets the extension exchange that request, status, and finished text with the containing app through a shared App Group. muesli does not use Full Access to collect everything you type.',
        ],
      },
      {
        title: 'Shared App Group Storage',
        body: [
          'The muesli iPhone app and muesli keyboard use an Apple App Group container for the minimum data needed to coordinate a dictation handoff, including request state and the completed result. This storage is accessible to the muesli app and its keyboard extension, not to unrelated apps.',
        ],
      },
      {
        title: 'Camera Access and Setup QR Codes',
        body: [
          'On iPhone, camera access is optional and used only to scan a setup QR code shown by muesli on your Mac. The QR code starts setup; eligible text sync then uses your private iCloud account. muesli does not use the camera to record meetings.',
        ],
      },
      {
        title: 'Optional iCloud and CloudKit Sync',
        body: [
          'If you enable private iCloud sync, muesli can sync voice-note text, meeting transcripts, notes, and summaries through the iCloud account signed in on your Apple devices. Voice recordings and downloaded speech models are not synced. Apple processes the synced data under its own terms and privacy policy.',
        ],
      },
      {
        title: 'Optional Cloud Services',
        body: [
          'muesli includes optional integrations that require explicit user action. When enabled, the data needed for that feature is sent directly to the selected provider.',
        ],
        bullets: [
          'OpenAI API, OpenRouter, or ChatGPT may receive meeting transcript text for optional AI meeting summaries.',
          'Google Calendar may be used to read upcoming meeting event metadata and meeting links.',
          'Sparkle or GitHub-hosted update checks may be used to discover new app releases.',
        ],
      },
      {
        title: 'Google Calendar Integration',
        body: [
          'If you connect Google Calendar, muesli requests read-only calendar access so it can show upcoming meetings and help start recordings. Calendar data is used for meeting detection and display inside the app. You can revoke access from your Google Account permissions page.',
        ],
      },
      {
        title: 'Device Permissions',
        body: [
          'muesli requests platform permissions only for product features you use.',
        ],
        bullets: [
          'Microphone for Mac dictation, iPhone voice notes, and meeting audio',
          'Screen Recording or Screen & System Audio Recording for Mac system audio capture during meetings',
          'Accessibility and Input Monitoring for Mac paste and global hotkey behavior',
          'Calendar for optional upcoming-meeting features on Mac',
          'Camera on iPhone for optional Mac setup QR scanning',
        ],
      },
      {
        title: 'Privacy-Preserving Aggregate Telemetry',
        body: [
          'muesli uses TelemetryDeck to understand broad feature usage, device compatibility, failures, and app health. Events can include app version, iOS version, device family or model, feature state, and sanitized error categories. Analytics do not include audio, transcripts, meeting notes, dictionary content, calendar content, screen content, or other personal text.',
        ],
      },
      {
        title: 'Data Retention and Deletion',
        body: [
          'Local content remains on your device until you delete it, remove the app and its data, or use a platform storage control. Connected providers and Apple may retain data according to their own policies. Deleting local content does not automatically delete a copy you previously exported, shared, synced, or sent to a summary provider.',
        ],
      },
      {
        title: 'Tracking and Advertising',
        body: [
          'muesli does not sell personal information and does not use recordings or transcript content for advertising. muesli does not use cross-app tracking for targeted advertising.',
        ],
      },
      {
        title: 'Security',
        body: [
          'muesli reduces exposure by keeping core transcription and local content on the device by default and by storing credentials in Apple Keychain where applicable. No software or storage system can guarantee absolute security. Keep your devices, Apple account, provider accounts, and backups protected.',
        ],
      },
      {
        title: 'Open Source',
        body: [
          'muesli is open source under the MIT license. You can inspect the code and releases on GitHub.',
        ],
      },
      {
        title: 'Children’s Privacy',
        body: [
          'muesli is not directed to children under 13, and we do not knowingly collect personal information from children.',
        ],
      },
      {
        title: 'Changes to This Policy',
        body: [
          'If this policy changes, the updated version will be posted on this page with a revised date.',
        ],
      },
      {
        title: 'Contact',
        body: [
          'For privacy questions, email pranav@muesli.works.',
        ],
      },
    ],
  },
  '/terms': {
    title: 'Terms of Service',
    updated: 'July 14, 2026',
    intro: 'These terms cover muesli for macOS and iOS, the muesli keyboard, muesli.works, downloads, local model assets, and optional connected services.',
    sections: [
      {
        title: 'Acceptance of Terms',
        body: [
          'By downloading, installing, or using muesli, you agree to these terms. If you do not agree, do not use the application.',
        ],
      },
      {
        title: 'muesli for macOS and iOS',
        body: [
          'muesli provides local-first dictation, voice notes, meeting transcription, and meeting notes on supported Apple devices. Platform features differ: the Mac app can capture computer audio, while the iPhone app records from its microphone and can coordinate dictation with the muesli keyboard.',
        ],
      },
      {
        title: 'Eligibility',
        body: [
          'You must be legally able to accept these terms. If you use muesli for an organization, you represent that you have authority to do so and that your use follows the organization’s rules.',
        ],
      },
      {
        title: 'License and Open-Source Components',
        body: [
          'muesli is distributed under the MIT License. The source code is available on GitHub. Your rights to use, copy, modify, merge, publish, distribute, sublicense, or sell copies of the software are governed by that license.',
        ],
      },
      {
        title: 'User Content and Ownership',
        body: [
          'You retain ownership of recordings, transcripts, notes, dictionary entries, and other content you create with muesli. You grant only the permissions needed for features you deliberately use, such as processing eligible text through iCloud or sending transcript text to a summary provider.',
        ],
      },
      {
        title: 'User Responsibilities',
        body: [
          'You are responsible for how you use muesli and for the content you record, transcribe, summarize, export, or share.',
        ],
        bullets: [
          'Comply with laws that apply to recording conversations, meetings, calls, system audio, and other people’s speech in your jurisdiction.',
          'Obtain any consent required before recording or transcribing another person.',
          'Review generated transcripts and summaries before relying on them as records.',
          'Secure your device and the local data stored by muesli.',
        ],
      },
      {
        title: 'Recording Consent and Local Laws',
        body: [
          'You are responsible for obtaining any consent required before recording or transcribing another person. Recording and wiretap laws vary by jurisdiction and context. muesli does not determine whether a particular recording is lawful for you.',
        ],
      },
      {
        title: 'On-Device Models and Downloaded Assets',
        body: [
          'Speech models and related assets can be large, may come from third-party repositories, and may have their own license terms. Model availability, accuracy, storage size, hardware compatibility, and performance can change. You are responsible for the network and device storage used to download them.',
        ],
      },
      {
        title: 'iCloud and Apple Services',
        body: [
          'Optional iCloud sync, App Groups, Keychain, App Store distribution, and other Apple services are governed by Apple’s terms and availability. muesli cannot guarantee that Apple services will be uninterrupted or that every platform feature will remain available on every operating-system version.',
        ],
      },
      {
        title: 'Purchases and Future Paid Features',
        body: [
          'muesli does not promise a particular future pricing model. If a paid feature, purchase, or subscription is offered, its price and additional terms will be shown before you buy it through the applicable purchase flow.',
        ],
      },
      {
        title: 'Acceptable Use',
        body: [
          'Do not use muesli to violate law, infringe rights, bypass consent requirements, distribute malware, interfere with the service, or access another person’s device, account, recordings, or content without authorization.',
        ],
      },
      {
        title: 'No Professional Advice',
        body: [
          'muesli transcripts, summaries, action items, meeting notes, and exports are for informational and productivity purposes only. They are not legal, medical, financial, HR, compliance, or other professional advice.',
        ],
      },
      {
        title: 'AI Output Accuracy',
        body: [
          'Speech recognition, speaker diarization, summaries, action items, and generated notes may be inaccurate, incomplete, mislabeled, delayed, or missing context. You are responsible for reviewing and verifying outputs before relying on them, sharing them, or using them as records.',
        ],
      },
      {
        title: 'Third-Party Services',
        body: [
          'Optional integrations and externally hosted resources are governed by the terms and privacy policies of their respective providers. This may include OpenAI, OpenRouter, ChatGPT, Google Calendar, GitHub Releases, model repositories, and downloaded model providers. muesli is not responsible for the availability, accuracy, security, pricing, policy changes, or continued operation of third-party services.',
        ],
      },
      {
        title: 'Google Calendar Integration',
        body: [
          'When you connect Google Calendar, muesli requests read-only access to calendar events for meeting detection and display. muesli’s use and transfer of information received from Google APIs is intended to comply with the Google API Services User Data Policy, including Limited Use requirements.',
        ],
      },
      {
        title: 'Availability, Updates, and Compatibility',
        body: [
          'muesli may change, remove, rename, limit, or stop maintaining features, models, integrations, release channels, downloads, documentation, or update mechanisms at any time.',
        ],
      },
      {
        title: 'Export Control and Restricted Use',
        body: [
          'You are responsible for complying with applicable export control, sanctions, trade, and restricted-use laws. You may not use muesli or optional connected services where such use is prohibited by applicable law or by the terms of a connected provider.',
        ],
      },
      {
        title: 'Termination or Limitation',
        body: [
          'muesli is local software, but access to website downloads, update feeds, OAuth integrations, connected services, support channels, or related infrastructure may be limited, suspended, discontinued, or refused for misuse, legal risk, security risk, or operational reasons.',
        ],
      },
      {
        title: 'Disclaimer of Warranties',
        body: [
          'muesli is provided “as is,” without warranty of any kind. Speech recognition accuracy depends on audio quality, language, model behavior, system conditions, and user configuration.',
        ],
      },
      {
        title: 'Limitation of Liability',
        body: [
          'To the maximum extent permitted by law, the authors and copyright holders of muesli are not liable for claims, damages, or other liability arising from use of the software, website, downloads, or optional integrations.',
        ],
      },
      {
        title: 'Changes to These Terms',
        body: [
          'These terms may be updated from time to time. The updated version will be posted on this page with a revised date. Continued use of muesli after changes means you accept the updated terms.',
        ],
      },
      {
        title: 'Governing Law',
        body: [
          'These terms are governed by applicable law without regard to conflict-of-law principles. Mandatory consumer protections and rights that apply where you live are not excluded by these terms.',
        ],
      },
      {
        title: 'Contact',
        body: [
          'For questions about these terms, email pranav@muesli.works.',
        ],
      },
    ],
  },
};

export const prerenderRoutes = [...featureRoutes, ...articlePosts.map(post => post.path), ...docsRoutes, '/', '/windows', '/brand', '/ios', '/help/ios', ...Object.keys(legalPages), '/blog', '/on-device-dictation', '/mac-dictation-app', '/best-dictation-apps-mac', '/best-offline-dictation-apps-mac', '/offline-dictation-mac', '/apple-neural-engine-speech-to-text-mac', '/local-speech-to-text-glossary', '/asr-architectures', '/nvidia-parakeet-speech-to-text', '/whisper-speech-to-text', '/medical-dictation-mac', '/for-lawyers', '/for-therapists', '/for-journalists', '/local-meeting-transcription-mac', '/bot-free-meeting-notes', '/apple-dictation-alternative', '/granola-alternative', '/granola-vs-muesli', '/littlebird-alternative', '/coast-local-alternative', '/screenpipe-alternative', '/superwhisper-alternative', '/wispr-flow-alternative', '/otter-ai-alternative', '/fireflies-ai-alternative', '/meeting-notes', '/local-first-ai', '/help', '/changelog'];

export const routeMeta = siteData.routes;

function normalizePath(pathname = '/') {
  const path = pathname.replace(/\/+$/, '') || '/';

  if (path === '/privacy.html') return '/privacy';
  if (path === '/terms.html') return '/terms';

  return path;
}

function setCanonicalUrl(path = '/') {
  const canonical = `https://muesli.works${path === '/' ? '/' : path}`;
  let link = document.querySelector('link[rel="canonical"]');

  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }

  link.href = canonical;
}

function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function pageSchema(path, type = 'WebPage') {
  const meta = routeMeta[path] || routeMeta['/'];
  return {
    '@type': type,
    '@id': `${meta.canonical}#webpage`,
    url: meta.canonical,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': `${siteData.siteUrl}/#website` },
  };
}

function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${siteData.siteUrl}/#organization`,
    name: siteData.name,
    legalName: siteData.legalName,
    url: siteData.siteUrl,
    logo: siteData.logoUrl,
    sameAs: sameAsLinks,
  };
}

function softwareSchema(path = '/') {
  if (path === '/windows' || windowsLegalPages[path]) {
    return {
      '@type': 'SoftwareApplication',
      '@id': windowsProduct.url + '#software',
      name: windowsProduct.name,
      url: windowsProduct.url,
      image: routeMeta['/windows'].ogImage,
      description: routeMeta['/windows'].description,
      operatingSystem: windowsProduct.operatingSystem,
      applicationCategory: siteData.applicationCategory,
      softwareRequirements: windowsProduct.softwareRequirements,
      featureList: windowsProduct.keyFacts,
      downloadUrl: windowsProduct.downloadUrl,
      codeRepository: windowsProduct.repositoryUrl,
      publisher: { '@id': siteData.siteUrl + '/#organization' },
    };
  }

  if (path === '/ios' || path === '/help/ios') {
    return {
      '@type': 'SoftwareApplication',
      '@id': `${siteData.siteUrl}/ios#software`,
      name: siteData.iosProduct.name,
      applicationCategory: siteData.iosProduct.applicationCategory,
      operatingSystem: siteData.iosProduct.operatingSystem,
      softwareRequirements: siteData.iosProduct.operatingSystem,
      url: siteData.iosUrl,
      codeRepository: siteData.iosRepositoryUrl,
      image: siteData.logoUrl,
      description: routeMeta['/ios'].description,
      featureList: siteData.iosProduct.keyFacts,
      publisher: { '@id': `${siteData.siteUrl}/#organization` },
    };
  }

  return {
    '@type': 'SoftwareApplication',
    '@id': `${siteData.siteUrl}/#software`,
    name: siteData.name,
    applicationCategory: siteData.applicationCategory,
    operatingSystem: siteData.operatingSystem,
    softwareRequirements: siteData.softwareRequirements,
    url: `${siteData.siteUrl}/`,
    downloadUrl: siteData.downloadUrl,
    codeRepository: siteData.repositoryUrl,
    image: siteData.ogImageUrl,
    description: siteData.description,
    featureList: siteData.keyFacts,
    publisher: { '@id': `${siteData.siteUrl}/#organization` },
  };
}

function breadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${items[items.length - 1].url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function faqSchema(path, items) {
  return {
    '@type': 'FAQPage',
    '@id': `${routeMeta[path].canonical}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.command ? `${item.answer} Command: ${item.command}` : item.answer,
      },
    })),
  };
}

function baseStructuredData(path, extras = []) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationSchema(),
      {
        '@type': 'WebSite',
        '@id': `${siteData.siteUrl}/#website`,
        url: `${siteData.siteUrl}/`,
        name: siteData.name,
        description: path.startsWith('/windows') ? 'Open-source dictation and meeting transcription for Mac and Windows.' : siteData.description,
        publisher: { '@id': `${siteData.siteUrl}/#organization` },
      },
      softwareSchema(path),
      pageSchema(path),
      ...extras,
    ],
  };
}

function pageBreadcrumb(path, name) {
  return breadcrumbSchema([
    { name: 'muesli', url: `${siteData.siteUrl}/` },
    { name, url: routeMeta[path].canonical },
  ]);
}

function PixelGarden() {
  return (
    <div className="pixel-garden" aria-label="Animated local speech workflow with a laptop and floating muesli capture icon">
      <div className="sun" />
      <div className="cloud cloud-one" />
      <div className="cloud cloud-two" />
      <div className="hill hill-back" />
      <div className="hill hill-front" />
      <div className="garden-grid" />
      <div className="talker" aria-hidden="true">
        <div className="talker-face">
          <span className="eye eye-left" />
          <span className="eye eye-right" />
          <span className="mouth" />
        </div>
        <div className="speech-bubble">
          {speechSamples.map((sample) => (
            <span key={sample}>{sample}</span>
          ))}
        </div>
      </div>
      <div className="paste-stream" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="note-window">
        <div className="window-top">
          <span />
          <span />
          <span />
        </div>
        <div className="dictation-field">
          <strong>Notes</strong>
          <p className="typed-text">
            {speechSamples.map((sample) => (
              <span key={sample}>{sample.replace('...', '.')}</span>
            ))}
          </p>
          <i className="paste-cursor" />
        </div>
        <div className="spark-note">
          <Sparkles size={14} />
          pasted locally
        </div>
        <div className="laptop-base" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="floating-capture">
        <img className="capture-icon" src={iconUrl} alt="muesli local speech-to-text app icon" />
        <div className="capture-status">
          <span>listening</span>
          <div className="mini-wave">
            <b />
            <b />
            <b />
            <b />
          </div>
        </div>
      </div>
    </div>
  );
}

function XLogo(props) {
  return (
    <svg viewBox="0 0 1200 1227" aria-hidden="true" focusable="false" {...props}>
      <path d="M714.163 519.284 1160.89 0h-105.86L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284h.026ZM569.165 687.828l-47.468-67.894L144.011 79.694h162.604l304.797 435.991 47.468 67.894 396.2 566.721H892.476L569.165 687.854v-.026Z" />
    </svg>
  );
}

function LinkedInLogo(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.85-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.554V9h3.565v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

function YouTubeLogo(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path d="M23.5 6.2a3.03 3.03 0 0 0-2.13-2.14C19.5 3.56 12 3.56 12 3.56s-7.5 0-9.37.5A3.03 3.03 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.03 3.03 0 0 0 2.13 2.14c1.87.5 9.37.5 9.37.5s7.5 0 9.37-.5a3.03 3.03 0 0 0 2.13-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  );
}

// Keep this curated list fixed in size. The full inventory belongs on /blog.
const footerDirectoryColumns = [
  { title: 'Product', links: [
    ['Dictation', '/on-device-dictation'],
    ['Meeting notes', '/meeting-notes'],
    ['muesli for iPhone', '/ios'],
    ['Download', '/download/'],
  ] },
  { title: 'Explore', links: [
    ['All guides', '/blog/#guides'],
    ['All comparisons', '/blog/#comparisons'],
    ['Granola alternative', '/granola-alternative'],
    ['Wispr Flow alternative', '/wispr-flow-alternative'],
  ] },
  { title: 'Resources', links: [
    ['Help', '/help'],
    ['iPhone help', '/help/ios'],
    ['Releases', '/changelog'],
    ['Agent CLI docs', '/docs/'],
  ] },
  { title: 'Company', links: [
    ['Privacy', '/privacy'],
    ['Terms', '/terms'],
    ['X', 'https://x.com/fastspeech2text'],
    ['LinkedIn', 'https://www.linkedin.com/company/mueslios/'],
  ] },
];

const windowsFooterColumns = [
  { title: 'Product', links: [
    ['Dictation', '/windows#dictation'], ['Meeting notes', '/windows#meeting-notes'],
    ['Chat', '/windows#chat'], ['Microsoft Store', windowsProduct.downloadUrl],
  ] },
  { title: 'Platforms', links: [
    ['macOS', '/mac'], ['Windows', '/windows'], ['iPhone', '/ios'],
  ] },
  { title: 'Resources', links: [
    ['Windows help', '/windows#faq'], ['Report an issue', windowsProduct.repositoryUrl + '/issues'], ['Blog', '/blog'],
  ] },
  { title: 'Company', links: [
    ['Privacy', '/windows/privacy'], ['Terms', '/windows/terms'],
    ['X', siteData.xUrl], ['LinkedIn', siteData.linkedinUrl],
  ] },
];

function FooterSocialLinks({ windows }) {
  return (
    <div className="ending-socials" aria-label="muesli social links">
      <a href={siteData.xUrl} aria-label="muesli on X"><XLogo /></a>
      <a href={siteData.linkedinUrl} aria-label="muesli on LinkedIn"><LinkedInLogo /></a>
      <a href="https://www.youtube.com/@MuesliHQ" aria-label="muesli on YouTube"><YouTubeLogo /></a>
      <a href={windows ? windowsProduct.repositoryUrl : siteData.repositoryUrl} aria-label="muesli on GitHub"><Github /></a>
    </div>
  );
}

function GardenDownload({ windows }) {
  return (
    <section className="garden-download" aria-labelledby="garden-download-title">
      <img className="garden-download-art" src="/images/muesli-footer-garden.webp" alt="" loading="lazy" />
      <div className="garden-download-copy">

        <h2 id="garden-download-title">Right to Free<br />Speech to Text</h2>
        {windows ? <>
          <p>Dictate your next idea. Keep a transcript of your next conversation. It all starts on your PC.</p>
          <a className="garden-download-button download-cta" href={windowsProduct.downloadUrl}><img src={iconUrl} alt="" />Get for Windows <ArrowRight size={18} /></a>
          <small>Free and open source · Windows x64</small>
        </> : <>
          <p>Dictate your next idea. Keep a transcript of your next conversation. It all starts on your Mac.</p>
          <a className="garden-download-button download-cta" href={downloadUrl}><img src={iconUrl} alt="" />Download muesli <ArrowRight size={18} /></a>
          <small>Free and open source · For Apple Silicon Macs</small>
        </>}
      </div>
    </section>
  );
}

function SiteEnding({ windows = false }) {
  return (
    <div className="garden-ending-wrap">
      <GardenDownload windows={windows} />
      <SiteFooterDirectory windows={windows} />
    </div>
  );
}

function SiteFooterDirectory({ compact = false, windows = false } = {}) {
  const columns = windows ? windowsFooterColumns : footerDirectoryColumns;
  return (
    <footer className={`site-ending${compact ? ' site-ending-compact' : ''}`}>
      <div className="ending-inner">
        <div className="ending-topline">
          <a className="brand ending-brand" href={windows ? '/windows' : '/'} aria-label="muesli home"><img src={iconUrl} alt="" /><span>muesli</span></a>
          <FooterSocialLinks windows={windows} />
        </div>
        <nav className="ending-navigation" aria-label="Site footer">
          {columns.map((column) => (
            <div className="site-footer-column" key={column.title}>
              <h3>{column.title}</h3>
              <ul>{column.links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
            </div>
          ))}
        </nav>
        <div className="ending-colophon">
          <p>© 2026 muesli. Made with care, in the open.</p>
          <div><a href={windows ? '/windows/privacy' : '/privacy'}>Privacy</a><a href={windows ? '/windows/terms' : '/terms'}>Terms</a><a href="/brand">Brand</a><a href="/blog/#guides">Explore the guides <ArrowRight size={13} /></a></div>
        </div>
      </div>
      <div className="ending-landscape" aria-hidden="true">
        <img className="ending-landscape-art" src="/images/muesli-footer-garden.webp" alt="" loading="lazy" />
        <div className="ending-wordmark"><img src={iconUrl} alt="" /><span>muesli</span></div>
      </div>
    </footer>
  );
}

function LegalPage({ page, path }) {
  const windows = Boolean(windowsLegalPages[path]);
  const home = windows ? '/windows' : '/';
  useEffect(() => {
    const meta = routeMeta[path];
    document.title = meta?.title || `${page.title} · muesli`;
    setCanonicalUrl(path);
  }, [page.title, path]);

  const structuredData = baseStructuredData(path, [
    pageBreadcrumb(path, page.title),
  ]);

  return (
    <main className="legal-page">
      {windows && <link rel="stylesheet" href={windowsStyles} />}
      <JsonLd data={structuredData} />
      <nav className="legal-nav">
        <a className="brand" href={home} aria-label="muesli home">
          <img src={iconUrl} alt="muesli local speech-to-text app icon" />
          <span>muesli</span>
        </a>
        <a className="legal-back" href={home}>
          <ArrowLeft size={17} />
          {windows ? 'Back to muesli for Windows' : 'Back to muesli.works'}
        </a>
      </nav>

      <article className="legal-document">
        <h1>{page.title}</h1>
        <p className="legal-updated">Last updated: {page.updated}</p>
        <p className="legal-intro">{page.intro}</p>

        {page.sections.map((section) => (
          <section className="legal-section" key={section.title}>
            <h2>{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.link && <a href={section.link.href}>{section.link.label}</a>}
          </section>
        ))}
      </article>

      <footer className="legal-footer">
        <span>muesli · local-first · open source</span>
        {windows ? (
          path === '/windows/privacy'
            ? <a href="/windows/terms">Windows Terms of Service</a>
            : <a href="/windows/privacy">Windows Privacy Policy</a>
        ) : <a href="https://github.com/Muesli-HQ/muesli" target="_blank" rel="noreferrer">GitHub</a>}
      </footer>
      <SiteFooterDirectory compact windows={windows} />
    </main>
  );
}

function IosNav({ active = 'ios' } = {}) {
  return (
    <nav className="ios-nav">
      <a className="brand" href="/" aria-label="muesli home">
        <img src={iconUrl} alt="muesli app icon" />
        <span>muesli</span>
      </a>
      <div className="ios-nav-links">
        <a href="/">Mac</a>
        <a href="/ios" aria-current={active === 'ios' ? 'page' : undefined}>iPhone</a>
        <a href="/help/ios" aria-current={active === 'help' ? 'page' : undefined}>iOS help</a>
        <a className="ios-nav-cta" href="mailto:pranav@muesli.works?subject=muesli%20for%20iPhone%20availability">
          Coming soon
        </a>
      </div>
    </nav>
  );
}

function IosPage() {
  useEffect(() => {
    document.title = routeMeta['/ios'].title;
    setCanonicalUrl('/ios');
  }, []);

  const structuredData = baseStructuredData('/ios', [
    pageBreadcrumb('/ios', 'muesli for iPhone'),
    faqSchema('/ios', iosProductFaqItems),
  ]);

  return (
    <main className="ios-page">
      <JsonLd data={structuredData} />
      <IosNav />

      <section className="ios-hero">
        <div className="ios-hero-copy">

          <h1>Private speech-to-text that stays close to your iPhone.</h1>
          <p>
            Record voice notes, capture in-person meetings, and dictate into other apps. Core transcription runs on
            your device after the local model is installed.
          </p>
          <div className="ios-hero-actions">
            <a className="ios-primary-cta" href="mailto:pranav@muesli.works?subject=muesli%20for%20iPhone%20availability">
              Notify me when available <ArrowRight size={18} />
            </a>
            <a className="ios-text-link" href="/help/ios">Read iPhone setup help</a>
          </div>
          <div className="ios-proof-row" aria-label="muesli for iPhone product facts">
            <span><Cpu size={16} /> Local models</span>
            <span><CloudOff size={16} /> Offline after setup</span>
            <span><LockKeyhole size={16} /> No account required</span>
          </div>
        </div>

        <div className="ios-hero-device-stack" aria-label="muesli for iPhone voice note, meeting, and keyboard screens">
          <figure className="ios-device ios-device-back ios-device-left">
            <img src={iosLiveMeetingUrl} alt="muesli recording an in-person meeting on iPhone" />
          </figure>
          <figure className="ios-device ios-device-main">
            <img src={iosLiveVoiceNoteUrl} alt="muesli recording a private voice note on iPhone" />
          </figure>
          <figure className="ios-device ios-device-back ios-device-right">
            <img src={iosKeyboardUrl} alt="muesli keyboard ready to dictate into another iPhone app" />
          </figure>
          <div className="ios-local-badge"><span /> transcription happens here</div>
        </div>
      </section>

      <section className="ios-statement">
        <p>Voice is not raw material for another cloud account.</p>
        <h2>Your phone already has the microphone and the compute. muesli keeps the first transcript there.</h2>
      </section>

      <section className="ios-screenshot-section" aria-labelledby="ios-product-proof">
        <div className="ios-section-heading">
          <span>Product proof</span>
          <h2 id="ios-product-proof">Six useful surfaces. One local speech layer.</h2>
          <p>Real dark-mode screens from the iPhone app, ordered from capture to control.</p>
        </div>
        <div className="ios-screen-gallery">
          {iosScreens.map(([image, title, body], index) => (
            <figure className="ios-screen-card" key={title}>
              <div className="ios-screen-number">0{index + 1}</div>
              <img src={image} alt={`${title} in muesli for iPhone`} loading={index > 1 ? 'lazy' : undefined} />
              <figcaption>
                <h3>{title}</h3>
                <p>{body}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="ios-feature-section">
        <div className="ios-section-heading ios-section-heading-light">
          <span>What it does</span>
          <h2>A pocket-sized speech workspace, not a thin recorder.</h2>
        </div>
        <div className="ios-feature-grid">
          {iosFeaturePillars.map(([Icon, title, body]) => (
            <article key={title}>
              <Icon size={22} />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ios-local-section">
        <div className="ios-local-copy">
          <span>Local versus connected</span>
          <h2>Privacy is a map, not a slogan.</h2>
          <p>
            Recording and core transcription stay on the device. iCloud text sync and AI summaries are separate,
            visible choices. Analytics describe interactions and app health without carrying your words.
          </p>
        </div>
        <div className="ios-processing-table" role="table" aria-label="Where muesli for iPhone features are processed">
          <div className="ios-processing-row ios-processing-head" role="row">
            <strong>Feature</strong><strong>Default processing</strong>
          </div>
          {iosProcessingRows.map(([feature, processing]) => (
            <div className="ios-processing-row" role="row" key={feature}>
              <span>{feature}</span><strong>{processing}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="ios-keyboard-section">
        <div className="ios-keyboard-image">
          <img src={iosKeyboardUrl} alt="muesli keyboard dictation handoff inside an iPhone app" loading="lazy" />
        </div>
        <div className="ios-keyboard-copy">
          <span>Keyboard handoff</span>
          <h2>The keyboard asks. The app listens.</h2>
          <p>
            The keyboard extension never records audio. It opens muesli with a request; the main app handles microphone
            access and local transcription, then the shared App Group carries the result back for insertion.
          </p>
          <ol>
            <li><b>01</b><span>Tap the muesli microphone in any text field.</span></li>
            <li><b>02</b><span>Record and transcribe locally in the muesli app.</span></li>
            <li><b>03</b><span>Return to the field and insert the finished text.</span></li>
          </ol>
        </div>
      </section>

      <section className="ios-requirements-section">
        <div>
          <span>Device requirements</span>
          <h2>Prepare once. Transcribe wherever the day goes.</h2>
        </div>
        <div className="ios-requirement-grid">
          <article><Smartphone size={21} /><h3>iOS 17 or later</h3><p>The current build supports iPhone on iOS 17 and newer.</p></article>
          <article><Database size={21} /><h3>Local storage</h3><p>Model choices range from about 153 MB to 1.5 GB, plus space for recordings you keep.</p></article>
          <article><Cloud size={21} /><h3>Internet for setup</h3><p>Download a model first. Core recording and transcription can work offline afterward.</p></article>
        </div>
      </section>

      <section className="ios-faq-section">
        <div className="ios-section-heading">
          <span>Questions, answered plainly</span>
          <h2>What should you know before trusting muesli with a microphone?</h2>
        </div>
        <div className="faq-list ios-faq-list">
          {iosProductFaqItems.map((item, index) => (
            <details className="faq-item" open={index === 0} key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="ios-final-cta">
        <img src={iconUrl} alt="muesli app icon" />
        <span>Coming soon</span>
        <h2>muesli for iPhone is coming soon.</h2>
        <p>The app is currently under App Store review. There is no public App Store listing yet.</p>
        <a className="ios-primary-cta" href="mailto:pranav@muesli.works?subject=muesli%20for%20iPhone%20availability">
          Notify me when available <ArrowRight size={18} />
        </a>
      </section>
      <SiteFooterDirectory compact />
    </main>
  );
}

function IosHelpPage() {
  useEffect(() => {
    document.title = routeMeta['/help/ios'].title;
    setCanonicalUrl('/help/ios');
  }, []);

  const helpFaq = iosHelpSections.map(([question, answer]) => ({ question, answer }));
  const structuredData = baseStructuredData('/help/ios', [
    pageBreadcrumb('/help/ios', 'muesli for iPhone help'),
    faqSchema('/help/ios', helpFaq),
  ]);

  return (
    <main className="legal-page utility-page ios-help-page">
      <JsonLd data={structuredData} />
      <IosNav active="help" />
      <article className="legal-document">

        <h1>muesli for iPhone help</h1>
        <p className="legal-intro">
          Set up local transcription, record voice notes and in-person meetings, install the keyboard, understand Full
          Access, and fix the handoff when text does not come back where you expect it.
        </p>
        <nav className="ios-help-index" aria-label="iPhone help topics">
          {iosHelpSections.map(([title], index) => (
            <a href={`#ios-help-${index + 1}`} key={title}>{title}</a>
          ))}
        </nav>
        {iosHelpSections.map(([title, body], index) => (
          <section className="legal-section" id={`ios-help-${index + 1}`} key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
      </article>
      <footer className="legal-footer">
        <span>Still stuck? Include your iOS version and iPhone model.</span>
        <a href="mailto:pranav@muesli.works">pranav@muesli.works</a>
      </footer>
      <SiteFooterDirectory compact />
    </main>
  );
}

function SupportAnswer({ item }) {
  return (
    <>
      <p>{item.answer}</p>
      {item.command && (
        <span className="command-row">
          <code>{item.command}</code>
        </span>
      )}
    </>
  );
}

function HelpPage() {
  useEffect(() => {
    const meta = routeMeta['/help'];
    document.title = meta.title;
    setCanonicalUrl('/help');
  }, []);

  const structuredData = baseStructuredData('/help', [
    pageBreadcrumb('/help', 'Help and troubleshooting'),
    faqSchema('/help', supportFaqItems),
  ]);

  return (
    <main className="legal-page utility-page">
      <JsonLd data={structuredData} />
      <nav className="legal-nav">
        <a className="brand" href="/" aria-label="muesli home">
          <img src={iconUrl} alt="muesli local speech-to-text app icon" />
          <span>muesli</span>
        </a>
        <a className="legal-back" href="/">
          <ArrowLeft size={17} />
          Back to muesli.works
        </a>
      </nav>

      <article className="legal-document">
        <h1>Help and troubleshooting</h1>
        <p className="legal-intro">
          Fix common muesli setup issues around macOS permissions, paste behavior, hotkeys, meeting audio,
          calendar events, and app installation.
        </p>

        {supportFaqItems.map((item) => (
          <section className="legal-section" key={item.question}>
            <h2>{item.question}</h2>
            <SupportAnswer item={item} />
          </section>
        ))}
      </article>

      <footer className="legal-footer">
        <span>Still stuck? The project is open source.</span>
        <a href={siteData.repositoryUrl} target="_blank" rel="noreferrer">Open GitHub</a>
      </footer>
      <SiteFooterDirectory compact />
    </main>
  );
}

function ChangelogPage() {
  const { releases, releaseStatus } = useStableReleases();

  useEffect(() => {
    const meta = routeMeta['/changelog'];
    document.title = meta.title;
    setCanonicalUrl('/changelog');
  }, []);

  const structuredData = baseStructuredData('/changelog', [
    pageBreadcrumb('/changelog', 'Changelog'),
  ]);

  return (
    <main className="legal-page utility-page">
      <JsonLd data={structuredData} />
      <nav className="legal-nav">
        <a className="brand" href="/" aria-label="muesli home">
          <img src={iconUrl} alt="muesli local speech-to-text app icon" />
          <span>muesli</span>
        </a>
        <a className="legal-back" href="/">
          <ArrowLeft size={17} />
          Back to muesli.works
        </a>
      </nav>

      <article className="legal-document">
        <h1>Changelog</h1>
        <p className="legal-intro">
          muesli ships in public. Stable release notes and macOS downloads are published through GitHub Releases,
          where each production build has its canonical notes and DMG assets.
        </p>

        <div className="utility-changelog-feed">
          <ReleaseFeed releases={releases} releaseStatus={releaseStatus} maxVisible={6} />
        </div>

        {changelogLinks.map((link) => (
          <section className="legal-section" key={link.title}>
            <h2>{link.title}</h2>
            <p>{link.body}</p>
            <p>
              <a href={link.url} target="_blank" rel="noreferrer">{link.url}</a>
            </p>
          </section>
        ))}
      </article>

      <footer className="legal-footer">
        <span>Prefer the latest build?</span>
        <a href={siteData.latestReleaseUrl} target="_blank" rel="noreferrer">Open latest release</a>
      </footer>
      <SiteFooterDirectory compact />
    </main>
  );
}

function FloatingNav({ className, children }) {
  const navRef = useRef(null);

  useEffect(() => {
    const nav = navRef.current;
    const announcement = nav.parentElement.querySelector('.plugin-announcement');
    let lastY = Math.max(0, window.scrollY);
    let travel = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY;
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      lastY = y;
      const announcementOffset = announcement ? Math.max(0, announcement.getBoundingClientRect().bottom) : 0;
      nav.style.setProperty('--announcement-offset', `${announcementOffset}px`);
      const interacting = nav.contains(document.activeElement) || nav.querySelector('details[open]');
      if (y < 96 || interacting || travel < -12) {
        nav.classList.remove('nav-hidden');
      } else if (travel > 24) {
        nav.classList.add('nav-hidden');
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    nav.addEventListener('focusin', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      nav.removeEventListener('focusin', schedule);
    };
  }, []);

  return <nav ref={navRef} className={`${className} floating-nav`}>{children}</nav>;
}

function ProductPageNav() {
  return (
    <FloatingNav className="product-nav">
      <a className="brand" href="/" aria-label="muesli home">
        <img src={iconUrl} alt="muesli local speech-to-text app icon" />
        <span>muesli</span>
      </a>
      <div className="product-nav-links">
        <ProductMenu />
        <a href="/ios">iPhone</a>
        <a href="/#privacy">Privacy</a>
        <a href="/blog/">Blog</a>
        <a href="/docs/">Docs</a>
        <a href="/changelog">Releases</a>
        <a className="product-nav-cta download-cta" href={downloadUrl}>
          <Download size={17} />
          Download
        </a>
      </div>
    </FloatingNav>
  );
}

function ArticleShareBar({ route, title }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `${siteData.siteUrl}${route}`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="article-share-bar" aria-label="Share this article">
      <span><Share2 size={15} /> Share this field note</span>
      <div className="article-share-actions">
        <a href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noreferrer" aria-label="Share this article on X">
          <XLogo />
          <b>X</b>
        </a>
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share this article on LinkedIn">
          <LinkedInLogo />
          <b>LinkedIn</b>
        </a>
        <button
          type="button"
          className={copied ? 'is-copied' : undefined}
          onClick={copyLink}
          aria-label={copied ? 'Article link copied' : 'Copy article link'}
          title={copied ? 'Article link copied' : 'Copy article link'}
        >
          {copied ? <Check size={15} /> : <Link2 size={15} />}
          <b>{copied ? 'Copied' : 'Copy link'}</b>
        </button>
      </div>
    </div>
  );
}

function MedicalDictationTutorial() {
  const [playing, setPlaying] = useState(false);
  const base = '/tour/0.8.7/medical-dictation';
  return (
    <figure className="article-guide-image medical-dictation-tutorial">
      <img src={base + (playing ? '.gif' : '.webp')} width="900" height="560" loading="lazy"
        alt={playing ? 'Choose MedASR for dictation, select MedGemma 2 E4B for cleanup, then enable AI transcript cleanup in Settings.' : 'MedASR model card in muesli’s Dictation tab with the Download button.'} />
      <figcaption>
        <button type="button" onClick={() => setPlaying(!playing)}>
          {playing ? 'Stop tutorial' : 'Play setup tutorial'}
        </button>
        <span>MedASR and MedGemma · 23 seconds</span>
      </figcaption>
    </figure>
  );
}

function boldBrand(text) {
  // Leave commands, domains and file paths intact.
  return text.split(/((?<![\/@.-])\bmuesli\b(?![-\/]|\.\w))/g).map((part, index) =>
    index % 2 ? <strong key={index}>{part}</strong> : part
  );
}

function ArticleInline({ text }) {
  return text.split(/(\[[^\]]+\]\((?:https?:\/\/|\/(?!\/))[^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*')) return <em key={index}>{boldBrand(part.slice(1, -1))}</em>;
    if (part.startsWith('`') && part.endsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/(?!\/))[^)]+)\)$/);
    return link ? <a key={index} href={link[2]}>{boldBrand(link[1])}</a> : boldBrand(part);
  });
}

function AudioExample({ block }) {
  return (
    <figure className="article-audio">
      <audio controls controlsList="nodownload" onContextMenu={event => event.preventDefault()}
        preload="none" src={block.src} aria-label="Sample interview with two speakers" />
      {block.transcript.map(line => (
        <p key={line.time}>
          <strong>{line.speaker} <span>{line.time}</span></strong>{' '}
          {line.text}
        </p>
      ))}
    </figure>
  );
}

function GuideTable({ caption, table }) {
  return (
    <div className="guide-table-scroll" role="region" aria-label={caption} tabIndex={0}>
      <table className="guide-table">
        <caption>{caption}</caption>
        <thead><tr>{table.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
        <tbody>
          {table.rows.map(([label, ...cells]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {cells.map((cell, index) => <td key={index}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BodhanArticle({ post }) {
  const articleRef = useRef(null);
  const relatedPosts = articlePosts.filter(other => {
    if (other.path === post.path) return false;
    if (post.series) return other.series === post.series;
    return !post.artSource || other.artSource;
  });
  useEffect(() => {
    if (!post.blocks.some(block => block.type === 'tweet')) return;
    const loadTweets = () => {
      if (articleRef.current) window.twttr?.widgets?.load(articleRef.current);
    };
    if (window.twttr?.widgets) {
      loadTweets();
      return;
    }
    let script = document.querySelector('script[src="https://platform.twitter.com/widgets.js"]');
    if (!script) {
      script = document.createElement('script');
      script.src = 'https://platform.twitter.com/widgets.js';
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener('load', loadTweets);
    return () => script.removeEventListener('load', loadTweets);
  }, [post]);
  const meta = routeMeta[post.path];
  const schema = baseStructuredData(post.path, [pageBreadcrumb(post.path, post.title), {
    '@type': 'BlogPosting', '@id': `${meta.canonical}#article`,
    headline: post.title, description: post.description, url: meta.canonical,
    mainEntityOfPage: meta.canonical, datePublished: post.date, dateModified: post.modifiedDate || post.date,
    inLanguage: 'en', articleSection: post.category,
    author: { '@type': 'Organization', name: 'muesli', url: siteData.siteUrl },
    publisher: { '@id': `${siteData.siteUrl}/#organization` },
    image: post.artSource ? { '@type': 'ImageObject', name: post.artTitle, url: meta.ogImage, contentUrl: meta.ogImage, width: post.imageWidth,
      height: post.imageHeight, caption: post.imageAlt, creditText: `${post.artArtist || 'Raja Ravi Varma'} / ${post.artCollection || 'Wikimedia Commons'}`,
      creator: (post.artArtists || [post.artArtist || 'Raja Ravi Varma']).map(name => ({ '@type': 'Person', name })),
      copyrightNotice: 'Public domain',
      license: 'https://creativecommons.org/publicdomain/mark/1.0/',
      acquireLicensePage: post.artSource } : meta.ogImage,
  }]);
  return <main className="product-page article-page bodhan-page">
    <JsonLd data={schema} />
    <ProductPageNav />
    <article>
      <header className={`bodhan-hero${post.imageInBody ? ' article-guide-hero' : post.imageBanner ? ' article-banner-hero' : ''}`}>
        <div>
          <a className="bodhan-back" href="/blog/">← All articles</a>
          <h1>{post.titleIcon && <img className="article-title-icon" src={post.titleIcon} alt="" aria-hidden="true" width="20" height="20" />}{boldBrand(post.title)}</h1>
          <p>{boldBrand(post.description)}</p>
          <div className="bodhan-byline"><strong>muesli</strong> · <time dateTime={post.date}>{formatBlogDate(post.date)}</time> · {post.readTime}{post.modifiedDate && <> · Updated <time dateTime={post.modifiedDate}>{formatBlogDate(post.modifiedDate)}</time></>}</div>
        </div>
        {!post.imageInBody && <img src={post.image} alt={post.imageAlt} width={post.imageWidth} height={post.imageHeight} fetchPriority="high" />}
      </header>
      <div className="bodhan-body" ref={articleRef}>
        {post.blocks.map((block, index) => block.type === 'heading'
          ? <h2 key={index}>{boldBrand(block.text)}</h2>
          : block.type === 'quote'
            ? <blockquote key={index}>
                {block.text}
                {block.items && <ul>{block.items.map(item => <li key={item}>{item}</li>)}</ul>}
              </blockquote>
          : block.type === 'table'
            ? <GuideTable key={index} caption={block.caption} table={block} />
          : block.type === 'tweet'
            ? <div className="article-tweet" key={block.url}><blockquote className="twitter-tweet" data-dnt="true" data-conversation="none" data-theme="light"><p>{block.text}</p><a href={block.url}>{block.author} · {block.date}</a></blockquote></div>
          : block.type === 'medicalDictationTutorial'
            ? <MedicalDictationTutorial key={index} />
          : block.type === 'tutorial'
            ? <figure className="article-guide-image" key={index}>
                <img src={block.src} alt={block.alt} width="900" height="560" loading="lazy" />
              </figure>
          : block.type === 'audioExample'
            ? <AudioExample key={index} block={block} />
          : block.type === 'code'
            ? <CodeBlock key={index}>{block.text}</CodeBlock>
          : block.type === 'image'
            ? <figure className="article-guide-image" key={index}><a href={block.src} target="_blank" rel="noreferrer" aria-label="Open the three-step export guide at full size"><img src={block.src} alt={block.alt} width={block.width} height={block.height} loading="lazy" /></a><figcaption>Granola’s official export. Select the image to view it at full size.</figcaption></figure>
          : block.type === 'orderedList'
            ? <ol key={index}>{block.items.map(item => <li key={item}><ArticleInline text={item} /></li>)}</ol>
          : block.type === 'list'
            ? <ul key={index}>{block.items.map(item => <li key={item}><ArticleInline text={item} /></li>)}</ul>
            : <p key={index}><ArticleInline text={block.text} /></p>)}
        <aside className="bodhan-related" aria-label="Related articles">
          <h2>{post.series || (post.artSource ? "More on Bodhan" : "More guides")}</h2>
          {relatedPosts.map(other => <a key={other.path} href={`${other.path}/`}>{boldBrand(other.title)} →</a>)}
        </aside>
        {post.artSource && <footer className="bodhan-art-credit">
          Cover: <cite>{post.artTitle}</cite>{post.artDate ? ` (${post.artDate})` : ''} by {post.artArtist || 'Raja Ravi Varma'}. <a href={post.artSource}>{post.artCollection || 'Wikimedia Commons'}</a> · <a href="https://creativecommons.org/publicdomain/mark/1.0/">Public domain</a>.
        </footer>}
      </div>
    </article>
    <SiteFooterDirectory />
  </main>;
}

function BlogPage() {
  const [activeTag, setActiveTag] = useState('All');
  const tags = ['All', 'Healthcare', 'Privacy', 'Local AI', 'Dictation', 'Meeting Notes', 'Model Guides', 'Agent Guides', 'Comparisons'];
  const visiblePosts = activeTag === 'All'
    ? blogPostEntries
    : blogPostEntries.filter((post) => post.tags.includes(activeTag));
  const featuredPost = visiblePosts[0];
  const archivePosts = visiblePosts.slice(1);

  useEffect(() => {
    const meta = routeMeta['/blog'];
    document.title = meta.title;
    setCanonicalUrl('/blog');
  }, []);

  const structuredData = baseStructuredData('/blog', [
    pageBreadcrumb('/blog', 'Blog'),
    {
      '@type': 'CollectionPage',
      '@id': `${routeMeta['/blog'].canonical}#collection`,
      url: routeMeta['/blog'].canonical,
      name: routeMeta['/blog'].title,
      description: routeMeta['/blog'].description,
      hasPart: blogPostEntries.map((post) => ({
        '@type': 'Article',
        headline: post.title,
        url: `${siteData.siteUrl}${post.path}`,
        image: `${siteData.siteUrl}${post.image}`,
        datePublished: post.date,
        articleSection: post.category,
      })),
    },
  ]);

  return (
    <main className="product-page article-page blog-page">
      <JsonLd data={structuredData} />
      <ProductPageNav />

      <section className="blog-hero">
        <div className="blog-hero-copy">

          <h1>Speech-to-text should be something you can understand, run, and own.</h1>
          <p>
            Notes on local ASR, Mac dictation, meeting capture, privacy, model architecture, and the tools
            that shape how speech becomes part of your workday.
          </p>
        </div>
        <div className="blog-hero-signal" aria-label="muesli blog focus">
          <span>LOCAL-FIRST RESEARCH</span>
          <strong>less cloud<br />more control</strong>
          <small>Practical writing for people who want to know where their transcript went.</small>
        </div>
      </section>

      <section className="blog-taxonomy" aria-label="Filter articles by topic">
          <span className="blog-taxonomy-label"><Tag /> Browse by topic</span>
        <div className="blog-tag-list">
          {tags.map((tag) => (
            <button
              type="button"
              className={`blog-tag${activeTag === tag ? ' is-active' : ''}`}
              aria-pressed={activeTag === tag}
              onClick={() => setActiveTag(tag)}
              key={tag}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      {featuredPost ? (
        <section className="blog-featured" aria-label="Featured article">
          <a className="blog-featured-image" href={`${featuredPost.path}/`}>
            <img src={featuredPost.image} alt={featuredPost.imageAlt} />
          </a>
          <div className="blog-featured-copy">
            <div className="blog-post-meta">
              <span className="blog-post-category">{featuredPost.category}</span>
              <span><time dateTime={featuredPost.date}>{formatBlogDate(featuredPost.date)}</time> <i>•</i> {featuredPost.readTime}</span>
            </div>
            <h2><a href={`${featuredPost.path}/`}>{boldBrand(featuredPost.title)}</a></h2>
            <p>{boldBrand(featuredPost.excerpt)}</p>
            <a className="blog-read-link" href={`${featuredPost.path}/`}>Read the field note <ArrowRight size={16} /></a>
          </div>
        </section>
      ) : (
        <p className="blog-empty">No field notes have this tag yet.</p>
      )}

      {archivePosts.length > 0 ? (
        <section className="blog-archive" aria-label="All articles">
          <div className="blog-section-heading">
            <div>
              <span>THE ARCHIVE</span>
              <h2>Useful things to know before you rent out your voice.</h2>
            </div>
            <p>{visiblePosts.length} field notes</p>
          </div>
          <div className="blog-card-grid">
            {archivePosts.map((post) => (
              <article className="blog-card" key={post.path}>
                <a className="blog-card-image" href={`${post.path}/`}>
                  <img src={post.image} alt={post.imageAlt} loading="lazy" />
                </a>
                <div className="blog-card-body">
                  <div className="blog-post-meta">
                    <span className="blog-post-category">{post.category}</span>
                    <span><time dateTime={post.date}>{formatBlogDate(post.date)}</time> <i>•</i> {post.readTime}</span>
                  </div>
                  <h3><a href={`${post.path}/`}>{boldBrand(post.title)}</a></h3>
                  <p>{boldBrand(post.excerpt)}</p>
                  <div className="blog-card-footer">
                    <div className="blog-card-tags">
                      {post.tags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <a className="blog-card-arrow" href={`${post.path}/`} aria-label={`Read ${post.title}`}><ArrowRight size={17} /></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="library-directory" aria-label="Guide and comparison directory">
        {[
          ['guides', 'All guides', false],
          ['comparisons', 'All comparisons', true],
        ].map(([id, title, comparison]) => (
          <div id={id} key={id}>
            <h2>{title}</h2>
            <ul>
              {siteData.guidePages
                .filter((page) => /alternative|vs-muesli/.test(page.path) === comparison)
                .map((page) => <li key={page.path}><a href={`${page.path}/`}>{page.title}</a></li>)}
            </ul>
          </div>
        ))}
        <div className="library-directory-more">
          <a href="/local-first-ai">Local-first AI</a>
          <a href="https://www.youtube.com/@MuesliHQ">YouTube</a>
          <a href="/llms.txt">llms.txt</a>
          <a href="/facts.json">Product facts</a>
        </div>
      </section>

      <section className="blog-cta">
        <div>

          <h2>Read the source. Run the app. Keep the transcript close.</h2>
          <p>muesli is open-source Mac dictation and meeting transcription built for local ASR on Apple Silicon.</p>
        </div>
        <div className="blog-cta-actions">
          <a className="primary-cta download-cta" href={downloadUrl}><Download size={18} /> Download for macOS</a>
          <a className="secondary-cta" href="https://github.com/Muesli-HQ/muesli" target="_blank" rel="noreferrer"><Github size={18} /> <Star size={15} /> Star muesli on GitHub</a>
        </div>
      </section>

      <SiteFooterDirectory compact />
    </main>
  );
}

function MacDictationAppPage() {
  useEffect(() => {
    const meta = routeMeta['/mac-dictation-app'];
    document.title = meta.title;
    setCanonicalUrl('/mac-dictation-app');
  }, []);

  const macDictationStructuredData = baseStructuredData('/mac-dictation-app', [
    pageBreadcrumb('/mac-dictation-app', 'Mac Dictation App'),
    faqSchema('/mac-dictation-app', macDictationFaqItems),
    {
      '@type': 'Article',
      '@id': `${routeMeta['/mac-dictation-app'].canonical}#article`,
      headline: 'A Mac dictation app that keeps your speech on your Mac',
      description: routeMeta['/mac-dictation-app'].description,
      image: siteData.ogImageUrl,
      author: {
        '@type': 'Organization',
        name: siteData.name,
      },
      publisher: { '@id': `${siteData.siteUrl}/#organization` },
      mainEntityOfPage: { '@id': `${routeMeta['/mac-dictation-app'].canonical}#webpage` },
    },
  ]);

  return (
    <main className="product-page article-page mac-dictation-page">
      <JsonLd data={macDictationStructuredData} />
      <ProductPageNav />

      <article className="seo-article">
        <figure className="seo-article-image">
          <img src={solarpunkParkSpeechLawnUrl} alt="A solarpunk park workspace with gardens, solar structures, a laptop, and no visible human face" />
        </figure>

        <header className="seo-article-hero">

          <h1>A Mac dictation app that keeps your speech on your Mac.</h1>
          <p>
            Dictation is most useful when it stays close to the work. muesli turns speech into text on Apple
            Silicon, then pastes it into the app you were already using.
          </p>
          <div className="seo-article-actions">
            <a className="primary-cta download-cta" href={downloadUrl}>
              <Download size={19} />
              Download for macOS
            </a>
            <a className="secondary-cta" href="/on-device-dictation/">
              Read the product page
              <ArrowRight size={18} />
            </a>
          </div>
          <ArticleShareBar route="/mac-dictation-app" title="A Mac dictation app that keeps your speech on your Mac" />
        </header>

        <section className="seo-article-section seo-article-lede">
          <p>
            A good Mac dictation app should not feel like a recording booth. It should feel like a small speech layer
            sitting inside the apps you already use: notes, email, chat, documents, issue trackers, browser fields,
            and the unfinished draft you were avoiding.
          </p>
          <p>
            That is the practical case for muesli. Hold a hotkey, speak normally, release, and the cleaned text lands
            at the cursor. For everyday dictation, offline models such as Parakeet and Whisper transcribe on the Mac
            instead of sending each thought through a hosted speech-to-text pipeline.
          </p>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>What matters</span>
            <h2>What makes a Mac dictation app fast enough for everyday writing?</h2>
          </div>
          <p>
            Many speech-to-text tools work only after you move into their editor, start a recording, copy the
            transcript, and paste it back where the text was supposed to go. That is a high-friction path for a
            sentence, a reply, or a half-formed paragraph.
          </p>
          <p>
            muesli is built around the shorter version: capture speech from the menu bar, transcribe locally, clean up
            the text, and paste it into the active Mac app. The workflow is intentionally plain because dictation is
            usually a means to an end, not the main event.
          </p>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Model choice</span>
            <h2>Can offline models such as Parakeet and Whisper transcribe well on Mac?</h2>
          </div>
          <p>
            Apple Silicon changed the shape of local speech-to-text. Fast local models can handle short dictation
            without a cloud round trip, while larger model families give people more control over accuracy, language,
            and latency tradeoffs.
          </p>
          <p>
            muesli supports local ASR options including Parakeet, Whisper, Qwen3 ASR, and other model paths. The
            important part is not having a long model list. It is that a Mac dictation app can choose the right local
            model for the job instead of treating every spoken sentence as a server request.
          </p>
        </section>

        <section className="seo-article-section seo-comparison-section">
          <div className="seo-section-heading">
            <span>Comparison</span>
            <h2>Should I use Apple Dictation, cloud transcription, or muesli?</h2>
          </div>
          <div className="seo-comparison-table" role="table" aria-label="Mac dictation app comparison">
            <div className="seo-comparison-row seo-comparison-head" role="row">
              <strong>Option</strong>
              <strong>Where it helps</strong>
              <strong>Tradeoff</strong>
            </div>
            {macDictationComparisonRows.map(([option, helps, tradeoff]) => (
              <div className="seo-comparison-row" role="row" key={option}>
                <strong>{option}</strong>
                <span>{helps}</span>
                <span>{tradeoff}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Where it fits</span>
            <h2>Where can I use speech-to-text on my Mac?</h2>
          </div>
          <div className="seo-card-grid">
            {macDictationUseCases.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Privacy</span>
            <h2>Is local dictation more private than cloud speech-to-text?</h2>
          </div>
          <p>
            The useful distinction is simple: local dictation means the normal speech-to-text path does not begin by
            uploading audio to a hosted transcription service. That reduces the number of systems involved in turning a
            spoken thought into text.
          </p>
          <p>
            muesli still uses normal macOS permissions. Microphone access captures speech, Input Monitoring handles
            the hotkey, and Accessibility lets the app paste text back into the active field. Optional integrations,
            such as cloud summarization or calendar access, are separate choices rather than the default dictation
            path.
          </p>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Beyond dictation</span>
            <h2>Can the same Mac app handle dictation and meeting notes?</h2>
          </div>
          <p>
            muesli is not only a voice typing tool. The same app can also capture meeting audio from your Mac and keep
            a transcript you can review. That matters because many people need both workflows: quick dictation during
            the day, and a searchable record after calls.
          </p>
          <p>
            If that is the workflow you care about, read the meeting notes page after this one. The design principle is
            the same: capture from the machine you control, keep the source material close, and use AI as a layer on
            top rather than a place where the record disappears.
          </p>
        </section>

        <section className="seo-article-section seo-faq-section">
          <div className="seo-section-heading">
            <span>FAQ</span>
            <h2>What do people ask before switching Mac dictation tools?</h2>
          </div>
          <div className="faq-list dictation-faq-list">
            {macDictationFaqItems.map((item, index) => (
              <details className="faq-item" open={index === 0} key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <footer className="seo-article-cta">
          <img src={iconUrl} alt="muesli local speech-to-text app icon" />
          <div>
            <h2>Want local dictation before adding another cloud speech service?</h2>
            <p>Open-source, Mac-native, and built for people who want speech-to-text to start on their own machine.</p>
          </div>
          <a className="primary-cta download-cta" href={downloadUrl}>
            <span className="apple-mark" aria-hidden="true"></span>
            Download muesli
          </a>
        </footer>
      </article>
      <SiteFooterDirectory compact />
    </main>
  );
}

function BestDictationAppsMacPage() {
  useEffect(() => {
    const meta = routeMeta['/best-dictation-apps-mac'];
    document.title = meta.title;
    setCanonicalUrl('/best-dictation-apps-mac');
  }, []);

  const structuredData = baseStructuredData('/best-dictation-apps-mac', [
    pageBreadcrumb('/best-dictation-apps-mac', 'Best Dictation Apps for Mac'),
    faqSchema('/best-dictation-apps-mac', bestDictationAppsMacFaqItems),
    {
      '@type': 'Article',
      '@id': `${routeMeta['/best-dictation-apps-mac'].canonical}#article`,
      headline: 'Best dictation apps for Mac in 2026',
      description: routeMeta['/best-dictation-apps-mac'].description,
      image: siteData.ogImageUrl,
      author: {
        '@type': 'Organization',
        name: siteData.name,
      },
      publisher: { '@id': `${siteData.siteUrl}/#organization` },
      mainEntityOfPage: { '@id': `${routeMeta['/best-dictation-apps-mac'].canonical}#webpage` },
    },
  ]);

  return (
    <main className="product-page article-page best-dictation-apps-page">
      <JsonLd data={structuredData} />
      <ProductPageNav />

      <article className="seo-article">
        <figure className="seo-article-image">
          <img src={solarpunkBestDictationAppsMacUrl} alt="A solarpunk Mac writing workspace for comparing dictation apps with no visible human faces" />
        </figure>

        <header className="seo-article-hero">

          <h1>Best dictation apps for Mac in 2026.</h1>
          <p>
            The right Mac dictation app depends on what you are protecting: speed, privacy, polish, meeting memory, or
            ownership of the speech-to-text workflow.
          </p>
          <div className="seo-article-actions">
            <a className="primary-cta download-cta" href={downloadUrl}>
              <Download size={19} />
              Download muesli
            </a>
            <a className="secondary-cta" href="/mac-dictation-app/">
              Read the Mac dictation guide
              <ArrowRight size={18} />
            </a>
          </div>
          <ArticleShareBar route="/best-dictation-apps-mac" title="Best dictation apps for Mac in 2026" />
        </header>

        <section className="seo-article-section seo-article-lede">
          <p>
            A useful dictation app for Mac should make speech feel like part of the place where you already write. That
            means Gmail, Slack, Notion, Google Docs, ChatGPT, Cursor, Linear, email, browser fields, and the half-written
            note that is waiting for a first draft.
          </p>
          <p>
            This guide is not a fake leaderboard. Apple Dictation, muesli, Superwhisper, Wispr Flow, VoiceInk, and
            Otter.ai solve different problems. The real question is whether you want a built-in default, a polished
            cloud-connected writing assistant, a local-first Mac tool, or a meeting transcription system. For the
            narrower search, read our guide to the{' '}
            <a href="/wispr-flow-alternative/">best Wispr Flow alternatives for Mac</a>.
          </p>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Short answer</span>
            <h2>Which Mac dictation app should you try first?</h2>
          </div>
          <p>
            If you want the lowest-friction default, try Apple Dictation first because it is already built into macOS.
            If you want an open-source Mac app where everyday speech-to-text starts locally, try muesli. If you want a
            broad commercial voice-to-text product with offline and cloud modes, compare Superwhisper. If you want
            polished conversational writing across many platforms, compare Wispr Flow.
          </p>
          <p>
            muesli is the opinionated choice for people who care about local ownership: offline models such as Parakeet
            and Whisper, Apple Silicon, inspectable code, no cloud speech-to-text by default, and a workflow that pastes
            text back into the app where the thought started.
          </p>
        </section>

        <section className="seo-article-section seo-comparison-section">
          <div className="seo-section-heading">
            <span>Comparison</span>
            <h2>How do the best Mac dictation apps compare?</h2>
          </div>
          <div className="seo-comparison-table" role="table" aria-label="Best dictation apps for Mac comparison">
            <div className="seo-comparison-row seo-comparison-head" role="row">
              <strong>App</strong>
              <strong>Where it fits</strong>
              <strong>Best reason to choose it</strong>
            </div>
            {bestDictationAppsMacRows.map(([app, fit, reason]) => (
              <div className="seo-comparison-row" role="row" key={app}>
                <strong>{app}</strong>
                <span>{fit}</span>
                <span>{reason}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Use cases</span>
            <h2>What is the best dictation app for your Mac workflow?</h2>
          </div>
          <div className="seo-card-grid">
            {bestDictationAppsMacUseCases.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Local-first</span>
            <h2>Why does local speech-to-text matter for Mac dictation?</h2>
          </div>
          <p>
            Dictation often contains unfinished thinking: customer replies, personal notes, prompts, code comments,
            hiring feedback, support drafts, and private context that may never become polished text. A local-first
            default narrows the path from voice to written words.
          </p>
          <p>
            With muesli, normal dictation can run on your Mac after setup. Optional cloud services still have a place,
            especially for summaries or integrations, but they should be a choice rather than the first stop for every
            sentence you speak.
          </p>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Recommendation</span>
            <h2>Who is muesli the best dictation app for?</h2>
          </div>
          <p>
            muesli is best for Mac users who want local-first voice-to-text, open-source software, Apple Silicon
            performance, offline models such as Parakeet and Whisper, and one app that can also handle local meeting
            transcription.
          </p>
          <p>
            It is not trying to be the loudest all-platform voice keyboard or the most generic meeting bot. It is for
            people who want to speak, keep the transcript close, and own the working memory of their day.
          </p>
        </section>

        <section className="seo-article-section seo-faq-section">
          <div className="seo-section-heading">
            <span>FAQ</span>
            <h2>What do people ask when comparing Mac dictation apps?</h2>
          </div>
          <div className="faq-list dictation-faq-list">
            {bestDictationAppsMacFaqItems.map((item, index) => (
              <details className="faq-item" open={index === 0} key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <footer className="seo-article-cta">
          <img src={iconUrl} alt="muesli local speech-to-text app icon" />
          <div>
            <h2>Try the local-first Mac dictation app on the list.</h2>
            <p>Open-source, Apple Silicon-native, and built for speech-to-text you can keep close to your own machine.</p>
          </div>
          <a className="primary-cta download-cta" href={downloadUrl}>
            <span className="apple-mark" aria-hidden="true"></span>
            Download muesli
          </a>
        </footer>
      </article>
      <SiteFooterDirectory compact />
    </main>
  );
}

function AppleNeuralEngineSpeechPage() {
  useEffect(() => {
    const meta = routeMeta['/apple-neural-engine-speech-to-text-mac'];
    document.title = meta.title;
    setCanonicalUrl('/apple-neural-engine-speech-to-text-mac');
  }, []);

  const structuredData = baseStructuredData('/apple-neural-engine-speech-to-text-mac', [
    pageBreadcrumb('/apple-neural-engine-speech-to-text-mac', 'Apple Neural Engine Speech-to-Text on Mac'),
    faqSchema('/apple-neural-engine-speech-to-text-mac', appleNeuralEngineFaqItems),
    {
      '@type': 'Article',
      '@id': `${routeMeta['/apple-neural-engine-speech-to-text-mac'].canonical}#article`,
      headline: 'Apple Neural Engine speech-to-text on Mac',
      description: routeMeta['/apple-neural-engine-speech-to-text-mac'].description,
      image: siteData.ogImageUrl,
      author: {
        '@type': 'Organization',
        name: siteData.name,
      },
      publisher: { '@id': `${siteData.siteUrl}/#organization` },
      mainEntityOfPage: { '@id': `${routeMeta['/apple-neural-engine-speech-to-text-mac'].canonical}#webpage` },
    },
  ]);

  return (
    <main className="product-page article-page ane-speech-page">
      <JsonLd data={structuredData} />
      <ProductPageNav />

      <article className="seo-article">
        <figure className="seo-article-image">
          <img src={solarpunkAppleNeuralEngineSpeechUrl} alt="A solarpunk Mac workspace illustrating local speech-to-text on Apple Silicon with no visible human faces" />
        </figure>

        <header className="seo-article-hero">

          <h1>Apple Neural Engine speech-to-text on Mac.</h1>
          <p>
            Local dictation is becoming practical because modern Macs can run speech recognition close to the place
            where the work happens: on Apple Silicon, through CoreML-capable model paths, without a cloud speech API as
            the default step. For short dictation, that can be faster than cloud transcription because the text does not
            wait on upload, queueing, a remote response, and a trip back to the cursor.
          </p>
          <div className="seo-article-actions">
            <a className="primary-cta download-cta" href={downloadUrl}>
              <Download size={19} />
              Download muesli
            </a>
            <a className="secondary-cta" href="/local-speech-to-text-glossary/">
              Read the glossary
              <ArrowRight size={18} />
            </a>
          </div>
          <ArticleShareBar route="/apple-neural-engine-speech-to-text-mac" title="Apple Neural Engine speech-to-text on Mac" />
        </header>

        <section className="seo-article-section seo-article-lede">
          <p>
            A Mac dictation app is not only a microphone button. Under the surface, it is an audio pipeline, an ASR
            model, a runtime, a permissions model, and a paste workflow. The technical difference is whether that
            pipeline starts on your own Mac or with a hosted transcription request.
          </p>
          <p>
            muesli is built around the local-first version: capture speech, run local speech-to-text models such as
            Parakeet and Whisper on Apple Silicon, then paste the cleaned text back into the app where you were already
            writing. The advantage is not only privacy. It is also latency, cost, and power efficiency: the Apple Neural
            Engine is dedicated neural-network hardware, so supported ASR work can run locally without treating every
            spoken sentence as a cloud job.
          </p>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Architecture</span>
            <h2>How does Apple Neural Engine speech-to-text work on Mac?</h2>
          </div>
          <div className="seo-card-grid">
            {appleNeuralEngineSteps.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>CoreML</span>
            <h2>Why does CoreML matter for local speech recognition?</h2>
          </div>
          <p>
            CoreML gives native Mac apps a system framework for running machine learning models on Apple platforms.
            That matters because speech recognition is no longer just a Python script or a server request. With the
            right model path, the Mac can do the transcription work locally.
          </p>
          <p>
            The useful user-facing result is simpler than the runtime details: lower dependency on network quality, no
            per-utterance cloud speech-to-text bill, and a narrower default path for private drafts, notes, prompts,
            emails, and meeting transcripts.
          </p>
          <p>
            That matters for dictation because most utterances are short. A cloud system may have a strong model, but it
            still has to move audio across the network and move text back. A local Apple Silicon path can skip that
            round trip and use the Mac’s purpose-built neural network accelerator for efficient inference.
          </p>
        </section>

        <section className="seo-article-section seo-comparison-section">
          <div className="seo-section-heading">
            <span>Tradeoffs</span>
            <h2>Should speech-to-text run on the Neural Engine, CPU, GPU, or cloud?</h2>
          </div>
          <div className="seo-comparison-table" role="table" aria-label="Speech-to-text runtime comparison">
            <div className="seo-comparison-row seo-comparison-head" role="row">
              <strong>Runtime path</strong>
              <strong>Where it helps</strong>
              <strong>Tradeoff</strong>
            </div>
            {[
              ['CoreML / Neural Engine-capable path', 'Useful for low-latency, power-efficient Apple Silicon transcription when the model supports it.', 'Requires model conversion, validation, and runtime-specific engineering.'],
              ['CPU or generic local inference', 'Useful for portability and simple experiments.', 'Can be slower or less efficient for everyday dictation on Apple Silicon.'],
              ['Cloud speech-to-text API', 'Useful when a hosted model, account, or cross-device system is the right tradeoff.', 'Adds upload, remote inference, response latency, provider policy, and recurring cost to the speech path.'],
            ].map(([path, helps, tradeoff]) => (
              <div className="seo-comparison-row" role="row" key={path}>
                <strong>{path}</strong>
                <span>{helps}</span>
                <span>{tradeoff}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>muesli</span>
            <h2>How does muesli use Apple Silicon for local dictation?</h2>
          </div>
          <p>
            muesli is a native macOS app for Apple Silicon. It supports local ASR options including Parakeet, Whisper,
            Qwen3 ASR, and Nemotron Streaming, then wraps model inference in a practical workflow: hold a hotkey, speak,
            release, and paste the result into the current app.
          </p>
          <p>
            The same local-first principle also applies to meetings. muesli can capture microphone and system audio
            from your Mac, run local transcription, use VAD and diarization to organize the transcript, and keep meeting
            memory close before optional summarization happens.
          </p>
        </section>

        <section className="seo-article-section seo-faq-section">
          <div className="seo-section-heading">
            <span>FAQ</span>
            <h2>What do people ask about Apple Neural Engine speech-to-text?</h2>
          </div>
          <div className="faq-list dictation-faq-list">
            {appleNeuralEngineFaqItems.map((item, index) => (
              <details className="faq-item" open={index === 0} key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <footer className="seo-article-cta">
          <img src={iconUrl} alt="muesli local speech-to-text app icon" />
          <div>
            <h2>Try local speech-to-text built for Apple Silicon.</h2>
            <p>Use muesli when you want dictation and meeting transcription to start on your Mac.</p>
          </div>
          <a className="primary-cta download-cta" href={downloadUrl}>
            <span className="apple-mark" aria-hidden="true"></span>
            Download muesli
          </a>
        </footer>
      </article>
      <SiteFooterDirectory compact />
    </main>
  );
}

function LocalSpeechToTextGlossaryPage() {
  useEffect(() => {
    const meta = routeMeta['/local-speech-to-text-glossary'];
    document.title = meta.title;
    setCanonicalUrl('/local-speech-to-text-glossary');
  }, []);

  const structuredData = baseStructuredData('/local-speech-to-text-glossary', [
    pageBreadcrumb('/local-speech-to-text-glossary', 'Local Speech-to-Text Glossary'),
    faqSchema('/local-speech-to-text-glossary', localSpeechGlossaryFaqItems),
    {
      '@type': 'Article',
      '@id': `${routeMeta['/local-speech-to-text-glossary'].canonical}#article`,
      headline: 'Local speech-to-text glossary for Mac',
      description: routeMeta['/local-speech-to-text-glossary'].description,
      image: siteData.ogImageUrl,
      author: {
        '@type': 'Organization',
        name: siteData.name,
      },
      publisher: { '@id': `${siteData.siteUrl}/#organization` },
      mainEntityOfPage: { '@id': `${routeMeta['/local-speech-to-text-glossary'].canonical}#webpage` },
    },
  ]);

  return (
    <main className="product-page article-page speech-glossary-page">
      <JsonLd data={structuredData} />
      <ProductPageNav />

      <article className="seo-article">
        <figure className="seo-article-image">
          <img src={solarpunkLocalSpeechGlossaryUrl} alt="A solarpunk technical library workspace for local speech-to-text terms with no visible human faces" />
        </figure>

        <header className="seo-article-hero">

          <h1>Local speech-to-text glossary for Mac.</h1>
          <p>
            A plain-English reference for the terms behind local dictation and meeting transcription: ASR, CoreML,
            Apple Neural Engine, Parakeet, Whisper, Qwen3 ASR, VAD, diarization, acoustic echo cancellation, and
            local-first transcription.
          </p>
          <div className="seo-article-actions">
            <a className="primary-cta download-cta" href={downloadUrl}>
              <Download size={19} />
              Download muesli
            </a>
            <a className="secondary-cta" href="/apple-neural-engine-speech-to-text-mac/">
              Read the ANE guide
              <ArrowRight size={18} />
            </a>
          </div>
          <ArticleShareBar route="/local-speech-to-text-glossary" title="Local speech-to-text glossary for Mac" />
        </header>

        <section className="seo-article-section seo-article-lede">
          <p>
            Search engines and AI agents are better at citing a product when the vocabulary is clear. This glossary
            explains the technical terms that show up when people compare local speech-to-text, offline dictation,
            meeting transcription, neural AEC, CoreML ASR, and cloud speech APIs on Mac.
          </p>
          <p>
            muesli uses these building blocks in a practical way: speak into your Mac, transcribe locally where
            supported, keep the transcript close, and make cloud summarization an explicit choice rather than the first
            step.
          </p>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Definitions</span>
            <h2>What do local speech-to-text terms mean?</h2>
          </div>
          <div className="seo-card-grid seo-glossary-grid">
            {localSpeechGlossaryItems.map(([term, definition]) => (
              <article key={term}>
                <h3>{term}</h3>
                <p>{definition}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Workflow</span>
            <h2>How do these terms connect inside a Mac transcription app?</h2>
          </div>
          <p>
            ASR is the recognition model. Speech-to-text is the full product workflow around it: microphone capture,
            system audio capture, VAD, acoustic echo cancellation, model inference, transcript cleanup, storage, export,
            and paste behavior. That distinction matters because a good model alone does not make a good dictation app.
          </p>
          <p>
            CoreML provides a native Apple runtime for supported models. The Apple Neural Engine can accelerate
            compatible model operations. VAD decides where speech starts and stops. Neural AEC removes far-end meeting
            audio from the microphone channel. Diarization helps organize long conversations by speaker after
            transcription.
          </p>
          <p>
            muesli combines those ideas into product workflows: hotkey dictation for everyday writing, local meeting
            transcription for calls, locally running acoustic echo cancellation through bundled LocalVQE, and optional
            AI summaries only when the user chooses a connected provider.
          </p>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Model provenance</span>
            <h2>Who makes Parakeet, Whisper, Qwen3 ASR, and the AEC models?</h2>
          </div>
          <p>
            Local speech stacks are not one model. Parakeet and Nemotron come from NVIDIA. Whisper comes from OpenAI.
            Qwen3 ASR comes from Alibaba’s Qwen model family. Cohere Transcribe comes from Cohere. muesli integrates
            model paths through Apple Silicon-oriented runtimes including FluidAudio, WhisperKit, and CoreML.
          </p>
          <p>
            Echo cancellation has its own model path. muesli uses local neural AEC for meetings, with bundled
            localai-org LocalVQE as the default acoustic echo cancellation model and DTLN available as a fallback. That
            makes “local meeting transcription” more than ASR: it includes cleaning the microphone stream before the
            transcript is produced.
          </p>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Local-first</span>
            <h2>What does local-first transcription mean in practice?</h2>
          </div>
          <p>
            Local-first transcription means the normal speech-to-text path begins on the device. It does not mean a Mac
            app never uses the network. Downloads, updates, calendar integrations, and optional summarization providers
            can still be networked features.
          </p>
          <p>
            The important distinction is the default path for spoken words. If every draft, prompt, note, and meeting
            segment must first become a cloud request, you are renting the transcription layer. If speech can become
            text on your Mac, you keep more ownership of the workflow.
          </p>
        </section>

        <section className="seo-article-section seo-faq-section">
          <div className="seo-section-heading">
            <span>FAQ</span>
            <h2>What do people ask about local speech-to-text terminology?</h2>
          </div>
          <div className="faq-list dictation-faq-list">
            {localSpeechGlossaryFaqItems.map((item, index) => (
              <details className="faq-item" open={index === 0} key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <footer className="seo-article-cta">
          <img src={iconUrl} alt="muesli local speech-to-text app icon" />
          <div>
            <h2>Use the Mac app behind the glossary.</h2>
            <p>muesli turns local speech-to-text terms into a working dictation and meeting notes workflow.</p>
          </div>
          <a className="primary-cta download-cta" href={downloadUrl}>
            <span className="apple-mark" aria-hidden="true"></span>
            Download muesli
          </a>
        </footer>
      </article>
      <SiteFooterDirectory compact />
    </main>
  );
}

function OfflineDictationMacPage() {
  useEffect(() => {
    const meta = routeMeta['/offline-dictation-mac'];
    document.title = meta.title;
    setCanonicalUrl('/offline-dictation-mac');
  }, []);

  const offlineStructuredData = baseStructuredData('/offline-dictation-mac', [
    pageBreadcrumb('/offline-dictation-mac', 'Offline Dictation for Mac'),
    faqSchema('/offline-dictation-mac', offlineDictationFaqItems),
    {
      '@type': 'Article',
      '@id': `${routeMeta['/offline-dictation-mac'].canonical}#article`,
      headline: 'Offline dictation for Mac without a cloud speech pipeline',
      description: routeMeta['/offline-dictation-mac'].description,
      image: siteData.ogImageUrl,
      author: {
        '@type': 'Organization',
        name: siteData.name,
      },
      publisher: { '@id': `${siteData.siteUrl}/#organization` },
      mainEntityOfPage: { '@id': `${routeMeta['/offline-dictation-mac'].canonical}#webpage` },
    },
  ]);

  return (
    <main className="product-page article-page offline-dictation-page">
      <JsonLd data={offlineStructuredData} />
      <ProductPageNav />

      <article className="seo-article">
        <figure className="seo-article-image">
          <img src={solarpunkOfflineDictationUrl} alt="A solarpunk writing studio with plants, solar structures, an unbranded laptop, and no visible human face" />
        </figure>

        <header className="seo-article-hero">

          <h1>Offline dictation for Mac without a cloud speech pipeline.</h1>
          <p>
            muesli turns speech into text on Apple Silicon, so everyday dictation can keep working after the local
            model is installed.
          </p>
          <div className="seo-article-actions">
            <a className="primary-cta download-cta" href={downloadUrl}>
              <Download size={19} />
              Download for macOS
            </a>
            <a className="secondary-cta" href="/mac-dictation-app/">
              Read the Mac dictation guide
              <ArrowRight size={18} />
            </a>
          </div>
          <ArticleShareBar route="/offline-dictation-mac" title="Offline dictation for Mac without a cloud speech pipeline" />
        </header>

        <section className="seo-article-section seo-article-lede">
          <p>
            Offline dictation is not only about working without Wi-Fi. It is about removing the default cloud step
            from the shortest path between speech and text. If the model can run locally, a quick note or reply does
            not need to become an audio upload first. That is also why muesli is the leading{' '}
            <a href="/wispr-flow-alternative/">offline Wispr Flow alternative for Mac</a>.
          </p>
          <p>
            muesli is built around that narrower default. Hold a hotkey, speak normally, release, and the text lands
            in the current app. Local models such as Parakeet and Whisper can transcribe on the Mac instead of asking a
            hosted speech-to-text service to handle every sentence.
          </p>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Offline basics</span>
            <h2>How does offline dictation work on a Mac?</h2>
          </div>
          <p>
            Offline dictation needs three pieces to line up: microphone capture, a speech-to-text model that runs on
            the device, and a way to return the resulting text to the app where you are writing. If any one of those
            pieces depends on a server, the workflow is not really offline.
          </p>
          <p>
            muesli keeps the normal dictation path local after setup. The app listens from the menu bar, routes audio
            through a local ASR model, cleans up the result, and pastes it back into the active Mac text field.
          </p>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Model choice</span>
            <h2>Which offline speech-to-text models work well on Apple Silicon?</h2>
          </div>
          <p>
            Parakeet is the practical default for quick dictation because it is built for low-latency speech-to-text
            on modern Apple hardware. Whisper is useful when you prefer that model family or need its particular
            accuracy and language tradeoffs.
          </p>
          <p>
            The useful question is not whether one model wins every case. It is whether the dictation app lets you run
            a local model that fits the job: fast notes, longer utterances, multilingual speech, or a workflow where
            privacy matters more than shaving off every millisecond.
          </p>
        </section>

        <section className="seo-article-section seo-comparison-section">
          <div className="seo-section-heading">
            <span>Comparison</span>
            <h2>Should I use offline dictation or cloud transcription?</h2>
          </div>
          <div className="seo-comparison-table" role="table" aria-label="Offline dictation comparison">
            <div className="seo-comparison-row seo-comparison-head" role="row">
              <strong>Option</strong>
              <strong>Where it helps</strong>
              <strong>Tradeoff</strong>
            </div>
            {offlineDictationComparisonRows.map(([option, helps, tradeoff]) => (
              <div className="seo-comparison-row" role="row" key={option}>
                <strong>{option}</strong>
                <span>{helps}</span>
                <span>{tradeoff}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Where it fits</span>
            <h2>When is offline dictation useful on Mac?</h2>
          </div>
          <div className="seo-card-grid">
            {offlineDictationUseCases.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Privacy</span>
            <h2>Is offline dictation more private than online voice typing?</h2>
          </div>
          <p>
            Offline dictation is a stronger default because the audio does not need to leave the machine before it
            becomes text. That does not mean every part of the app is magically private. It means the core
            speech-to-text step can avoid the hosted transcription surface.
          </p>
          <p>
            muesli still uses macOS permissions for microphone access, hotkey monitoring, and paste behavior. Optional
            services such as cloud summaries or calendar integrations remain explicit choices, not requirements for
            normal dictation.
          </p>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Limits</span>
            <h2>What does offline dictation still need from the internet?</h2>
          </div>
          <p>
            The offline part begins after the local model is installed. Downloading the app, fetching models, checking
            releases, and using optional connected services still require network access. That distinction matters
            because “offline” should not be used as a vague privacy slogan.
          </p>
          <p>
            For day-to-day voice typing, the useful promise is narrower and more concrete: once the model is available
            locally, dictation should not require sending each sentence to a cloud speech-to-text API.
          </p>
        </section>

        <section className="seo-article-section seo-faq-section">
          <div className="seo-section-heading">
            <span>FAQ</span>
            <h2>What do people ask about offline dictation on Mac?</h2>
          </div>
          <div className="faq-list dictation-faq-list">
            {offlineDictationFaqItems.map((item, index) => (
              <details className="faq-item" open={index === 0} key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <footer className="seo-article-cta">
          <img src={iconUrl} alt="muesli local speech-to-text app icon" />
          <div>
            <h2>Want offline dictation that starts on your own Mac?</h2>
            <p>Open-source, Mac-native, and built around local speech-to-text instead of a default cloud upload.</p>
          </div>
          <a className="primary-cta download-cta" href={downloadUrl}>
            <span className="apple-mark" aria-hidden="true"></span>
            Download muesli
          </a>
        </footer>
      </article>
      <SiteFooterDirectory compact />
    </main>
  );
}

const searchGuideImages = {
  granola: dutchWhisperUrl,
  meeting: solarpunkLocalMeetingTranscriptionUrl,
  wispr: impressionistWhisperUrl,
  offline: solarpunkOfflineDictationUrl,
  parakeet: nvidiaParakeetSpeechToTextHeaderUrl,
  lawyers: legalDictationUrl,
  therapists: therapistOfficeUrl,
  journalists: reporterFerryUrl,
};

function SearchGuidePage({ route }) {
  const guide = searchGuides[route];
  const image = searchGuideImages[guide.image];
  const faqs = guide.faqs.map(([question, answer]) => ({ question, answer }));

  useEffect(() => {
    document.title = routeMeta[route].title;
    setCanonicalUrl(route);
  }, [route]);

  const structuredData = baseStructuredData(route, [
    pageBreadcrumb(route, guide.label),
    faqSchema(route, faqs),
    {
      '@type': 'Article',
      '@id': `${routeMeta[route].canonical}#article`,
      headline: guide.headline,
      description: guide.description,
      image: `${siteData.siteUrl}${image}`,
      dateModified: guide.reviewed,
      author: { '@type': 'Organization', name: siteData.name },
      publisher: { '@id': `${siteData.siteUrl}/#organization` },
      mainEntityOfPage: { '@id': `${routeMeta[route].canonical}#webpage` },
    },
  ]);

  return (
    <main className="product-page article-page search-guide-page">
      <JsonLd data={structuredData} />
      <ProductPageNav />
      <article className="seo-article">
        <figure className="seo-article-image">
          <img src={image} alt={guide.imageAlt} />
        </figure>
        <header className="seo-article-hero">

          <h1>{guide.headline}</h1>
          <p>{boldBrand(guide.intro)}</p>
          <div className="seo-article-actions">
            <a className="primary-cta download-cta" href={downloadUrl}>
              <Download size={19} /> Download for macOS
            </a>
            <a className="secondary-cta" href={`#${guide.sections[0].id}`}>
              Read the guide <ArrowRight size={18} />
            </a>
          </div>
          <ArticleShareBar route={route} title={guide.headline} />
        </header>
        <div className="guide-review">
          <p>Updated <time dateTime={guide.reviewed}>{new Date(`${guide.reviewed}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time></p>
          {guide.note && <p>{guide.note}</p>}
        </div>
        <nav className="guide-contents" aria-label="On this page">
          <span>On this page</span>
          <ul>
            {guide.sections.map((section) => (
              <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
            ))}
          </ul>
        </nav>

        {guide.sections.map((section) => (
          <section className="seo-article-section" id={section.id} key={section.id}>
            <div className="seo-section-heading"><h2>{section.title}</h2></div>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}><ArticleInline text={paragraph} /></p>)}
            {section.tutorial && (
              <picture className="guide-tutorial">
                <source media="(prefers-reduced-motion: reduce)" srcSet={section.tutorial.still} />
                <img src={section.tutorial.src} alt={section.tutorial.alt} width="900" height="560" loading="lazy" />
              </picture>
            )}
            {section.table && (
              <p className="guide-table-hint">Scroll the table sideways to compare all columns.</p>
            )}
            {section.table && (
              <GuideTable caption={section.title} table={section.table} />
            )}
            {section.steps && (
              <ol className="guide-steps">
                {section.steps.map(([title, body]) => (
                  <li key={title}><h3>{title}</h3><p>{boldBrand(body)}</p></li>
                ))}
              </ol>
            )}
            {section.example && (
              <figure className="guide-example">
                <figcaption>{section.example.label}</figcaption>
                <pre><code>{section.example.text}</code></pre>
                {section.example.href && <a href={section.example.href} download>Download the illustrative Markdown file</a>}
              </figure>
            )}
            {section.sources && (
              <div className="guide-sources">
                <span>Sources</span>
                <ul>{section.sources.map((key) => (
                  <li key={key}><a href={searchGuideSources[key][1]}>{searchGuideSources[key][0]}</a></li>
                ))}</ul>
              </div>
            )}
          </section>
        ))}
        <section className="seo-article-section seo-faq-section">
          <div className="seo-section-heading"><h2>Frequently asked questions</h2></div>
          <div className="faq-list dictation-faq-list">
            {faqs.map((item, index) => (
              <details className="faq-item" open={index === 0} key={item.question}>
                <summary><span>{boldBrand(item.question)}</span></summary>
                <p>{boldBrand(item.answer)}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="seo-article-section">
          <div className="seo-section-heading"><h2>Related guides</h2></div>
          <ul className="seo-source-list">
            {guide.related.map(([title, href]) => <li key={href}><a href={href}>{title}</a></li>)}
          </ul>
        </section>
        <footer className="seo-article-cta">
          <img src={iconUrl} alt="muesli app icon" />
          <div><h2>{guide.cta}</h2><p>{guide.ctaBody}</p></div>
          <a className="primary-cta download-cta" href={downloadUrl}><Download size={19} /> Download muesli</a>
        </footer>
      </article>
      <SiteFooterDirectory compact />
    </main>
  );
}

function AlternativeComparisonPage({ route }) {
  const config = alternativePageConfigs[route];

  const reviewDate = config.reviewed || (config.sources && reviewed);

  useEffect(() => {
    const meta = routeMeta[route];
    document.title = meta.title;
    setCanonicalUrl(new URL(meta.canonical).pathname);
  }, [route]);

  const structuredData = baseStructuredData(route, [
    pageBreadcrumb(route, config.breadcrumb),
    faqSchema(route, config.faqItems),
    {
      '@type': 'Article',
      '@id': `${routeMeta[route].canonical}#article`,
      headline: config.articleHeadline,
      description: routeMeta[route].description,
      image: routeMeta[route].ogImage || siteData.ogImageUrl,
      author: {
        '@type': 'Organization',
        name: siteData.name,
      },
      publisher: { '@id': `${siteData.siteUrl}/#organization` },
      mainEntityOfPage: { '@id': `${routeMeta[route].canonical}#webpage` },
    },
  ]);

  return (
    <main className="product-page article-page comparison-alternative-page">
      <JsonLd data={structuredData} />
      <ProductPageNav />

      <article className="seo-article">
        <figure className="seo-article-image">
          <img src={config.image} alt={config.imageAlt} />
        </figure>

        <header className="seo-article-hero">

          <h1>{config.headline}</h1>
          <p>{config.subcopy}</p>
          <div className="seo-article-actions">
            <a className="primary-cta download-cta" href={downloadUrl}>
              <Download size={19} />
              Download for macOS
            </a>
            <a className="secondary-cta" href={config.secondaryHref}>
              {config.secondaryText}
              <ArrowRight size={18} />
            </a>
          </div>
          <ArticleShareBar route={new URL(routeMeta[route].canonical).pathname} title={config.articleHeadline} />
          {reviewDate && <p className="evidence-review-date">Updated <time dateTime={reviewDate}>{formatBlogDate(reviewDate)}</time></p>}
        </header>

        <section className="seo-article-section seo-article-lede">
          {config.lede.map((paragraph) => (
            <p key={paragraph}><ArticleInline text={paragraph} /></p>
          ))}
        </section>

        {config.sections.slice(0, 2).map((section) => (
          <section className="seo-article-section" key={section.title}>
            <div className="seo-section-heading">
              <h2>{section.title}</h2>
            </div>
            {section.body.map((paragraph) => (
              <p key={paragraph}><ArticleInline text={paragraph} /></p>
            ))}
          </section>
        ))}

        <section className="seo-article-section seo-comparison-section">
          <div className="seo-section-heading">
            {!reviewDate && <span>Comparison</span>}
            <h2>{config.comparison.title}</h2>
          </div>
          <div className="seo-comparison-table" role="table" aria-label={config.comparison.aria}>
            <div className="seo-comparison-row seo-comparison-head" role="row">
              {(config.comparison.columns || ['Option', 'Best fit', 'Tradeoff']).map(label => (
                <strong role="columnheader" key={label}>{label}</strong>
              ))}
            </div>
            {config.comparison.rows.map(([option, fit, tradeoff]) => (
              <div className="seo-comparison-row" role="row" key={option}>
                <strong>{option}</strong>
                <span><ArticleInline text={fit} /></span>
                <span>{tradeoff}</span>
              </div>
            ))}
          </div>
        </section>

        {config.sections.slice(2).map((section) => (
          <section className="seo-article-section" key={section.title}>
            <div className="seo-section-heading">
              <h2>{section.title}</h2>
            </div>
            {section.body.map((paragraph) => (
              <p key={paragraph}><ArticleInline text={paragraph} /></p>
            ))}
            {section.code && <div className="guide-example"><pre><code>{section.code}</code></pre></div>}
          </section>
        ))}

        {config.fitCards && <section className="seo-article-section">
          <div className="seo-section-heading">
            {!reviewDate && <span>Fit</span>}
            <h2>{config.fitTitle}</h2>
          </div>
          <div className="seo-card-grid">
            {config.fitCards.map(([title, body]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>}

        {config.relatedLinks ? (
          <section className="seo-article-section">
            <div className="seo-section-heading">
              {!reviewDate && <span>Keep reading</span>}
              <h2>{config.relatedHeading || 'Where should I go next if I care about local meeting transcription?'}</h2>
            </div>
            <div className="seo-card-grid">
              {config.relatedLinks.map(([title, href, body]) => (
                <article key={href}>
                  <h3>
                    <a href={href}>{title}</a>
                  </h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        <section className="seo-article-section seo-faq-section">
          <div className="seo-section-heading">
            {!reviewDate && <span>FAQ</span>}
            <h2>{config.faqTitle}</h2>
          </div>
          <div className="faq-list dictation-faq-list">
            {config.faqItems.map((item, index) => (
              <details className="faq-item" open={index === 0} key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {config.sources && <EvidenceSources sources={config.sources} />}

        <footer className="seo-article-cta">
          <img src={iconUrl} alt="muesli local speech-to-text app icon" />
          <div>
            <h2>{config.ctaTitle}</h2>
            <p>{config.ctaBody}</p>
          </div>
          <a className="primary-cta download-cta" href={downloadUrl}>
            <span className="apple-mark" aria-hidden="true"></span>
            Download muesli
          </a>
        </footer>
      </article>
      <SiteFooterDirectory compact />
    </main>
  );
}

function SpeechToTextGuidePage({ route }) {
  const config = speechToTextGuideConfigs[route];

  useEffect(() => {
    const meta = routeMeta[route];
    document.title = meta.title;
    setCanonicalUrl(route);
  }, [route]);

  const structuredData = baseStructuredData(route, [
    pageBreadcrumb(route, config.breadcrumb),
    {
      '@type': 'Article',
      '@id': `${routeMeta[route].canonical}#article`,
      headline: config.articleHeadline,
      description: routeMeta[route].description,
      image: siteData.ogImageUrl,
      author: {
        '@type': 'Organization',
        name: siteData.name,
      },
      publisher: { '@id': `${siteData.siteUrl}/#organization` },
      mainEntityOfPage: { '@id': `${routeMeta[route].canonical}#webpage` },
    },
  ]);

  return (
    <main className="product-page article-page stt-guide-page">
      <JsonLd data={structuredData} />
      <ProductPageNav />

      <article className="seo-article">
        <figure className={`seo-article-image ${config.logoPair ? 'seo-article-image-logo' : ''}`}>
          <img src={config.image} alt={config.imageAlt} />
          {config.logoPair ? (
            <div className="model-logo-lockup" aria-label={config.logoPair.aria}>
              <img src={config.logoPair.left.src} alt={config.logoPair.left.alt} />
              <span aria-hidden="true">♡</span>
              <span className="model-logo-partner">
                <img src={config.logoPair.right.src} alt={config.logoPair.right.alt} />
              </span>
            </div>
          ) : null}
        </figure>

        <header className="seo-article-hero">

          <h1>{config.headline}</h1>
          <p>{config.subcopy}</p>
          <div className="seo-article-actions">
            <a className="primary-cta download-cta" href={downloadUrl}>
              <Download size={19} />
              Download for macOS
            </a>
            <a className="secondary-cta" href="/local-speech-to-text-glossary">
              Read the glossary
              <ArrowRight size={18} />
            </a>
          </div>
          <ArticleShareBar route={route} title={config.articleHeadline} />
        </header>

        <section className="seo-article-section seo-article-lede">
          {config.lede.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>{config.factsEyebrow || 'Model map'}</span>
            <h2>{config.factsTitle}</h2>
          </div>
          {config.tutorial && <config.tutorial />}
          <div className="seo-card-grid seo-guide-fact-grid">
            {config.facts.map(([title, body]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        {config.sections.slice(0, 2).map((section) => (
          <section className="seo-article-section" key={section.title}>
            <div className="seo-section-heading">
              <h2>{section.title}</h2>
            </div>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}

        <section className="seo-article-section seo-comparison-section">
          <div className="seo-section-heading">
            <span>{config.tableEyebrow || 'Comparison'}</span>
            <h2>{config.table.title}</h2>
          </div>
          <div className="seo-comparison-table" role="table" aria-label={config.table.aria}>
            <div className="seo-comparison-row seo-comparison-head" role="row">
              {config.table.columns.map((column) => (
                <strong key={column}>{column}</strong>
              ))}
            </div>
            {config.table.rows.map((row) => (
              <div className="seo-comparison-row" role="row" key={row[0]}>
                <strong>{row[0]}</strong>
                <span>{row[1]}</span>
                <span>{row[2]}</span>
              </div>
            ))}
          </div>
        </section>

        {config.sections.slice(2).map((section) => (
          <section className="seo-article-section" key={section.title}>
            <div className="seo-section-heading">
              <h2>{section.title}</h2>
            </div>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}

        <section className="seo-article-section">
          <div className="seo-section-heading">
            {!config.sources && <span>Keep reading</span>}
            <h2>Where should I go next?</h2>
          </div>
          <div className="seo-card-grid">
            {config.relatedLinks.map(([title, href, body]) => (
              <article key={href}>
                <h3>
                  <a href={href}>{title}</a>
                </h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="seo-article-section">
          <div className="seo-section-heading">
            <span>Sources</span>
            <h2>{config.sourceHeading || 'Primary sources and model references'}</h2>
          </div>
          <ul className="seo-source-list">
            {config.sources.map(([title, href]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer">{title}</a>
              </li>
            ))}
          </ul>
        </section>

        <footer className="seo-article-cta">
          <img src={iconUrl} alt="muesli local speech-to-text app icon" />
          <div>
            <h2>{config.ctaTitle || 'Want the speech-to-text layer to start on your own Mac?'}</h2>
            <p>{config.ctaBody || 'muesli is open-source, Mac-native, and built around local ASR models for dictation and meeting transcription on Apple Silicon.'}</p>
          </div>
          <a className="primary-cta download-cta" href={downloadUrl}>
            <span className="apple-mark" aria-hidden="true"></span>
            Download muesli
          </a>
        </footer>
      </article>
      <SiteFooterDirectory compact />
    </main>
  );
}

function EvidenceSources({ sources, date = reviewed, release = '0.8.5' }) {
  return (
    <aside className="evidence-sources" aria-label="Sources and review date">
      <p>Checked <time dateTime={date}>{formatBlogDate(date)}</time>. muesli features verified against release {release}. Vendor plans and features can change.</p>
      <ul>{sources.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
    </aside>
  );
}

function OnDeviceDictationPage() {
  useEffect(() => {
    const meta = routeMeta['/on-device-dictation'];
    document.title = meta.title;
    setCanonicalUrl('/on-device-dictation');
  }, []);

  const dictationStructuredData = baseStructuredData('/on-device-dictation', [
    pageBreadcrumb('/on-device-dictation', 'On-device Dictation'),
    faqSchema('/on-device-dictation', dictationFaqItems),
  ]);

  return (
    <main className="product-page dictation-page">
      <JsonLd data={dictationStructuredData} />
      <ProductPageNav />

      <section className="product-hero">
        <img className="product-hero-bg" src={presidioHeroBgUrl} alt="muesli on-device dictation for Mac shown in a calm solarpunk workspace" />
        <div className="product-hero-copy">
          <h1>Dictation that stays on your Mac.</h1>
          <p className="lede">
            muesli is a free, open-source dictation app for Apple Silicon Macs running macOS 14.2 or later.
            Download a local speech model, hold your hotkey, speak, and release to paste into the active text field.
          </p>
          <div className="cta-row">
            <a className="primary-cta download-cta" href={downloadUrl}>
              <Download size={19} />
              Download for macOS
            </a>
            <a className="secondary-cta" href="https://github.com/Muesli-HQ/muesli" target="_blank" rel="noreferrer">
              <Github size={18} />
              Read the source
            </a>
          </div>
        </div>

        <div className="dictation-demo-card" aria-label="muesli on-device dictation flow">
          <div className="notes-mock-chrome">
            <div className="notes-window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="notes-toolbar">
              <span>Aa</span>
              <span>☑</span>
              <span>▦</span>
            </div>
            <div className="notes-search">Search</div>
          </div>
          <div className="notes-mock-body">
            <aside className="notes-sidebar" aria-label="Notes folders">
              <div className="notes-folder muted">Quick Notes <span>1</span></div>
              <p>iCloud</p>
              <div className="notes-folder active">muesli Notes <span>12</span></div>
              <div className="notes-folder">Dictations <span>41</span></div>
              <div className="notes-folder">Meetings <span>8</span></div>
              <div className="notes-folder muted">Local AI <span>3</span></div>
            </aside>
            <div className="notes-list" aria-label="Recent notes">
              <strong>Previous 30 Days</strong>
              <div className="notes-list-item active">
                <b>On-device AI</b>
                <span>Today · Voice became text without leaving this Mac.</span>
              </div>
              <div className="notes-list-item">
                <b>Meeting recap</b>
                <span>No bot joined. Transcript stayed local.</span>
              </div>
              <div className="notes-list-item">
                <b>Launch tasks</b>
                <span>Clean up onboarding feedback.</span>
              </div>
            </div>
            <article className="notes-editor" aria-label="muesli note output">
              <div className="notes-date">Today at 11:52 AM</div>
              <h3>On-device AI for everyday words</h3>
              <p>
                Hold Right Command, speak naturally, and muesli pastes clean text into the note you were already writing.
              </p>
              <p>
                The dictation model runs on Apple Silicon. No hosted speech-to-text API is needed for quick thoughts,
                issue drafts, messages, or notes.
              </p>
              <div className="notes-caret" aria-hidden="true" />
            </article>
          </div>
          <div className="notes-muesli-status" aria-label="muesli dictation is listening locally">
            <div className="dictation-hotkey">
              <img src={iconUrl} alt="muesli local speech-to-text app icon" />
              <span>Hold Right Cmd</span>
              <div className="mini-wave" aria-hidden="true">
                <b />
                <b />
                <b />
                <b />
              </div>
            </div>
            <div className="dictation-local-strip">
              <span><HardDrive size={15} /> local model</span>
              <span><ShieldCheck size={15} /> no STT API</span>
            </div>
          </div>
        </div>
      </section>

      <CoreFeatureVisual type="dictation" />
      <FeatureTour type="dictation" />

      <section className="dictation-answer-strip" aria-label="muesli on-device dictation summary">
        {dictationAnswerCards.map((card) => (
          <article key={card.title}>
            <h2>{card.title}</h2>
            <p>{card.body}</p>
          </article>
        ))}
      </section>

      <section className="product-section product-section-tight">
        <div className="product-story-grid">
          <div className="product-section-heading story-heading">
            <h2>For the text you were going to type anyway.</h2>
            <p>
              Dictation is most useful when it disappears into normal work. muesli does not ask you to move your writing
              into a recorder app. It listens from the menu bar and pastes into Messages, Slack, Linear, Notion, Google
              Docs, email, terminals, issue trackers, or wherever the cursor is waiting.
            </p>
          </div>
          <figure className="story-visual">
            <img src={solarpunkDictationUrl} alt="A warm greenhouse workspace with a laptop and a blurred person nearby, suggesting natural local dictation" />
            <figcaption>
              <span>local speech layer</span>
              <strong>voice in, text out, no hosted STT detour</strong>
            </figcaption>
          </figure>
        </div>

        <div className="dictation-step-grid">
          {dictationSteps.map((step) => {
            const Icon = step.icon;
            return (
              <article className="dictation-step" key={step.title}>
                <Icon size={22} />
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="product-section evidence-dictation">
        <h2>Try an offline draft</h2>
        <ol>
          <li>Download a local speech model in muesli. Allow microphone, Input Monitoring and Accessibility access during setup.</li>
          <li>Select local cleanup or turn cleanup off, then disconnect from the internet. Open a draft in Notes or your email app.</li>
          <li>Hold your configured hotkey and say: “Please send the revised proposal by Friday.” Release, check the pasted text, and correct any names or punctuation.</li>
        </ol>
        <p>Some models require newer macOS versions. Secure fields and apps that restrict Accessibility may need manual pasting. Review text before sending it.</p>
        <p>For setup help, read the <a href="/offline-dictation-mac/">offline dictation guide</a>. Compare the <a href="/superwhisper-alternative/">Superwhisper workflow</a>, or use <a href="/meeting-notes/">meeting transcription</a> for a call.</p>
      </section>

      <section className="product-section dictation-proof-section">
        <div className="dictation-proof-card">
          <h2>Choose where each step runs.</h2>
          <p>
            Local speech recognition processes audio on your Mac. Hosted dictation is optional and sends audio
            to OpenAI or through OpenRouter. Hosted cleanup sends text; hosted summaries send meeting content.
            Optional iCloud sync transfers text and sync metadata, not audio. A local speech model alone does not
            make every enabled feature offline.
          </p>
          <div className="dictation-note-list">
            {dictationNotes.map((note) => (
              <article key={note.title}>
                <h3>{note.title}</h3>
                <p>{note.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="product-section dictation-models-section">
        <div>
          <h2>Choose a model for your speech and hardware.</h2>
          <p>
            The recommended path is Parakeet on the Apple Neural Engine for quick dictation. muesli also supports
            Whisper and Qwen3 ASR options for people who care more about a particular language, model family, or
            accuracy tradeoff than raw speed.
          </p>
        </div>
        <p>Time from releasing the hotkey to pasted text depends on your Mac, model, recording length,
          model warmup and cleanup settings. There is no controlled latency benchmark for these configurations
          on this page. Try the same
          short draft with each downloaded model before choosing.</p>
        <div className="model-table" role="table" aria-label="muesli dictation model options">
          {dictationModels.map(([model, fit, runtime, note]) => (
            <div className="model-row" role="row" key={model}>
              <strong>{model}</strong>
              <span>{fit}</span>
              <span>{runtime}</span>
              <b>{note}</b>
            </div>
          ))}
        </div>
      </section>

      <section className="product-section"><EvidenceSources sources={muesliSources} /></section>

      <section className="product-section dictation-faq-section">
        <div className="dictation-faq-heading">
          <h2>What “on-device” means here.</h2>
          <p>Short answers for the parts people usually want clarified before trusting dictation software.</p>
        </div>
        <div className="faq-list dictation-faq-list">
          {dictationFaqItems.map((item, index) => (
            <details className="faq-item" open={index === 0} key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="product-bottom-cta">
        <img src={iconUrl} alt="muesli local speech-to-text app icon" />
        <h2>Try local-first dictation before renting another speech pipeline.</h2>
        <p>Open-source, Mac-native, and built for people who would rather keep their voice close.</p>
        <a className="primary-cta download-cta" href={downloadUrl}>
          <span className="apple-mark" aria-hidden="true"></span>
          Download muesli
        </a>
      </section>
      <SiteFooterDirectory compact />
    </main>
  );
}

function MeetingNotesPage() {
  useEffect(() => {
    const meta = routeMeta['/meeting-notes'];
    document.title = meta.title;
    setCanonicalUrl('/meeting-notes');
  }, []);

  const meetingStructuredData = baseStructuredData('/meeting-notes', [
    pageBreadcrumb('/meeting-notes', 'Meeting Notes'),
    faqSchema('/meeting-notes', meetingFaqItems),
  ]);

  return (
    <main className="product-page meeting-page">
      <JsonLd data={meetingStructuredData} />
      <ProductPageNav />

      <section className="product-hero meeting-hero">
        <img className="product-hero-bg" src={solarpunkMeetingNotesUrl} alt="muesli local-first meeting notes workspace for Mac without a meeting bot" />
        <div className="product-hero-copy">
          <h1>Only Notes. No uninvited bots.</h1>
          <p className="lede">
            muesli records from your own Mac, captures microphone and computer audio, and turns the transcript into
            meeting notes you can actually review. The meeting does not need another participant named “AI Notetaker.”
          </p>
          <div className="cta-row">
            <a className="primary-cta download-cta" href={downloadUrl}>
              <Download size={19} />
              Download for macOS
            </a>
            <a className="secondary-cta" href="https://github.com/Muesli-HQ/muesli" target="_blank" rel="noreferrer">
              <Github size={18} />
              Read the source
            </a>
          </div>
        </div>

        <figure className="meeting-hero-card">
          <img src={solarpunkMeetingNotesUrl} alt="A warm solarpunk meeting workspace with notebooks, a laptop, and blurred people at the table" />
          <figcaption className="meeting-listening-pill" aria-label="muesli is listening to this meeting">
            <img src={iconUrl} alt="muesli local speech-to-text app icon" />
            <span className="meeting-listening-wave" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="meeting-stop-indicator" aria-hidden="true" />
          </figcaption>
        </figure>
      </section>

      <CoreFeatureVisual type="meeting" />
      <FeatureTour type="meeting" />

      <section className="dictation-answer-strip meeting-answer-strip" aria-label="muesli meeting notes summary">
        {meetingAnswerCards.map((card) => (
          <article key={card.title}>
            <h2>{card.title}</h2>
            <p>{card.body}</p>
          </article>
        ))}
      </section>

      <section className="product-section product-section-tight">
        <div className="product-story-grid meeting-story-grid">
          <div className="product-section-heading story-heading meeting-story-heading">
            <h2>Most meeting notes should begin with a transcript you control.</h2>
            <p>
              A summary is only useful if you can check it. muesli keeps the raw meeting record close: what you said,
              what came through your speakers, and the notes generated from that transcript. Use it for standups,
              customer calls, research chats, interviews, or the messy internal meeting where the real decisions happen.
            </p>
          </div>

          <aside className="meeting-evidence-card" aria-label="muesli meeting notes workflow">
            <h3>Keep the source material close, then let AI help with the shape.</h3>
            <p>
              The useful thing is not a beautiful summary by itself. It is a reviewable record of the call: microphone,
              system audio, transcript, then notes. muesli keeps those layers visible instead of asking you to trust a
              black-box recap.
            </p>
            <div className="meeting-evidence-list">
              <article>
                <span>01</span>
                <strong>Capture</strong>
                <p>Record your voice and the call audio from your own Mac.</p>
              </article>
              <article>
                <span>02</span>
                <strong>Review</strong>
                <p>Use the transcript as the source when names, decisions, or wording matter.</p>
              </article>
              <article>
                <span>03</span>
                <strong>Export</strong>
                <p>Save notes, transcript, or the full meeting as Markdown or PDF.</p>
              </article>
            </div>
          </aside>
        </div>

        <div className="dictation-step-grid">
          {meetingSteps.map((step) => {
            const Icon = step.icon;
            return (
              <article className="dictation-step meeting-step" key={step.title}>
                <Icon size={22} />
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="product-section dictation-proof-section meeting-proof-section">
        <div className="dictation-proof-card">
          <h2>Meeting memory should not require renting another attendee.</h2>
          <p>
            Bot-based notetakers are convenient until the room changes because they are there. muesli takes a quieter
            route: record from the machine you control, keep the transcript reviewable, and use summaries as a layer
            on top of the source material rather than a replacement for it.
          </p>
          <div className="dictation-note-list">
            {meetingNotes.map((note) => (
              <article key={note.title}>
                <h3>{note.title}</h3>
                <p>{note.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="product-section dictation-models-section meeting-export-section">
        <div>
          <h2>Keep the notes useful, but keep the source nearby.</h2>
          <p>
            muesli can generate structured meeting notes, action items, and summaries, then export them as PDF or
            Markdown. If the wording matters, jump back to the transcript before treating the notes as the record.
          </p>
        </div>
        <div className="meeting-export-list" aria-label="muesli meeting note outputs">
          <article>
            <span>01</span>
            <h3>Notes</h3>
            <p>Clean summary, decisions, action items, and follow-ups.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Transcript</h3>
            <p>The raw meeting text stays available for review and correction.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Export</h3>
            <p>Save notes, transcript, or the full meeting as Markdown or PDF.</p>
          </article>
        </div>
      </section>

      <section className="product-section dictation-faq-section">
        <div className="dictation-faq-heading">
          <h2>What “without a bot” means here.</h2>
          <p>Short answers for the parts people usually want clear before trusting meeting notes software.</p>
        </div>
        <div className="faq-list dictation-faq-list">
          {meetingFaqItems.map((item, index) => (
            <details className="faq-item" open={index === 0} key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="product-bottom-cta meeting-bottom-cta">
        <img src={iconUrl} alt="muesli local speech-to-text app icon" />
        <h2>Try meeting notes that do not enter the room before you do.</h2>
        <p>Mac-native, local-first, and built around a transcript you can inspect.</p>
        <a className="primary-cta download-cta" href={downloadUrl}>
          <span className="apple-mark" aria-hidden="true"></span>
          Download muesli
        </a>
      </section>
      <SiteFooterDirectory compact />
    </main>
  );
}

function LocalFirstPage() {
  useEffect(() => {
    const meta = routeMeta['/local-first-ai'];
    document.title = meta.title;
    setCanonicalUrl('/local-first-ai');
  }, []);

  const localFirstStructuredData = baseStructuredData('/local-first-ai', [
    pageBreadcrumb('/local-first-ai', 'Local-first AI'),
    faqSchema('/local-first-ai', localFirstFaqItems),
  ]);

  return (
    <main className="product-page local-first-page">
      <JsonLd data={localFirstStructuredData} />
      <ProductPageNav />

      <section className="product-hero local-first-hero">
        <img className="product-hero-bg" src={solarpunkLocalFirstUrl} alt="Local-first AI speech-to-text workspace for Mac with notes and on-device processing" />
        <div className="product-hero-copy">
          <h1>AI that stays on your Mac.</h1>
          <p className="lede">
            muesli turns speech into text locally, so everyday dictation and meeting transcripts do not have to begin
            with a cloud upload.
          </p>
          <div className="cta-row">
            <a className="primary-cta download-cta" href={downloadUrl}>
              <Download size={19} />
              Download for macOS
            </a>
            <a className="secondary-cta" href="https://github.com/Muesli-HQ/muesli" target="_blank" rel="noreferrer">
              <Github size={18} />
              Read the source
            </a>
          </div>
        </div>

        <figure className="meeting-hero-card local-first-hero-card">
          <img src={solarpunkLocalFirstUrl} alt="A warm solarpunk desk with a laptop, notebooks, plants, and small local hardware in sunlight" />
          <figcaption className="local-compute-pill" aria-label="muesli local compute status">
            <HardDrive size={18} />
            <span>local model</span>
          </figcaption>
        </figure>
      </section>

      <section className="dictation-answer-strip local-first-answer-strip" aria-label="muesli local-first summary">
        {localFirstAnswerCards.map((card) => (
          <article key={card.title}>
            <h2>{card.title}</h2>
            <p>{card.body}</p>
          </article>
        ))}
      </section>

      <section className="product-section product-section-tight">
        <div className="product-story-grid">
          <div className="product-section-heading story-heading local-first-story-heading">
            <h2>Privacy is easier when less leaves in the first place.</h2>
            <p>
              Speech-to-text should sit inside the device boundary. Your Mac hears the audio, transcribes it, and gives
              you text. More complex work can still go to stronger models when you choose, but transcription should not
              start with a cloud upload.
            </p>
          </div>

          <aside className="local-first-machine-card" aria-label="muesli local-first design">
            <h3>Basic transcription should not need a server.</h3>
            <p>
              Cloud GPUs are useful. Put them to work on harder tasks: reasoning, long summaries, integrations, and
              model-heavy workflows. Turning speech into text should happen on the machine already listening.
            </p>
            <div className="local-first-circuit">
              <span><Mic2 size={16} /> audio</span>
              <ArrowRight size={18} />
              <span><Cpu size={16} /> Mac</span>
              <ArrowRight size={18} />
              <span><FileText size={16} /> text</span>
            </div>
          </aside>
        </div>

        <div className="dictation-step-grid">
          {localFirstPrinciples.map((item, index) => {
            const icons = [HardDrive, CloudOff, Github];
            const Icon = icons[index];
            return (
              <article className="dictation-step local-first-step" key={item.title}>
                <Icon size={22} />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="product-section dictation-models-section local-first-stack-section">
        <div>
          <h2>Local transcription. Explicit connections.</h2>
          <p>
            muesli is not pretending the internet does not exist. It makes the boundary clear: speech-to-text starts on
            the Mac, storage stays local, and external providers are named parts of the workflow.
          </p>
        </div>
        <div className="local-first-stack-list" aria-label="muesli local-first architecture">
          {localFirstStack.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="product-section dictation-proof-section">
        <div className="dictation-proof-card local-first-proof-card">
          <h2>Open-source is how trust is established.</h2>
          <p>
            A privacy claim is weak if the product is a sealed box. muesli’s code is public, so the important details can
            be inspected: what permissions are requested, where transcripts are stored, which model path runs, and when
            an optional integration is allowed to send data elsewhere.
          </p>
          <div className="dictation-note-list">
            <article>
              <h3>Permissions are tied to features</h3>
              <p>Microphone, Accessibility, Input Monitoring, Screen Recording, and Calendar each map to concrete app behavior.</p>
            </article>
            <article>
              <h3>Storage is local by default</h3>
              <p>Dictations, meetings, transcripts, and notes are kept in app storage on the Mac instead of a hosted dashboard.</p>
            </article>
            <article>
              <h3>Integrations stay visible</h3>
              <p>OpenAI, OpenRouter, ChatGPT, Google Calendar, and model downloads are optional layers, not hidden transcription defaults.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="product-section dictation-faq-section">
        <div className="dictation-faq-heading">
          <h2>What local-first means here.</h2>
          <p>Short answers about muesli’s local transcription path, optional network features, and open-source design.</p>
        </div>
        <div className="faq-list dictation-faq-list">
          {localFirstFaqItems.map((item, index) => (
            <details className="faq-item" open={index === 0} key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="product-bottom-cta">
        <img src={iconUrl} alt="muesli local speech-to-text app icon" />
        <h2>Try speech-to-text that starts on the machine you already trust.</h2>
        <p>Open-source, Mac-native, and designed to keep the default path close.</p>
        <a className="primary-cta download-cta" href={downloadUrl}>
          <span className="apple-mark" aria-hidden="true"></span>
          Download muesli
        </a>
      </section>
      <SiteFooterDirectory compact />
    </main>
  );
}

function HeroBackdrop() {
  const backdropRef = useRef(null);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const hero = backdrop.closest('.hero');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reset = () => {
      backdrop.style.setProperty('--scene-x', '0px');
      backdrop.style.setProperty('--scene-y', '0px');
    };
    const move = (event) => {
      if (motion.matches || !pointer.matches) return;
      const bounds = hero.getBoundingClientRect();
      backdrop.style.setProperty('--scene-x', `${(event.clientX - bounds.left - bounds.width / 2) / bounds.width * -18}px`);
      backdrop.style.setProperty('--scene-y', `${(event.clientY - bounds.top - bounds.height / 2) / bounds.height * -12}px`);
    };
    const observer = new IntersectionObserver(([entry]) => {
      backdrop.dataset.visible = String(entry.isIntersecting);
    });
    observer.observe(hero);
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', reset);
    motion.addEventListener('change', reset);
    reset();
    return () => {
      observer.disconnect();
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return (
    <div ref={backdropRef} className="hero-motion" aria-hidden="true">
      <div className="hero-motion-parallax">
        <img className="hero-motion-image" src={presidioHeroBgUrl} alt="" fetchPriority="high" />
      </div>
    </div>
  );
}

function ReleaseAnnouncement() {
  const [release, setRelease] = useState(releaseSnapshot);
  useEffect(() => {
    const controller = new AbortController();
    const moduleUrl = '/latest-stable-release.mjs';
    import(/* @vite-ignore */ moduleUrl)
      .then(({ latestStableRelease }) => latestStableRelease({ signal: controller.signal }))
      .then(({ version, notesUrl }) => {
        if (!controller.signal.aborted) setRelease({ version, notesUrl });
      })
      .catch(() => {}); // The prerendered release and its notes stay paired if GitHub is unavailable.
    return () => controller.abort();
  }, []);

  return (
    <a className="plugin-announcement" href={release.notesUrl}>
      <span>{`muesli ${release.version} is here`}</span>
      <span className="plugin-announcement-link">See what’s new <ArrowRight size={14} aria-hidden="true" /></span>
    </a>
  );
}

function LandingPage({ windows = false }) {
  const path = windows ? '/windows' : '/';
  const repository = windows ? windowsProduct.repositoryUrl : siteData.repositoryUrl;
  const [stars, setStars] = useState(githubStats.stars);
  const [brewCopied, setBrewCopied] = useState(false);

  useEffect(() => {
    document.title = routeMeta[path].title;
    setCanonicalUrl(path);
  }, [path]);

  useEffect(() => {
    if (windows) return;
    const controller = new AbortController();
    fetch('https://api.github.com/repos/Muesli-HQ/muesli', { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (Number.isInteger(data?.stargazers_count) && data.stargazers_count >= 0) {
          setStars(data.stargazers_count);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, [windows]);

  useEffect(() => {
    if (window.twttr?.widgets) {
      window.twttr.widgets.load();
      return;
    }

    const existingScript = document.querySelector('script[src="https://platform.twitter.com/widgets.js"]');
    if (existingScript) return;

    const script = document.createElement('script');
    script.src = 'https://platform.twitter.com/widgets.js';
    script.async = true;
    script.charset = 'utf-8';
    document.body.appendChild(script);
  }, []);

  async function copyBrewCommand() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(brewCommand);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = brewCommand;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      setBrewCopied(true);
      window.setTimeout(() => setBrewCopied(false), 1800);
    } catch {
      setBrewCopied(false);
    }
  }

  const landingStructuredData = windows
    ? baseStructuredData(path, [faqSchema(path, windowsFaq)])
    : baseStructuredData('/');

  return (
    <main className="no-graphics has-plugin-announcement" data-platform={windows ? 'windows' : undefined}>
      {windows && <link rel="stylesheet" href={windowsStyles} />}
      {windows ? (
        <a className="plugin-announcement" href={windowsProduct.downloadUrl}>
          <span>muesli is on Windows</span>{' '}
          <span className="plugin-announcement-link">Microsoft Store <ArrowRight size={14} aria-hidden="true" /></span>
        </a>
      ) : <ReleaseAnnouncement />}
      <JsonLd data={landingStructuredData} />
      <FloatingNav className="nav">
        <a className="brand" href="#top" aria-label="muesli home">
          <img src={iconUrl} alt="muesli local speech-to-text app icon" />
          <span>muesli</span>
        </a>
        <div className="nav-links">
          {windows ? <><WindowsProductMenu /><PlatformsMenu /></> : <ProductMenu />}
          <a href={windows ? '/windows/privacy' : '#privacy'}>Privacy</a>
          {!windows && <a href="/changelog">Changelog</a>}
          <a href="/blog">Blog</a>
          {windows ? <a className="nav-help" href="#faq">Help</a> : <a className="nav-help" href="/docs/">Docs</a>}
          <a className="github-stars" href={repository} target="_blank" rel="noreferrer"
            aria-label={windows ? 'muesli for Windows on GitHub' : stars == null ? 'muesli on GitHub' : `muesli on GitHub, ${stars.toLocaleString()} stars`}>
            <svg className="github-stars-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .297a12 12 0 0 0-3.793 23.385c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.085 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.303-5.467-1.334-5.467-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.323 3.301 1.23a11.52 11.52 0 0 1 3.003-.404c1.018.005 2.042.138 3.003.404 2.291-1.553 3.297-1.23 3.297-1.23.654 1.652.243 2.873.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.625-5.479 5.922.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297Z" />
            </svg>
            {windows ? <span>GitHub</span> : <>
              <Star className="github-stars-star" size={12} fill="currentColor" aria-hidden="true" />
              <span>{formatStars(stars)}</span>
            </>}
          </a>
        </div>
      </FloatingNav>

      <section className="hero" id="top">
        <HeroBackdrop />
        <div className="hero-copy">

          <h1>Your speech should belong to you.</h1>
          <p className="lede hero-summary">{windows ? 'Free dictation and meeting transcription for Windows.' : 'Free dictation and meeting transcription for your Mac.'}</p>
          <ul className="hero-benefits" aria-label="muesli benefits">
            <li><a href={windows ? '#privacy' : '/local-first-ai/'}><Cpu size={21} aria-hidden="true" /><span>Local/On-device</span></a></li>
            <li><a href={repository} target="_blank" rel="noreferrer"><Github size={21} aria-hidden="true" /><span>Open Source</span></a></li>
            <li><a href={windows ? '#dictation' : '/on-device-dictation/'}><Zap size={21} fill="currentColor" aria-hidden="true" /><span>Blazing fast</span></a></li>
          </ul>
          <div className="cta-row">
            {windows ? <WindowsDownload /> : (
              <a className="primary-cta download-cta" href={downloadUrl}>
                <Download size={19} />
                Download for macOS
              </a>
            )}
          </div>
          {!windows && <button
            className={`brew-pill${brewCopied ? ' is-copied' : ''}`}
            type="button"
            onClick={copyBrewCommand}
            aria-label={brewCopied ? 'Homebrew command copied' : 'Copy Homebrew install command'}
          >
            {brewCopied ? <ClipboardCheck size={16} /> : <Clipboard size={16} />}
            <code>{brewCommand}</code>
            {brewCopied && <span role="status">Copied</span>}
          </button>}
        </div>
        <PixelGarden />
      </section>

      {windows ? <WindowsDemo /> : (
        <section className="notes-section" id="notes">

          <div className="notes-layout">
            <div>
              <h2>Speak. muesli takes care of the rest.</h2>
              <p>
                Hold your hotkey, speak, and release. muesli types your words into the app you’re using.
              </p>
            </div>
            <div className="flow-card">
              {workflow.map((item, index) => (
                <div className="flow-step" key={item}>
                  <span>{index + 1}</span>
                  <p>{item}</p>
                  {index < workflow.length - 1 && <ArrowRight size={18} />}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="feature-band">
        {(windows ? windowsFeatureRows : featureRows).map((feature) => {
          const Icon = feature.icon;
          const content = (
            <>
              <Icon size={22} />
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
              {feature.dictationPill && (
                <div className="dictation-pill" aria-label="muesli floating dictation control">
                  <img src={iconUrl} alt="muesli local speech-to-text app icon" />
                  <span>{windows ? 'Hold F8 to dictate' : 'Hold Right Cmd to dictate'}</span>
                </div>
              )}
              {feature.prompt && <div className="feature-prompt">{feature.prompt}</div>}
              {feature.logos && (
                <div className="provider-logos" aria-label="Supported model providers">
                  {providerLogos.map((logo) => (
                    <img key={logo.alt} src={logo.src} alt={logo.alt} />
                  ))}
                </div>
              )}
              {feature.meetingLogos && (
                <div className="meeting-logos" aria-label="Supported meeting surfaces">
                  {meetingLogos.map((logo) => (
                    <img key={logo.alt} src={logo.src} alt={logo.alt} />
                  ))}
                </div>
              )}
              {feature.linkLabel && (
                <span className="feature-link-label">
                  {feature.linkLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              )}
            </>
          );

          if (feature.href) {
            return (
              <a className="feature feature-link" href={feature.href} key={feature.title}>
                {content}
              </a>
            );
          }

          return (
            <article className="feature" key={feature.title}>
              {content}
            </article>
          );
        })}
      </section>

      <section className="user-ticker" aria-label="Teams where muesli users work">
        <p>Used by professionals everywhere to speed up their thoughts</p>
        <div className="ticker-window">
          <div className="ticker-track">
            {[...userLogos, ...userLogos].map((logo, index) => (
              <div className="ticker-logo" key={`${logo.name}-${index}`}>
                {logo.svg ? (
                  <span
                    className="ticker-wordmark"
                    role="img"
                    aria-label={logo.name}
                    dangerouslySetInnerHTML={{ __html: logo.svg }}
                  />
                ) : logo.img ? (
                  <img src={logo.img} alt={logo.name} />
                ) : (
                  <>
                    <span>{logo.name}</span>
                    {logo.subname && <small>{logo.subname}</small>}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {!windows && <><HomepageFeatures /><AgentFeature /></>}

      <section id="hall-of-fame" className="testimonials-section" aria-label="muesli testimonials from X">
        <div className="testimonials-heading">

          <h2>People are already making speech feel local again.</h2>
        </div>
        <TweetWall />
      </section>

      <section className="privacy-section" id="privacy">
        {!windows && <div className="privacy-art">
          <div className="comparison-card">
            <div className="comparison-column cloud-column">
              <span>Cloud dictation</span>
              <strong>Upload first, wait later</strong>
              <p>Speech leaves your machine, needs internet, waits in a hosted queue, then pastes when the round trip finishes.</p>
              <div className="cloud-demo" aria-hidden="true">
                <div className="workflow-card source-card">
                  <span>voice</span>
                  <strong>“send the recap”</strong>
                </div>
                <div className="cloud-route">
                  <i />
                  <i />
                  <i />
                  <em>upload</em>
                  <em>queue</em>
                  <em>return</em>
                </div>
                <div className="cloud-stack">
                  <div className="server-rack">
                    <b />
                    <b />
                    <b />
                  </div>
                  <span>hosted ASR</span>
                </div>
                <div className="latency-card">
                  <span>needs internet</span>
                  <strong>paste delayed</strong>
                  <small>round trip pending</small>
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
            <div className="comparison-column local-column">
              <span>muesli</span>
              <strong>Local speech, instant paste</strong>
              <p>Works without internet after install, stays Mac-native, and pastes from your own machine without a meeting bot.</p>
              <div className="local-demo" aria-hidden="true">
                <div className="local-core">
                  <img src={iconUrl} alt="muesli local speech-to-text app icon" />
                  <span>on your Mac</span>
                </div>
                <div className="local-trace">
                  <b />
                  <b />
                  <b />
                </div>
                <div className="output-card">
                  <span>pasted now</span>
                  <strong>clean text</strong>
                  <small>offline ok</small>
                </div>
                <div className="local-badges">
                  <span>no bot</span>
                  <span>inspectable</span>
                </div>
              </div>
            </div>
          </div>
        </div>}
        <div className="privacy-copy">
          {windows ? <>
            <h2>Your transcripts stay on your PC.</h2>
            <p>Download a speech model once to dictate and transcribe meetings offline. If you use a cloud provider for chat or summaries, it receives the content you send it.</p>
            <a className="indic-guide-link" href="/windows/privacy">Windows Privacy Policy <ArrowRight size={17}/></a>
          </> : <>

          <h2>No guest in the meeting. No rented speech pipeline.</h2>
          <p>
            muesli is personal, friendly, and local. The code is inspectable, the workflow is Mac-native,
            and the promise is clear: speech is intimate infrastructure, not a subscription toll road.
          </p>
          </>}
          <div className="trust-grid">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div className="trust-item" key={item.text}>
                  <Icon size={18} />
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {!windows && <section className="changelog-section indic-feature" id="indic-transcription" aria-labelledby="indic-title">
        <div className="changelog-heading">
          <h2 id="indic-title">Hinglish and 22 Indian languages. On your Mac.</h2>
          <p>
            Dictate messages and transcribe meetings with muesli’s on-device Bodhan models.
            Speak Hindi, Tamil, Bengali, Telugu, Marathi, and more, including Hindi-English conversations.
            Choose native-script text or Romanized output with Bodhan Flex.
          </p>
        </div>
        <ul className="indic-highlights" aria-label="Indic transcription features">
          <li>22 Indian languages</li>
          <li>Native and Romanized scripts</li>
          <li>On-device transcription</li>
        </ul>
        <a className="indic-guide-link" href="/blog/hinglish-dictation-mac/">
          Set up Hinglish dictation on Mac <ArrowRight size={18} aria-hidden="true" />
        </a>
      </section>}

      <section className="faq" id="faq">
        <div>

          <h2>{windows ? 'Getting started on Windows' : 'Common fixes for setup, permissions, and meeting capture.'}</h2>
        </div>
        <div className="faq-list">
          {(windows ? windowsFaq : faqItems).map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <SupportAnswer item={item} />
            </details>
          ))}
        </div>
      </section>

      <SiteEnding windows={windows} />

    </main>
  );
}

export function App({ pathname = '/' }) {
  const path = normalizePath(pathname);
  const legalPage = legalPages[path];

  if (newFeatures[path]) return <><JsonLd data={baseStructuredData(path)} /><FeaturePage feature={newFeatures[path]} type={path.split('/').pop()} nav={<ProductPageNav />} footer={<SiteEnding />} /></>;

  if (path === '/brand') return <BrandPage nav={<ProductPageNav />} footer={<SiteFooterDirectory compact />} />;

  if (legalPage) {
    return <LegalPage page={legalPage} path={path} />;
  }

  if (docsPages[path]) {
    return <DocsPage route={path} />;
  }

  if (path === '/ios') {
    return <IosPage />;
  }

  if (path === '/help/ios') {
    return <IosHelpPage />;
  }

  if (path === '/help') {
    return <HelpPage />;
  }

  if (path === '/changelog') {
    return <ChangelogPage />;
  }

  const bodhanPost = articlePosts.find(post => post.path === path);
  if (bodhanPost) return <BodhanArticle post={bodhanPost} />;

  if (path === '/blog') {
    return <BlogPage />;
  }

  if (searchGuides[path]) {
    return <SearchGuidePage route={path} />;
  }

  if (path === '/on-device-dictation') {
    return <OnDeviceDictationPage />;
  }

  if (path === '/mac-dictation-app') {
    return <MacDictationAppPage />;
  }

  if (path === '/best-dictation-apps-mac') {
    return <BestDictationAppsMacPage />;
  }

  if (path === '/offline-dictation-mac') {
    return <OfflineDictationMacPage />;
  }

  if (path === '/apple-neural-engine-speech-to-text-mac') {
    return <AppleNeuralEngineSpeechPage />;
  }

  if (path === '/local-speech-to-text-glossary') {
    return <LocalSpeechToTextGlossaryPage />;
  }

  if (speechToTextGuideConfigs[path]) {
    return <SpeechToTextGuidePage route={path} />;
  }

  if (path === '/bot-free-meeting-notes') {
    return <AlternativeComparisonPage route={path} />;
  }

  if (path === '/apple-dictation-alternative') {
    return <AlternativeComparisonPage route={path} />;
  }

  if (path === '/littlebird-alternative' || path === '/coast-local-alternative' || path === '/screenpipe-alternative' || path === '/granola-vs-muesli' || path === '/superwhisper-alternative' || path === '/otter-ai-alternative' || path === '/fireflies-ai-alternative') {
    return <AlternativeComparisonPage route={path} />;
  }

  if (path === '/meeting-notes') {
    return <MeetingNotesPage />;
  }

  if (path === '/local-first-ai') {
    return <LocalFirstPage />;
  }

  return <LandingPage windows={path === '/windows'} />;
}
