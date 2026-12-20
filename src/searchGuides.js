// Editorial content for existing search landing pages. Keep metadata, visible
// answers, and generated discovery files on the same source of truth.
const sources = {
  granolaPlans: ['Granola plans and pricing', 'https://www.granola.ai/pricing'],
  granolaCapture: ['Granola transcription and transcript access', 'https://docs.granola.ai/help-center/taking-notes/transcription'],
  granolaSecurity: ['Granola data storage and security', 'https://www.granola.ai/security'],
  flow: ['Wispr Flow features and internet requirement', 'https://docs.wisprflow.ai/articles/2772472373-what-is-flow'],
  flowPlans: ['Wispr Flow plans and pricing', 'https://docs.wisprflow.ai/articles/9559327591-flow-plans-and-what-s-included'],
  superwhisper: ['Superwhisper offline transcription', 'https://superwhisper.com/offline-transcription'],
  superwhisperPlans: ['Superwhisper Pro pricing', 'https://superwhisper.com/docs/get-started/sw-pro'],
  voiceink: ['VoiceInk local and cloud models', 'https://tryvoiceink.com/docs/ai-models'],
  voiceinkPlans: ['VoiceInk Mac pricing and requirements', 'https://tryvoiceink.com/pricing'],
  apple: ['Apple Dictation setup and on-device availability', 'https://support.apple.com/en-gb/guide/mac-help/-mh40584/mac'],
  parakeet: ['NVIDIA Parakeet TDT 0.6B v3 model card', 'https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3'],
};

const reviewed = '2026-09-09';
const requirements = 'Apple Silicon Mac, macOS 14.2 or later. Some models require a newer macOS version.';
const transcriptExample = '# Project check-in\n\n**Date:** September 9, 2026\n**Duration:** 2m 0s\n**Words:** 15\n\n---\n\n## Raw Transcript\n\nYou: I will send the draft today.\nSpeaker 1: I will review it tomorrow morning.';

export const searchGuides = {
  '/granola-alternative': {
    title: 'Free, Open-Source Granola Alternative for Mac | muesli',
    description: 'Compare muesli and Granola for Mac meeting notes: local transcription, free use, transcript access, PDF and Markdown exports, and optional AI summaries.',
    headline: 'A free, open-source Granola alternative for Mac.',
    label: 'Granola alternative',
    image: 'granola',
    imageAlt: 'Dutch Golden Age-inspired painting of two people talking beside books and a writing desk',
    reviewed,
    intro: 'muesli transcribes meetings on your Mac and saves the transcript locally. Use it for microphone and system-audio capture, speaker labels, and PDF or Markdown exports. The app is free and MIT-licensed. AI summaries are optional.',
    note: 'We checked Granola’s features and US pricing on September 9, 2026.',
    sections: [
      {
        id: 'comparison', title: 'How do muesli and Granola compare?',
        paragraphs: ['Both apps capture meeting audio without joining the call as a bot. The useful distinction is where transcription runs, how you use the saved record, and which collaboration features you need.'],
        table: {
          columns: ['Feature', 'muesli for Mac', 'Granola'],
          rows: [
            ['Meeting capture', 'Microphone and system audio from your Mac; no meeting bot.', 'Device audio capture; no meeting bot.'],
            ['Processing and storage', 'On-device transcription and local history. Cloud summaries and iCloud text sync are optional.', 'Hosted transcription and AI notes. Stores transcripts and notes; does not retain meeting audio recordings.'],
            ['Transcript access', 'Review the raw transcript and export it as Markdown or PDF.', 'View the transcript and copy all of it from the transcript panel.'],
            ['Notes and sharing', 'Export notes, transcript, or the full meeting as a file.', 'Shared notes and folders, with integrations on paid plans.'],
            ['Cost', 'Free app with no muesli transcription subscription. Optional external AI providers may charge.', 'Basic: $0 with limited history. Business: $14 per user/month with unlimited notes and history.'],
          ],
        },
        sources: ['granolaCapture', 'granolaSecurity', 'granolaPlans'],
      },
      {
        id: 'fit', title: 'When does muesli fit your workflow?',
        paragraphs: ['Choose muesli if you want to transcribe meetings on Apple Silicon, keep a local record, and work with ordinary files. You can inspect the source, use dictation in the same app, and choose a summary provider separately.', 'Granola is worth keeping if your team relies on shared folders, hosted meeting search, or its integrations. Those collaboration features may matter more to your workflow than where transcription runs.'],
        sources: ['granolaPlans'],
      },
      {
        id: 'try-it', title: 'Try muesli on your next meeting',
        steps: [
          ['Install the app', `Download muesli, move it to Applications, and complete onboarding. ${requirements}`],
          ['Download a speech model', 'Choose Parakeet v3 during setup or from Models. Finish the download before going offline.'],
          ['Check both sides of the call', 'Allow microphone and system-audio access. Start Meeting Recording from the menu bar and make a short test with another participant. Confirm that both voices appear in the transcript.'],
          ['Review and export', 'Stop the recording and open the meeting. Review the Transcript tab, then choose Export Transcript or Export Full Meeting. Select Markdown or PDF in the save dialog.'],
        ],
      },
      {
        id: 'summaries', title: 'Can I keep the summary local too?',
        paragraphs: ['Yes, if you configure Ollama with a model running on your Mac. You can also keep the transcript without generating a summary. OpenAI, OpenRouter, and ChatGPT summaries send transcript text to the selected service and require a connection.', 'Local transcription and bot-free capture are separate properties. Granola also captures without a bot. Tell the people in the meeting that you are recording or transcribing.'],
        sources: ['granolaCapture'],
      },
    ],
    faqs: [
      ['Is muesli a free Granola alternative?', 'Yes. The Mac app is free and open source under the MIT license. Local transcription has no muesli subscription fee. Optional external AI services have their own pricing.'],
      ['Does Granola let me access the raw transcript?', 'Yes. Granola documents a transcript panel with a copy-all option. muesli also exposes the transcript and offers Markdown and PDF file exports.'],
      ['Can I import my Granola history?', 'Yes. muesli 0.8.6 and later can import Granola’s official ZIP or CSV exports, including the notes, summaries and transcripts they contain. Review your imported meetings and keep the original export as a backup.'],
      ['Does muesli work on an Intel Mac?', 'The Mac app requires Apple Silicon and macOS 14.2 or later. Check the selected model for any additional requirements.'],
    ],
    related: [['Local meeting setup and troubleshooting', '/local-meeting-transcription-mac'], ['Detailed Granola vs muesli comparison', '/granola-vs-muesli'], ['Meeting notes in muesli', '/meeting-notes']],
    cta: 'Try local meeting transcription.',
    ctaBody: 'Download muesli, choose a model, and check the transcript from a short call.',
  },
  '/local-meeting-transcription-mac': {
    title: 'Local Meeting Transcription for Mac: Setup and Export | muesli',
    description: 'Set up local meeting transcription on Mac with muesli. Capture mic and system audio, check permissions, review speaker labels, and export PDF or Markdown.',
    headline: 'Transcribe meetings locally on your Mac.',
    label: 'Local meeting transcription', image: 'meeting',
    imageAlt: 'Painting of a quiet workspace for recording and reviewing a conversation',
    reviewed,
    intro: 'muesli captures your microphone and the audio playing through your Mac, then runs speech recognition on-device. It works with calls in Zoom, Google Meet, and Teams without adding a meeting bot. You can review the transcript and export it after the call.',
    note: 'The permission names you see depend on your macOS version and how you capture audio.',
    sections: [
      {
        id: 'setup', title: 'How to record and transcribe a meeting',
        steps: [
          ['Install and choose a model', `${requirements} Move muesli to Applications, open it, and complete onboarding. Download the speech model you plan to use.`],
          ['Allow microphone and system audio', 'Follow the permission prompts. Microphone access captures you; system-audio access captures the people you hear through the meeting app. Relaunch muesli if macOS asks you to.'],
          ['Start a short test call', 'Join the call and tell the participants you are transcribing. In the muesli menu bar menu, choose Start Meeting Recording. Speak, then ask the other person to speak.'],
          ['Check the transcript', 'Choose Stop Meeting Recording and open the saved meeting. Check that your speech and the remote voice were captured before relying on the setup for a longer call.'],
          ['Review, summarize, or export', 'Review names, numbers, and speaker labels. Generate notes with your configured provider if needed, then export the transcript or notes.'],
        ],
      },
      {
        id: 'permissions', title: 'Which macOS permissions do I need?',
        table: {
          columns: ['Permission', 'Purpose', 'If something is missing'],
          rows: [
            ['Microphone', 'Captures your side of the conversation.', 'Check the selected input and Microphone access in System Settings > Privacy & Security.'],
            ['System audio', 'Captures the other people on the call.', 'In System Settings > Privacy & Security, check the recording permission macOS requested. Look for Screen & System Audio Recording or Screen Recording.'],
            ['Accessibility and Input Monitoring', 'Used for dictation paste and global hotkeys.', 'If dictation fails after setup, check both permissions and quit and reopen muesli from Applications.'],
            ['Calendar, optional', 'Shows upcoming events and meeting links.', 'You can start a recording manually without connecting a calendar.'],
          ],
        },
      },
      {
        id: 'troubleshooting', title: 'What should I check when a voice is missing?',
        paragraphs: ['If only your voice appears, check that the call audio is playing on this Mac and that muesli has system-audio access. If only the other people appear, check Microphone permission and the input device. After changing headphones or microphones, run another short capture test.', 'If speech appears twice, check whether your microphone is picking up the speakers and try headphones. Overlapping voices and noisy audio can still cause transcription or speaker-label errors. Review important quotations against the recording.'],
      },
      {
        id: 'export', title: 'Export a transcript as Markdown or PDF',
        paragraphs: ['Open a saved meeting and select the Transcript tab. Choose Export Transcript from the export menu. For notes and transcript together, choose Export Full Meeting. The save dialog lets you choose Markdown or PDF.', 'Markdown exports include a title, date, duration, word count, and the selected content. The example below uses fictional dialogue to show the file structure. It is not a recording or an accuracy test.'],
        example: {label: 'Illustrative Markdown transcript', text: transcriptExample, href: '/examples/meeting-transcript.md'},
      },
      {
        id: 'offline', title: 'What works offline?',
        paragraphs: ['With the required models downloaded, local capture, transcription, transcript review, and file export can run without a transcription service. An online call still needs its own connection.', 'For local summaries, configure Ollama on your Mac and download its model in advance. Optional OpenAI, OpenRouter, and ChatGPT summaries need a connection and receive transcript text. Calendar sync and optional iCloud text sync also use the network.'],
      },
    ],
    faqs: [
      ['What does local meeting transcription mean?', 'The speech-recognition model runs on your computer. Recording audio on a Mac alone does not establish where transcription happens. muesli uses on-device speech models for its local meeting workflow.'],
      ['Can it transcribe a call playing on my phone?', 'System-audio capture records audio playing on the Mac. For this workflow, join the call on the Mac so muesli can capture the remote participants.'],
      ['Does muesli identify every speaker correctly?', 'Speaker diarization separates voices, but labels can be wrong when people overlap, change microphones, or sound similar. Review speaker assignments before quoting or sharing the transcript.'],
      ['Do I need a calendar integration?', 'No. Start and stop a meeting recording from the muesli menu bar menu. Calendar access is optional.'],
    ],
    related: [['Compare muesli with Granola', '/granola-alternative'], ['Bot-free meeting notes', '/bot-free-meeting-notes'], ['Permission troubleshooting', '/help']],
    cta: 'Record a short test meeting.',
    ctaBody: 'Check both voices, review the transcript, and export a file you can use.',
  },
  '/wispr-flow-alternative': {
    title: 'Wispr Flow Alternatives for Mac: Free and Offline Options | muesli',
    description: 'Compare Wispr Flow alternatives for Mac by offline transcription, price, model choice, and setup. Includes muesli, Superwhisper, VoiceInk, and Apple Dictation.',
    headline: 'Wispr Flow alternatives for Mac, compared.',
    label: 'Wispr Flow alternatives', image: 'wispr',
    imageAlt: 'Painting of a quiet desk and conversation, illustrating dictation on a Mac',
    reviewed,
    intro: 'muesli is a free, open-source option if you want dictation and meeting transcription on an Apple Silicon Mac. Speech recognition runs locally after model setup. Superwhisper, VoiceInk, and Apple Dictation offer other ways to dictate on a Mac, with different controls and costs.',
    note: 'Written by the muesli team. Prices below are published USD prices checked September 9, 2026. This is a feature comparison, not a head-to-head accuracy benchmark.',
    sections: [
      {
        id: 'comparison', title: 'Which Mac dictation app fits your needs?',
        table: {
          columns: ['App', 'Transcription and workflow', 'Published price'],
          rows: [
            ['muesli', 'Local Parakeet and Whisper models, configurable hotkey, paste at the cursor, and meeting capture. Requires Apple Silicon.', 'Free, MIT-licensed app. Optional external AI providers have separate costs.'],
            ['Wispr Flow', 'Requires internet for voice transcription. Useful if you already depend on its writing features across devices.', 'Free tier. Pro: $15/user/month, or $12/user/month billed annually.'],
            ['Superwhisper', 'Local and cloud model choices, with configurable modes. Check the selected model and language-processing settings for offline use.', 'Pro documentation lists $8.49/month, $84.99/year, or $249.99 lifetime.'],
            ['VoiceInk', 'Local models and optional hosted providers. Mac license requires Apple Silicon and macOS 14.4 or later.', 'Solo license shown at $25 for one Mac; a one-time purchase.'],
            ['Apple Dictation', 'Built into macOS. Keyboard settings show whether your language and setup process general dictation on-device.', 'Included with macOS.'],
          ],
        },
        sources: ['flow', 'flowPlans', 'superwhisper', 'superwhisperPlans', 'voiceink', 'voiceinkPlans', 'apple'],
      },
      {
        id: 'switch', title: 'How to try muesli alongside Wispr Flow',
        steps: [
          ['Install and finish model setup', `${requirements} Choose Parakeet v3 in onboarding and wait for it to finish preparing.`],
          ['Choose a different hotkey', 'Assign a modifier key that does not overlap with your other dictation app. Allow Microphone, Input Monitoring, and Accessibility access during setup.'],
          ['Try the apps you write in', 'Place the cursor in Notes, your mail app, or a browser text field. Hold the muesli hotkey, speak a short message, and release it. Check the pasted text.'],
          ['Compare your own vocabulary', 'Try names, technical terms, punctuation, and a longer paragraph. Add recurring terms to the personal dictionary. Check whether you need an optional cleanup model for the formatting you want.'],
        ],
      },
      {
        id: 'offline', title: 'Is there an offline Wispr Flow alternative?',
        paragraphs: ['Yes. muesli can use downloaded local speech models; Superwhisper and VoiceInk also offer local models. Wispr states that Flow needs an internet connection for transcription.', 'Check the whole workflow before going offline. A local speech model can produce text while a cloud cleanup feature still waits for a network. In muesli, use local cleanup or disable it, then test dictation with Wi-Fi and any wired connection disconnected.'],
        sources: ['flow', 'superwhisper', 'voiceink'],
      },
      {
        id: 'fit', title: 'When should you stay with Wispr Flow?',
        paragraphs: ['Keep Flow if its formatting, vocabulary handling, and device coverage already meet your needs and an internet connection is acceptable. A switch is useful when it solves a specific problem, such as offline work, subscription cost, or a need for local meeting transcription.', 'Try both apps with the same types of messages before committing. Compare correction effort and time until usable text appears. Model names and advertised latency alone do not tell you how an app handles your voice.'],
      },
    ],
    faqs: [
      ['Is muesli a free Wispr Flow alternative?', 'Yes. muesli is free and MIT-licensed. You can use installed local speech models without a muesli subscription. Optional external AI services are priced separately.'],
      ['Can I use Wispr Flow offline?', 'Wispr’s documentation says Flow requires an internet connection for voice transcription. muesli, Superwhisper, and VoiceInk offer local transcription options.'],
      ['Will the formatting be identical?', 'No. Speech models, dictionaries, and cleanup settings differ. Test the names, punctuation, and paragraph styles you use regularly.'],
      ['Does this Mac guide cover Windows or Android?', 'No. These setup instructions are for muesli on an Apple Silicon Mac. Check each vendor’s current platform support if you need other devices.'],
    ],
    related: [['Recover a lost dictation on Mac', '/blog/recover-lost-dictation-mac/'], ['Compare offline Mac dictation', '/best-offline-dictation-apps-mac'], ['muesli dictation features', '/on-device-dictation'], ['Parakeet setup and model choices', '/nvidia-parakeet-speech-to-text']],
    cta: 'Try your next draft with muesli.',
    ctaBody: 'Install a local model and dictate into the apps you already use.',
  },
  '/best-offline-dictation-apps-mac': {
    title: 'Best Offline Dictation Apps for Mac: What Works Offline | muesli',
    description: 'Compare offline Mac dictation with muesli, Superwhisper, VoiceInk, and Apple Dictation. Check local models, cleanup, pricing, and your setup without internet.',
    headline: 'Offline dictation apps for Mac: what works without internet.',
    label: 'Offline dictation apps', image: 'offline',
    imageAlt: 'Painting of a laptop in a quiet outdoor workspace',
    reviewed,
    intro: 'muesli, Superwhisper, and VoiceInk offer local speech models for Mac dictation. Apple Dictation can also process general dictation on-device in supported configurations. Check transcription and text cleanup separately when choosing an offline setup.',
    note: 'Written by the muesli team from product documentation checked September 9, 2026. The test below is a procedure you can run; no comparative speed or accuracy results are claimed.',
    sections: [
      {
        id: 'comparison', title: 'Which parts of each app work offline?',
        table: {
          columns: ['App', 'Offline transcription', 'Setup and cost to check'],
          rows: [
            ['muesli', 'Yes, using a downloaded local model. Local cleanup is optional.', 'Free Mac app. Download models first; hosted summaries and sync need a network.'],
            ['Superwhisper', 'Yes, with a local voice model. Configure language processing separately.', 'Check current model access in the app. Published Pro options: $8.49/month, $84.99/year, $249.99 lifetime.'],
            ['VoiceInk', 'Yes, with local models. Hosted transcription and enhancement are optional.', 'One-Mac Solo license shown at $25. Requires Apple Silicon and macOS 14.4+.'],
            ['Apple Dictation', 'Depends on language and setup. Check the notice in System Settings > Keyboard > Dictation.', 'Included with macOS. Follow Apple’s instructions for your language and Mac.'],
            ['Wispr Flow', 'No. Its documentation requires internet for voice transcription.', 'Included here to distinguish it from apps offering offline recognition.'],
          ],
        },
        sources: ['superwhisper', 'superwhisperPlans', 'voiceink', 'voiceinkPlans', 'apple', 'flow'],
      },
      {
        id: 'choose', title: 'How to choose an offline setup',
        paragraphs: ['Start with Apple Dictation if you want to try the built-in option. Choose muesli if you want a free app with model selection, a personal dictionary, and local meeting transcription. Compare Superwhisper’s modes or VoiceInk’s local and hosted provider controls if those fit your writing workflow.', 'Keep language support in view. muesli’s Parakeet v3 supports 25 languages; Parakeet v2 is English-only. Whisper offers other language and model-size choices. Check the specific model card before downloading.'],
        sources: ['apple', 'superwhisperPlans', 'voiceink', 'parakeet'],
      },
      {
        id: 'test', title: 'Run a five-minute offline check',
        steps: [
          ['Prepare while connected', 'Install the app, download its speech model, and run one dictation. Download any local cleanup model you intend to use.'],
          ['Choose local processing', 'Select a local speech model. Disable hosted cleanup or choose a local cleanup model. Note your app version, macOS version, Mac chip, and model name.'],
          ['Disconnect the network', 'Turn off Wi-Fi and disconnect any wired connection. Open Notes or another local text editor.'],
          ['Dictate three samples', 'Try a short message, a paragraph, and names or technical terms you use at work. Check that text appears without a connection.'],
          ['Check the result and repeat', 'Count corrections and note time until usable text appears. Quit and reopen the app while offline, then repeat. This also checks whether the model remains available after a restart.'],
        ],
      },
      {
        id: 'sample', title: 'Use a sample with details you can check',
        paragraphs: ['Read the sentence below and compare the names, time, and number in the output. Replace the names with vocabulary from your work. This is a test prompt, not a sample generated by a speech model.'],
        example: {label: 'Suggested dictation prompt', text: 'Please ask Priya to review the CoreML notes by 10:30 tomorrow. We need three examples before the meeting.'},
      },
      {
        id: 'network', title: 'What still needs a connection?',
        paragraphs: ['Model downloads and app updates need internet. In muesli, cloud summaries, calendar sync, and optional iCloud text sync use the network too. You can keep these separate from local dictation.', 'A successful offline test checks whether your chosen workflow works without a connection. It does not establish what the app sends when you reconnect. Read the provider and sync settings for the features you enable.'],
      },
    ],
    faqs: [
      ['What is the best offline dictation app for Mac?', 'Choose based on language support, correction effort, price, and workflow. muesli offers free local dictation and meeting capture. Superwhisper and VoiceInk provide other local model workflows. Apple Dictation is included with macOS.'],
      ['Does offline dictation work before I download a model?', 'Apps with downloadable local speech models need those files installed first. Complete setup and a successful test while connected before relying on offline use.'],
      ['Why does an offline model still wait for internet?', 'A separate cleanup or formatting feature may use a cloud provider. Check both recognition and post-processing settings, then repeat the test in a local text editor.'],
      ['Can I use muesli on a flight?', 'Local dictation can work after model setup. Prepare the app and models before traveling, and test the exact settings you plan to use with the network disconnected.'],
    ],
    related: [['Set up offline dictation in muesli', '/offline-dictation-mac'], ['Compare Wispr Flow alternatives', '/wispr-flow-alternative'], ['Choose a Parakeet model', '/nvidia-parakeet-speech-to-text']],
    cta: 'Set up dictation before you go offline.',
    ctaBody: 'Download muesli and a local model, then try it in your text editor.',
  },
  '/nvidia-parakeet-speech-to-text': {
    title: 'NVIDIA Parakeet on Mac: Local Dictation Setup | muesli',
    description: 'Use NVIDIA Parakeet for local Mac dictation with muesli. Compare v3 and v2 language support, install a model, and check recognition and latency on your Mac.',
    headline: 'Use NVIDIA Parakeet for dictation on your Mac.',
    label: 'NVIDIA Parakeet speech-to-text', image: 'parakeet',
    imageAlt: 'Green and charcoal illustration of speech flowing through an on-device recognition model',
    reviewed,
    intro: 'Parakeet is NVIDIA’s speech-recognition model family. muesli uses CoreML versions through FluidAudio to run dictation on Apple Silicon. Install the app, download a model, and use a hotkey to paste transcribed speech at the cursor. No terminal setup or NVIDIA GPU is needed for this Mac workflow.',
    note: 'We used NVIDIA’s model card for language support. The timing test below uses your own Mac and microphone.',
    sections: [
      {
        id: 'models', title: 'Should I choose Parakeet v3 or v2?',
        table: {
          columns: ['Model', 'Languages', 'Use in muesli'],
          rows: [
            ['Parakeet TDT v3', '25 languages, including English; automatic language detection.', 'Start here if you dictate in more than one supported language. The download is about 450 MB.'],
            ['Parakeet TDT v2', 'English only.', 'An alternative to compare with v3 on your own English recordings. App download is approximately 450 MB.'],
            ['Whisper', 'Language support depends on the selected variant.', 'Compare when you need another language or get recurring recognition errors with Parakeet.'],
          ],
        },
        paragraphs: ['The v3 model card lists Bulgarian, Croatian, Czech, Danish, Dutch, English, Estonian, Finnish, French, German, Greek, Hungarian, Italian, Latvian, Lithuanian, Maltese, Polish, Portuguese, Romanian, Russian, Slovak, Slovenian, Spanish, Swedish, and Ukrainian.', 'NVIDIA’s model files and the CoreML files distributed for a Mac runtime are different packages. Use muesli’s model manager for this workflow.'],
        sources: ['parakeet'],
      },
      {
        id: 'setup', title: 'Set up Parakeet dictation in muesli',
        steps: [
          ['Install muesli', `${requirements} Download the app and move it to Applications. You can also install the Homebrew cask.`],
          ['Download Parakeet v3', 'Choose it during onboarding or open Models. Wait for downloading and preparation to finish. Select it as your dictation model.'],
          ['Finish permissions and hotkey setup', 'Allow Microphone, Input Monitoring, and Accessibility access. Reopen muesli if prompted, then complete the dictation test.'],
          ['Dictate into a text field', 'Open Notes, place the cursor in a note, hold your configured hotkey, speak, and release. Review the pasted text.'],
          ['Add the vocabulary you use', 'Use the personal dictionary for recurring names and terms. If mistakes persist, try another local model with the same sample.'],
        ],
        example: {label: 'Optional Homebrew installation', text: 'brew install --cask muesli'},
      },
      {
        id: 'architecture', title: 'What does TDT mean?',
        paragraphs: ['TDT stands for Token-and-Duration Transducer. The model predicts text tokens and how far to advance through the audio. NVIDIA’s v3 model pairs this decoder with a FastConformer encoder.', 'That architecture is one part of dictation latency. Audio capture, model loading, recognition, optional text cleanup, and paste behavior all contribute to how quickly a sentence reaches your document.'],
        sources: ['parakeet'],
      },
      {
        id: 'measure', title: 'How fast is Parakeet on my Mac?',
        paragraphs: ['Measure the time from releasing the hotkey until the final text appears. Record the Mac chip, app version, model, recording length, and whether cleanup is enabled. Compare the first run after launch with several subsequent runs.', 'A model benchmark on an NVIDIA GPU does not establish end-to-end latency on a Mac. Longer recordings and text cleanup can also change the result. Use the same phrases and settings when comparing Parakeet with Whisper.'],
      },
      {
        id: 'limits', title: 'What should I check if recognition is wrong?',
        paragraphs: ['Confirm that the model supports the language you are speaking. Check the microphone input and try a clear sample without background speech. For names and abbreviations, add dictionary entries and repeat the sample.', 'Parakeet transcribes speech. Meeting speaker labels, echo handling, and summaries are separate parts of muesli. Choosing Parakeet alone does not guarantee accurate speaker assignments or a particular note format.'],
      },
    ],
    faqs: [
      ['Do I need an NVIDIA GPU to use Parakeet on Mac?', 'No. muesli uses a CoreML runtime on Apple Silicon for its Parakeet models. NVIDIA GPU instructions for other runtimes do not apply to this setup.'],
      ['Is Parakeet English-only?', 'Parakeet TDT v2 is English-only. TDT v3 supports 25 languages. Check the specific checkpoint rather than assuming all Parakeet models have the same language support.'],
      ['Can Parakeet dictation work offline?', 'Yes, with the local model installed. Use local cleanup or disable cleanup if you want the full dictation workflow to work without internet.'],
      ['Is Parakeet always more accurate than Whisper?', 'No single model is best for every voice, language, or recording. Compare recognition errors and correction effort on examples from your own work.'],
    ],
    related: [['Whisper speech-to-text guide', '/whisper-speech-to-text'], ['Offline dictation comparison', '/best-offline-dictation-apps-mac'], ['Speech-to-text architectures', '/asr-architectures']],
    cta: 'Try Parakeet with your own words.',
    ctaBody: 'Download muesli, install Parakeet v3, and dictate into your next document.',
  },
  '/for-journalists': {
    title: 'Offline interview transcription for journalists on Mac | muesli',
    description: 'Transcribe interviews on your Mac for free with muesli. Keep the recording and notes offline, check quotes against the audio and export a transcript.',
    headline: 'Your source trusted you. Who else gets to hear the interview?',
    label: 'muesli for journalists',
    image: 'journalists',
    imageAlt: 'A reporter’s camera, spiral notebook and laptop by a window overlooking a ferry crossing the bay.',
    reviewed: '2026-12-20',
    intro: 'You spent three weeks getting someone to talk to you. Why would you upload the entire conversation just to find one quote? We built muesli so you can transcribe the interview on your Mac, offline, for free.',
    sections: [
      {
        id: 'offline-setup',
        title: 'How do you keep the interview offline?',
        paragraphs: [
          'Before you import anything, check who’s writing the notes. Even if you transcribe the audio locally, a cloud service will get the text of your interview if you’ve picked it to generate the title and summary.',
        ],
        steps: [
          ['Download the models', 'On an Apple Silicon Mac running macOS 15 or later, open Models in muesli. For an English interview, download Parakeet v3 for speech and Gemma 4 for notes.'],
          ['Open Settings → Meetings', 'Check that Final transcript shows your local speech model. Under Meeting Summaries → Summary backend, choose Gemma 4 (on-device). Leave iCloud sync off in muesli.'],
          ['Try it offline', 'Disconnect from the internet. In Meetings, choose Import → Audio files… and open a short test recording. When it’s ready, open Transcript.'],
        ],
      },
      {
        id: 'check-the-quote',
        title: 'So when does the ferry start running?',
        paragraphs: [
          'In this fictional interview, you’ve circled “Monday” in your notebook. Your editor wants to know if commuters can take the ferry that day. You pull up the transcript.',
        ],
        tutorial: {
          src: '/tour/interview-transcription.gif',
          still: '/tour/interview-transcription.png',
          alt: 'In muesli, select on-device summaries, import a fictional ferry interview, open Transcript, replay the answer at 0:03 and export the transcript.',
        },
      },
      {
        id: 'before-you-file',
        title: 'Check the quote before you file',
        paragraphs: [
          'At **00:03**, the ferry operator says, “We’re testing it on Monday. Passengers can board on Friday.”',
          'The word you missed in your notes was **testing**. Put Monday in the headline and you’ve got a queue of commuters on the pier four days early.',
          'Click the waveform just before the timestamp and listen to the question and answer together. Check the voice, too. The [Freedom of the Press Foundation](https://freedom.press/digisec/blog/advice-column-should-i-be-concerned-about-ai-transcription-tools/) recommends checking quotes against the original audio.',
          'From **Transcript**, choose **Export → Export Transcript** and save a Markdown file or PDF. When you’re ready to write, click into your draft, hold your [dictation hotkey](/on-device-dictation) and talk through the opening paragraph.',
        ],
      },
      {
        id: 'transcript-only',
        title: 'Just want the transcript?',
        paragraphs: [
          'This [muesli-cli](/docs/cli/transcribe/) command writes a Markdown file with speaker labels. It skips summaries and leaves the interview out of Meetings. Run it once with a test clip while you’re online to download the models. Then disconnect and run it on your interview.',
        ],
        example: {
          label: 'In Terminal, open the recording’s folder and replace interview.m4a with your filename.',
          text: 'muesli-cli transcribe interview.m4a \\\n  --model nemotron-3.5-transcribe-lite --diarize \\\n  --format markdown --output interview.md',
        },
      },
    ],
    faqs: [
      ['Does muesli keep a copy of my interview?', 'Yes. Importing a file in Meetings saves a local audio copy for playback and a transcript. Your original file stays where it was. Check where you save your exports, too. A synced folder can upload them.'],
      ['Can I transcribe an iPhone voice memo on my Mac?', 'Yes. AirDrop the M4A file to your Mac and import it directly. If you use iCloud for Voice Memos, the recording may already have synced before you open muesli.'],
      ['Can I import several interviews at once?', 'Yes. Select multiple M4A, MP3, WAV or MP4 files in the import window. Each recording gets its own entry in Meetings.'],
      ['Can muesli tell me who said what?', 'When muesli can separate the voices, it labels the turns by speaker. People talking over each other can throw the labels off. Confirm the voice before attributing a quote.'],
    ],
    related: [['Transcribe a voice memo offline', '/blog/transcribe-audio-file-mac/'], ['Transcribe a remote interview without a bot', '/bot-free-meeting-notes'], ['What stays on your Mac', '/privacy']],
    cta: 'Try it with your own voice.',
    ctaBody: 'Record a question and an answer. Go offline and import the file.',
  },
  '/for-therapists': {
    title: 'Dictation for therapists on Mac | muesli',
    description: 'Dictate progress notes on your Mac after the client leaves. See how to use muesli offline, keep drafts out of dictation history and reuse SOAP or DAP headings.',
    headline: 'Dictate your progress notes without recording the session.',
    label: 'muesli for therapists',
    image: 'therapists',
    imageAlt: 'A therapist dictating a note at her Mac after a session, with an empty armchair by the window.',
    reviewed: '2026-12-18',
    intro: 'It’s 3:55. You’ve got five minutes before your next appointment. You know exactly what you want to write. Open your progress note, hold your muesli hotkey and say it. Release the key and your words land right where you left the cursor.',
    sections: [
      {
        id: 'after-the-session',
        title: 'What does that sound like?',
        paragraphs: [
          'Say you’re filling in the Plan field of a SOAP note. You might dictate, “Client will try a shorter walk before work. We’ll check in next Tuesday.”',
          'That’s the entire recording. You start dictating after the client leaves. We don’t need an hour of your client’s audio to type two sentences.',
        ],
        tutorial: {
          src: '/tour/therapy-dictation.gif',
          still: '/tour/therapy-dictation.png',
          alt: 'Fictional example. Turn on Privacy in Timeline, click in the Plan field, hold your hotkey to dictate, then release and review the text.',
        },
      },
      {
        id: 'setup',
        title: 'Set up offline dictation on your Mac',
        steps: [
          ['Download a speech model', 'Install muesli on an Apple Silicon Mac with macOS 14.2 or later. Open Models → Dictation and download a local model such as Parakeet v3.'],
          ['Choose what stays on your Mac', 'For offline use, turn off AI transcript cleanup or select a local cleanup model. Leave iCloud sync off. In Timeline, turn on Privacy to keep new dictations out of history.'],
          ['Try a fictional note', 'Turn off Wi-Fi and open a blank local document. Hold your dictation hotkey, speak the two sentences above and release. Check the text, especially the day of the week.'],
        ],
      },
      {
        id: 'shortcuts',
        title: 'How often do you type the same four headings?',
        paragraphs: [
          'If you start each note from a blank page, open **Vocabulary → Shortcuts** in muesli. Set “soap headings” as the spoken phrase and enter Subjective, Objective, Assessment and Plan on separate lines. Save it. Now say “soap headings” to insert all four.',
          'Prefer DAP notes? Make a second shortcut for Data, Assessment and Plan. If your chart already has those fields, skip the shortcut and dictate into each one.',
          'For terms you keep correcting, add the spelling you want under **Vocabulary → Words**. Try it with “psychoeducation” or “EMDR”.',
        ],
      },
      {
        id: 'privacy',
        title: 'Where does the note go?',
        paragraphs: [
          'With a local speech model, muesli turns your voice into text on your Mac. The app you dictate into decides where the finished note is stored and synced.',
          'The **Privacy** switch in Timeline controls history. It leaves existing entries alone. It also leaves any cloud providers you’ve selected in place. Check your [privacy settings](/privacy) and your practice’s requirements before using client information.',
        ],
      },
    ],
    faqs: [
      ['Does muesli need to join a telehealth call?', 'No. End the call first, then dictate your own recap. Leave meeting recording off.'],
      ['Can I dictate into my electronic health record?', 'Try a fictional entry in a test chart. Click in an editable field and dictate a sentence. Some systems restrict pasting, so check that the text lands in the right field before you use it for a real note.'],
      ['Can I dictate without an internet connection?', 'Yes. Download a local speech model first and use local cleanup or switch cleanup off. Your charting system may still need a connection.'],
      ['Can I recover a draft with Privacy on?', 'Once you finish a private dictation, you can’t retrieve it from muesli history. Review and save the draft in your notes app before closing it.'],
      ['How much does dictation cost?', 'Local dictation in muesli is free and open source. You can use it without a subscription.'],
    ],
    related: [['Offline dictation on Mac', '/offline-dictation-mac'], ['Medical dictation with MedASR', '/medical-dictation-mac'], ['Dictation setup and permissions', '/help']],
    cta: 'Try it with a two-sentence note.',
    ctaBody: 'Open a blank document and give the example above a shot.',
  },
  '/for-lawyers': {
    title: 'Legal Dictation Software for Mac: Private and Offline | muesli',
    description: 'muesli is free open-source legal dictation software for Apple Silicon Macs. Dictate file notes, letters and client calls locally, with no meeting bot and no cloud speech-to-text by default.',
    headline: 'Legal dictation for Mac, without sending privileged words to the cloud.',
    label: 'muesli for lawyers', image: 'lawyers',
    imageAlt: 'A desk microphone and laptop beside brass scales on law books, overlooking a riverside courthouse.',
    reviewed: '2026-12-18',
    intro: 'muesli is free, open-source legal dictation software for Apple Silicon Macs. Hold a hotkey and dictate file notes, letters, attendance notes and drafts into Word, email or your practice system, with speech recognition on your Mac by default and no bot joining client calls.',
    note: 'Written by the muesli team. Local processing does not make a firm compliant by itself. Firms should review device security, backups, retention and optional cloud settings under their own confidentiality policies.',
    sections: [
      { id:'workflows', title:'What can lawyers dictate with muesli?', paragraphs:['Dictate the file note while the call is fresh, draft long correspondence at speaking speed, and capture client meetings from microphone and system audio with speaker labels. The text pastes into the app you are already using.'] },
      { id:'privacy', title:'Why does local dictation matter for legal work?', table:{columns:['Question','Cloud dictation','muesli local mode'],rows:[['Where does audio go?','Vendor servers','Your Mac'],['Who joins the call?','Often a bot or vendor service','No bot'],['Can IT inspect it?','Vendor trust centre','Open-source code'],['Works on a flight?','Usually no','Yes, after model download']]}, paragraphs:['In local mode, audio is not sent to a hosted speech-to-text service. Optional hosted dictation, cleanup and summaries are separate settings and should stay off for privileged work unless your firm approves that provider.'] },
      { id:'vocabulary', title:'How does muesli handle names, citations and boilerplate?', paragraphs:['Add client names, matter codes, Latin phrases and citation terms to your personal dictionary. Use spoken shortcuts for standard clauses, addresses, disclaimers and signature blocks. Test the exact names and citations you use every week before relying on any dictation tool.'] },
      {
        id: 'dragon-migration',
        title: 'Moving off Dragon Legal Anywhere?',
        paragraphs: [
          'You just got off a client call. Word is already open on your Mac. Why on earth would you fire up Windows just to dictate what you discussed?',
          'If you’re switching from Dragon Legal Anywhere to [Dragon Legal 16](https://dragon.nuance.com/en-us/dragon-legal), you’ll still need Windows.',
          'We built muesli so you can stay in Word on your Mac. Hold your hotkey, dictate the note and release. Your words appear right where you left the cursor.',
          'And that one surname you’ve had to correct six times in the same document? Add it to your dictionary in muesli.',
          '[Dragon reseller VoiceX](https://voicex.com.au/solutions/speech-recognition-solutions/legal-speech-recognition/dragon-legal-anywhere.html) says sales and renewals for Dragon Legal Anywhere end in December 2026, with support running through December 2027.',
        ],
      },
      { id:'try-it', title:'Try the offline legal dictation test', steps:[['Install muesli',`${requirements} Download the app and a local speech model.`],['Turn Wi-Fi off','Disconnect Wi-Fi and any wired connection after setup.'],['Dictate a fictional file note','Open a draft, hold your hotkey, dictate a short attendance note, then review names, dates and numbers.'],['Check your settings','Confirm hosted dictation, cleanup, summaries and sync match your firm policy before using real client material.']] },
    ],
    faqs:[
      ['Is there a Dragon Legal alternative that runs directly on macOS?', 'Yes. Install muesli on your Apple Silicon Mac, download a local speech model and you can dictate with Wi-Fi off.'],
      ['What replaces Dragon Legal Anywhere?', 'If you’re on an Apple Silicon Mac, try muesli. You can dictate straight into Word or Outlook, add names to your dictionary and transcribe client calls on your Mac.'],
      ['Does muesli send privileged audio to the cloud?','Local dictation processes audio on your Mac. Hosted dictation, cleanup and summaries are optional and should stay off for privileged work unless your firm approves that provider.'],
      ['Does muesli work in Word and Outlook?','Yes. muesli pastes dictated text into the active Mac text field, including documents, email, browsers and practice-management systems that accept keyboard input.'],
      ['Is muesli free for lawyers?','Yes. muesli is free and open source under the MIT license. Optional external AI providers may charge separately if you choose them.'],
    ],
    related:[['On-device dictation for Mac','/on-device-dictation'],['Offline dictation apps for Mac','/best-offline-dictation-apps-mac'],['Local meeting transcription setup','/local-meeting-transcription-mac']],
    cta:'Dictate the next file note locally.', ctaBody:'Download muesli, install a local model, and run the offline file-note test.',
  },

};

export { sources as searchGuideSources };
