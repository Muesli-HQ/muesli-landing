export const microsoftStoreId = '9nl9x2427h2f';

export const windowsProduct = {
  name: 'muesli for Windows',
  url: 'https://muesli.works/windows',
  operatingSystem: 'Windows',
  softwareRequirements: 'Windows on an x64 PC',
  downloadUrl: 'https://apps.microsoft.com/detail/' + microsoftStoreId,
  repositoryUrl: 'https://github.com/Muesli-HQ/muesli-windows',
  keyFacts: [
    'Hold F8 to dictate into the active Windows app.',
    'Record microphone and computer audio for meeting notes without a bot.',
    'Ask questions about saved meetings and dictations in Chat.',
    'Speech recognition runs on your PC after you download a local model.',
  ],
};

export const windowsFaq = [
  { question: 'How do I install muesli on Windows?', answer: 'Open the Microsoft Store on an x64 Windows PC and install muesli. Allow microphone access, then download a speech model in Models.' },
  { question: 'How do I dictate in another app?', answer: 'Click where you want to type, hold F8 and speak. Release F8 to paste the text. You can change the key in Shortcuts.' },
  { question: 'How do I take notes on a call?', answer: 'With everyone’s permission, start a recording in muesli. It captures your microphone and computer audio. Stop the recording to review the transcript and notes in Meetings. For keyboard control, enable the Ctrl+Shift+R meeting shortcut in Shortcuts.' },
  { question: 'What works offline?', answer: 'With a local speech model installed, you can dictate and transcribe meetings offline. Chat and summaries depend on the provider you choose. Cloud providers receive the content you send them.' },
];
