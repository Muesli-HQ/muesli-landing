// Storage, defaults and provider behavior checked against the Windows v0.2.2 release
// and docs/WINDOWS_PRIVACY.md. Review these together when shipping app changes.
export const windowsLegalPages = {
  '/windows/privacy': {
    title: 'Windows Privacy Policy',
    updated: 'December 30, 2026',
    intro: 'muesli for Windows transcribes speech on your PC. Your library stays on disk after you uninstall the app. Usage analytics are on by default. You choose which providers can process meeting notes and Chat.',
    sections: [
      {
        title: 'What you record',
        body: [
          'muesli uses your microphone for dictation. When you paste a dictation, its history entry includes the receiving app’s name and executable. muesli also caches its icon. Private mode skips the history entry. The receiving app handles pasted text under its own policies.',
          'Meetings can capture your microphone and computer audio. Recording an output device can pick up other sounds playing on your PC. If you enable meeting detection, muesli checks app names, window information and available meeting URLs locally.',
          'Tell participants before you record and get the permissions you need. Only record or import sensitive information if you have authority to process it.',
        ],
      },
      {
        title: 'Where your library lives',
        body: [
          'Open Settings → General → Data and storage to see your library and open its folder. The default is %USERPROFILE%\\Muesli. If that name is taken, the app may use %USERPROFILE%\\Muesli Library.',
          'The library holds dictations, meeting transcripts, notes, chats, folders, templates, dictionary entries and corrections. Windows account and file permissions help control access. Protect your account and backups, especially on a shared PC.',
        ],
        bullets: [
          'Dictation uses temporary audio files. muesli removes them after processing and cleans up interrupted files on restart. The local benchmark tool can keep the latest clip for up to 10 minutes, limited to 96 MiB.',
          'Save meeting recording keeps audio with the meeting. With this setting off, muesli removes temporary audio after saving the meeting. Interrupted sessions can leave audio in the library for recovery.',
          'Downloaded models stay in %USERPROFILE%\\.cache\\muesli. The app checks speech model downloads before use. Download hosts receive normal connection information, including your IP address.',
          'Keys entered in the app and connection secrets are stored in Windows Credential Manager. You can also supply API keys through environment variables.',
        ],
      },
      {
        title: 'Meeting notes and Chat',
        body: [
          'The built-in local notes option summarizes on your PC and does not support Chat. Choosing a different provider in Chat also changes the provider for meeting notes.',
          'For cloud summaries, OpenAI or OpenRouter receives the full transcript and your instructions. Ollama, LM Studio and custom servers receive content at the address you set. A remote address sends it off your PC.',
          'When you send a message, your provider receives your question, the conversation so far, relevant attachment content and a list of available tools. Chat can reopen files from earlier messages. muesli stores attachment paths, sizes and hashes locally.',
          'In Saved history, Chat can search dictations, meetings and other chats. Search results go to the provider. Attach specific meetings, a folder or a date range to limit the search to those meetings. Named meetings include their titles, dates and relevant passages.',
          'Check the provider before sending confidential information. Its own retention and deletion rules apply to the material it receives.',
        ],
      },
      {
        title: 'Optional tools and exports',
        body: [
          'These connections are off until you configure them. Enable only tools and programs you trust.',
        ],
        bullets: [
          'If you select an MCP connection for a message, allowed tools may receive details from your question and history. Tool replies go to your AI provider. Local servers run with your Windows account’s permissions.',
          'Automatic exports write notes to the folder you choose. A post-meeting program can receive metadata and notes, and optionally the transcript or an exported file path.',
          'If you set up Computer Use and start a voice session, OpenAI receives the command and a limited description of the approved foreground window.',
        ],
      },
      {
        title: 'Usage analytics and logs',
        body: [
          'To stop new analytics events, turn off Settings → General → Share usage analytics. This takes effect immediately.',
          'In release builds, TelemetryDeck receives launch and setup events and the status of dictations, meeting recordings and imports. We use these to understand feature use and failures. Events include Windows, app version, release channel, a session ID and a hash of a random installation ID. The service sees your IP address when it receives the request.',
          'Events exclude audio, transcripts, notes, titles, file paths, credentials and account details. Local diagnostic logs record timings, process names, provider information and redacted errors. They rotate after 14 days or sooner if they reach the size limit.',
        ],
      },
      {
        title: 'How to remove your data',
        body: [
          'Back up anything you need first. muesli keeps no backup of your library for you. Deletion removes items from the app, but traces can remain in unused database space until it is overwritten.',
        ],
        bullets: [
          'Delete an individual dictation, chat or meeting in the app. Deleting a meeting also removes its saved recording. Clearing all meeting history leaves saved recordings in place.',
          'For a fresh start, choose Settings → General → Data and storage → Delete library. Confirming permanently removes the library content muesli created, including recordings and recoverable sessions.',
          'Uninstalling leaves the library, downloaded models and saved credentials. To remove them, check the library and model folders above and remove the app’s entries beginning with Muesli.Windows/ under Control Panel → Credential Manager → Windows Credentials.',
          'Windows usually removes packaged app files on uninstall. Check %APPDATA%\\muesli and %LOCALAPPDATA%\\muesli for remaining settings, cache files, logs or diagnostics. Check the contents before deleting any files.',
          'Manage original media, attachments, exports, backups and copies held by other services separately.',
        ],
      },
      {
        title: 'Questions and requests',
        body: [
          'Contact Muesli HQ to ask about access, correction, deletion or objections to processing. If you email us, we use your address and message to handle your request. Leave out recordings, transcripts and API keys. We cannot retrieve a library stored only on your PC.',
        ],
        link: { href: 'mailto:pranav@muesli.works', label: 'pranav@muesli.works' },
      },
    ],
  },
  '/windows/terms': {
    title: 'Windows Terms of Service',
    updated: 'December 30, 2026',
    intro: 'These terms cover muesli for Windows, published by Muesli HQ. Keep a separate copy of important work and check transcripts, notes and answers before you rely on them.',
    sections: [
      {
        title: 'Using muesli',
        body: [
          'Review these terms before installing or using the app. If you do not agree, do not install or use it. If you accept for an organization, you must have authority to do so.',
          'For Microsoft Store copies, the license supplied with the app and applicable Store terms govern your installation and use. These terms supplement that license where permitted. The applicable license controls in case of conflict. Separate licenses for open-source code, models and third-party components continue to apply.',
        ],
      },
      {
        title: 'Recording and permissions',
        body: [
          'You retain your rights in your content. You are responsible for permission to record, transcribe, store and share it. Give required notices and obtain consent before recording. Follow applicable law, workplace rules and confidentiality obligations.',
          'Computer audio may include unrelated conversations and notifications. Check your microphone, output device and recording status before and during a session.',
        ],
      },
      {
        title: 'Backups and lost work',
        body: [
          'You are responsible for maintaining separate, tested backups. Export important notes and verify that files open before clearing history, changing devices, updating or uninstalling the app.',
          'A recording may fail to start, stop early or be incomplete. Storage limits, interruptions, software errors and device changes may cause permanent loss. We do not guarantee capture, retention, recovery or restoration. Keep an independent record whenever missing information would cause harm.',
        ],
      },
      {
        title: 'Check the output',
        body: [
          'Speech recognition and AI can omit words, change numbers, confuse speakers or invent answers. Review pasted text, meeting notes, decisions and action items against the original before sharing them or acting on them.',
          'You are responsible for decisions based on the output. Do not use it as the sole basis for medical, legal, financial, safety or employment decisions, or as your only required record.',
        ],
      },
      {
        title: 'Providers, tools and updates',
        body: [
          'You choose which providers, servers and programs to connect. Review their access, prices and policies before sending content or allowing actions. You are responsible for charges you authorize, credentials you supply and permissions you grant. Tools may share information or change files and settings.',
          'We cannot guarantee third-party availability, performance or continued compatibility. Features and models may change or be discontinued, subject to applicable law and any commitments we have made to you.',
        ],
        link: { href: '/windows/privacy', label: 'How muesli for Windows handles your data' },
      },
      {
        title: 'Warranty disclaimer',
        body: [
          'To the fullest extent permitted by law, Muesli HQ, its developers and contributors provide the app and its output “as is” and “as available.” We disclaim express and implied warranties, including merchantability, fitness for a particular purpose and non-infringement. We do not promise uninterrupted, error-free or accurate operation.',
        ],
      },
      {
        title: 'Limits on liability',
        body: [
          'To the fullest extent permitted by law, Muesli HQ, its developers, contributors and copyright holders exclude liability for lost, corrupted or unrecoverable data, missed recordings, recovery costs, lost work or productivity, lost profits, revenue or business opportunities, business interruption, and indirect, incidental, special or consequential damages.',
          'Where liability can legally be limited, the total liability of all these parties combined for all claims arising from the app or its output is limited to direct damages up to the greater of US$1 or the amount you paid for the app. This limit applies across contract, negligence and other legal claims, even if the loss was foreseeable or we were warned it might occur.',
        ],
      },
      {
        title: 'Rights you keep',
        body: [
          'Nothing here limits mandatory consumer rights, statutory remedies or any liability that applicable law does not allow us to exclude or limit. This includes liability for fraud, gross negligence, intentional misconduct, death or personal injury wherever the law protects those claims. Any unenforceable limit applies only to the extent the law permits.',
        ],
      },
      {
        title: 'Changes and contact',
        body: [
          'We will post revisions here with an updated date and provide notice or seek consent where required. Questions about these terms can be sent to Muesli HQ.',
        ],
        link: { href: 'mailto:pranav@muesli.works', label: 'pranav@muesli.works' },
      },
    ],
  },
};
