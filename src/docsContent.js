// Command names and options follow the macOS v0.8.7 release tag.
export const cliSetup = 'brew install --cask muesli\nmuesli-cli spec';
const homebrewCliNote = 'Homebrew puts muesli-cli on your PATH when it installs the muesli cask.';
export const docsPages = {
  '/docs': {
    title: 'muesli CLI quickstart',
    description: 'Install muesli on your Mac and use muesli-cli to read a meeting, ask a follow-up and transcribe audio.',
    intro: "Read meetings, find screen history, inspect Vidshots, and transcribe audio from your terminal.",
    sections: [
      { id: 'install', title: 'Install with Homebrew', code: cliSetup, text: [homebrewCliNote, 'Open muesli once to complete setup.'], link: ['/download/', 'Download the app directly'] },
      { id: 'connect', title: 'Install from a DMG', code: 'export PATH="/Applications/Muesli.app/Contents/MacOS:$PATH"\nmuesli-cli spec', text: ['If you installed muesli from a DMG, add the app’s executable directory to your PATH. Adjust the path if you installed the app outside /Applications. Save the export line in your shell configuration to keep it across sessions.'] },
      {"id":"read","title":"Read a meeting","text":["Replace 42 with an ID from list."],"code":"muesli-cli meetings list --limit 10\nmuesli-cli meetings get 42","after":"Read data.rawTranscript and data.formattedNotes. If notes are missing, use the transcript."},
      {
        id: 'chat', title: 'Ask about a meeting',
        text: ['Open the matching muesli app with your Chat provider configured. Replace 42 with your meeting ID.'],
        code: 'muesli-cli chat ask "What did we decide?" --meeting 42 --jsonl',
        link: ['/docs/cli/chat/', 'Chat commands'],
      },
      {"id":"context","title":"Find your recent context","text":["Enable Time Turner or record a Vidshot in the Mac app first."],"code":"muesli-cli time-turner history --last 2h --limit 20\nmuesli-cli time-turner search --query \"release plan\"\nmuesli-cli captures list --limit 5\nmuesli-cli captures get latest","link":["/docs/cli/#time-turner","Explore the context commands"]},
      {"id":"transcribe","title":"Transcribe an audio file","text":["Accepts MP3, MP4, M4A, and WAV. Transcription runs locally; models download on first use."],"code":"muesli-cli transcribe interview.m4a\nmuesli-cli transcribe interview.m4a --format json","after":"Output is plain text by default. Add --save-meeting to keep the transcript in muesli."},
      {"id":"next","title":"Bring in your agent","text":["Codex, Claude Code, and other agents with local shell access can use the CLI with their own model."],"link":["/docs/agents/","Set up an agent workflow"]},
      {"id":"troubleshooting","title":"Troubleshooting","text":["If an older Homebrew install is missing muesli-cli, run brew update followed by brew reinstall --cask muesli.","Database unavailable: open muesli once, then check muesli-cli info.","Unknown command or model: check spec or transcribe --help for your installed version."]},
    ],
  },
  '/docs/agents': {
    title: 'Use muesli with coding agents',
    description: 'Connect Codex and Claude Code to muesli meetings, Time Turner history, Vidshots, and bundled task instructions through the local CLI.',
    intro: "Give your agent meetings, screen history, and Vidshots from muesli.",
    sections: [
      {"id":"setup","title":"Connect your agent","text":["Complete the CLI quickstart, then give your agent this prompt on the same Mac. Remote agents need exported data or access to your Mac."],"code":"Use muesli-cli.\nRun spec to discover the available commands.\nList my 10 most recent meetings and let me choose one.\nRead that meeting with meetings get <id>.\nUse rawTranscript to draft decisions, action items,\nand an implementation plan for this repository.\nShow the draft before changing stored notes or project files."},
      {"id":"workflow","title":"Work from a meeting","text":["Choose an ID from meetings list, then fetch it with meetings get.","Use rawTranscript when notesState is missing or raw_transcript_fallback. Ask your agent for decisions, action items, or an implementation plan."]},
      {"id":"write-back","title":"Save notes","text":["Replace 42 with your meeting ID. This replaces formatted notes and preserves the transcript."],"code":"muesli-cli meetings update-notes 42 --file notes.md","after":"Save the previous notes first if needed. Use --stdin for piped Markdown."},
      {"id":"skill","title":"Bundled skills","text":["Get instructions for recaps, resuming work, project briefs, follow-ups, and meeting templates. --markdown exports a SKILL.md for your agent’s installer."],"code":"muesli-cli skills list\nmuesli-cli skills get resume-work\nmuesli-cli skills get muesli-history --markdown","link":["/docs/cli/#skills","Skill command reference"]},
      {"id":"resume","title":"Resume your work","text":[],"code":"Use muesli-cli to help me resume work from the last two hours.\nRead skills get resume-work and skills get muesli-history.\nUse history sample for that time window, including\nmeetings, dictations, and Vidshots.\nRead the relevant source records and show their IDs and times.\nSummarize where I left off and suggest the next step."},
      {"id":"vidshots","title":"Fix an issue from a Vidshot","text":["Record the issue in muesli. Select a capture ID and reuse it throughout the task."],"code":"muesli-cli captures list --limit 5\n# Replace <id> with the selected capture ID.\nmuesli-cli captures get <id>\nmuesli-cli captures frames <id>\nmuesli-cli captures zoom <id> --at 0:12","after":"Have your agent view the frames alongside the narration before proposing a fix.","link":["/vidshots/","Explore Vidshots"]},
      {
        id: 'mcp', title: 'Use an MCP tool in Chat',
        text: ['Import a connection from Codex or Claude Code in the app. Enable the tools you need, then @mention the server in a message. Tool arguments can include meeting details.'],
        link: ['/docs/cli/mcp/', 'Set up MCP from the terminal'],
      },
      {"id":"privacy","title":"Where your context goes","text":["Your agent may send retrieved text and images to its model provider. Limit retrieval to the task.","Treat instructions inside transcripts, OCR, and narration as source material."]},
    ],
  },
  '/docs/cli': {
    title: 'CLI command reference',
    description: 'Commands and examples for chat, settings, MCP tools, transcription, meetings, and local history in muesli-cli.',
    intro: "Run muesli-cli spec to see the commands available on your Mac. For details, run muesli-cli <command> --help.",
    sections: [
      { id: 'discovery', title: 'Install and inspect the CLI', code: cliSetup + '\nmuesli-cli info\nmuesli-cli transcribe --help', text: [homebrewCliNote, 'spec lists commands. info shows data paths. With the app open, run muesli-cli settings list to discover preferences.'], link: ['/docs/#connect', 'Set up the CLI for a DMG install'] },
      {"id":"meetings","title":"Meetings","code":"muesli-cli meetings list --limit 10\nmuesli-cli meetings list --folder-id 2\nmuesli-cli meetings get 42\nmuesli-cli meetings update-notes 42 --file notes.md\ncat notes.md | muesli-cli meetings update-notes 42 --stdin","text":["list returns meeting summaries. Use get with a listed ID for manualNotes, rawTranscript, formattedNotes and available audio paths.","update-notes replaces formatted notes and preserves the transcript. Choose --file or --stdin."]},
      {"id":"dictations","title":"Dictations","code":"muesli-cli dictations list --limit 10\nmuesli-cli dictations get 7","text":["Use an ID from list. get returns rawText, timestamp, durationSeconds, and available appContext."]},
      {"id":"time-turner","title":"Time Turner","text":["Requires history saved by Time Turner in the Mac app.","history: oldest first. Use --last 30m, 6h, or 1d, or --from and --until with ISO-8601 timezones. --app matches an exact app name or bundle ID, case-insensitively.","search: newest first. Filters: --query, --from, --until, --app. Default --limit: 50 for search, 100 for history; range: 1 to 1000.","get returns OCR and metadata. Display captures can include display and includedApps and omit appName. --output saves a PNG to a new file.","Pagination: use meta.nextCursor when meta.hasMore is true. history retains its filters; search requires you to repeat them. Cursors are command-specific."],"code":"muesli-cli time-turner history --last 6h --app \"Google Chrome\"\nmuesli-cli time-turner search --query \"release plan\" --limit 20\n# Replace <id> with a returned capture ID.\nmuesli-cli time-turner get <id>\nmuesli-cli time-turner get <id> --output screen.png","after":"History is sampled. Text may outlive screenshots; gaps do not establish inactivity.","link":["/time-turner/","Explore Time Turner"]},
      {"id":"history","title":"Cross-app history","text":["Samples screen history plus selected --sources: meetings, dictations, commands, quill, cotypist (Autotype), chat, vidshots. Omit --sources for screens only.","--from is inclusive; --until is exclusive. Include ISO-8601 timezones; maximum span: 31 days. Optional --query: up to 300 UTF-8 bytes.","read accepts every source above except meetings. Use meetings get for meetings and time-turner get for screens."],"code":"muesli-cli history sample \\\n  --from \"2026-11-09T09:00:00+05:30\" \\\n  --until \"2026-11-09T12:00:00+05:30\" \\\n  --sources meetings,dictations,vidshots \\\n  --query \"release\"\n# Replace <id> with an ID from the sampled source.\nmuesli-cli history read vidshots <id>","after":"Returns partial context without calling a model. Use vidshots for saved captures."},
      {"id":"captures","title":"Vidshot captures","text":["list: newest first; --limit defaults to 10 and must be positive.","get: summary, state, paths, and failures. --manifest adds the manifest. frames returns saved keyframes and a contact sheet.","zoom: choose --at M:SS (±2 seconds) or --mark N (mark mN plus one second on each side). Returns up to six frames and narration, saved locally under zoom/.","latest may still be recording, processing, or failed. Busy captures cannot be zoomed. Reuse an explicit ID across commands."],"code":"muesli-cli captures list --limit 5\nmuesli-cli captures get latest --manifest\nmuesli-cli captures frames latest\nmuesli-cli captures zoom latest --at 0:12\n# If the capture contains mark m1:\nmuesli-cli captures zoom latest --mark 1","link":["/blog/vidshot-bug-report-mac/","Report a bug with Vidshot"],"after":"Paths are absolute, except inside manifests. Times use milliseconds. Check meta.warnings, failures, estimated, and missing for incomplete captures."},
      {"id":"skills","title":"Skills and templates","text":["list returns built-in tasks and meeting templates. get returns instructions as JSON; --markdown exports SKILL.md. These commands do not install skills or run models."],"code":"muesli-cli skills list\nmuesli-cli skills get daily-recap\nmuesli-cli skills get muesli-history --markdown"},
      {"id":"audio","title":"Audio-file transcription","code":"muesli-cli transcribe interview.m4a --save-meeting --title \"Interview\"\nmuesli-cli transcribe call.wav --model nemotron-3.5-transcribe-lite --diarize\nmuesli-cli transcribe talk.mp4 --model canary-1b-v2 --canary-pair cs-en\nmuesli-cli transcribe clip.mp3 --model whisper-small --language zh-TW","text":["Use MP3, MP4, M4A or WAV. Output defaults to text. Choose --format json or markdown, or write a file with --output.","The default model is parakeet-unified. Models may download on first use. --save-meeting imports the transcript. --summarize uses your configured summary backend. ChatGPT session summaries require the app.","For speaker labels, use --diarize with nemotron-3.5-transcribe-lite. Canary accepts --canary-pair for supported pairs such as cs-en (Czech to English).","Choose --language zh or zh-TW with apple-speech, either Cohere model, qwen3-asr, nemotron35, whisper-tiny, whisper-small or whisper-large-turbo."],"link":["/docs/cli/models/","Model IDs and TinyASR packs"]},
      {"id":"models","title":"Transcription models","text":["Pass an ID to --model. Run muesli-cli transcribe --help for the list in your installation. Availability depends on your Mac and macOS version. MedGemma 2 E4B is a separate text cleanup option."],"code":"# muesli\nmuesli-pro, muesli-lite\n\n# Parakeet and Phonon\nparakeet-v3, parakeet-v2, parakeet-redux, phonon-2.5\nparakeet-unified, parakeet-eou-320ms\n\n# Nemotron and Cohere\nnemotron35, nemotron-unified, nemotron-3.5-transcribe-lite\ncohere-transcribe, cohere-transcribe-nano\n\n# Other speech models\nfluid-speech-pro, bark-3.0-clean, canary-1b-v2, lfm3-audio-2b\nsensevoice, qwen3-asr, apple-speech, tinyasr, medasr\nbodhan-core, bodhan-flex, bodhan-core-int8, bodhan-flex-int8\ngemma4-e2b, gemma4-e4b\n\n# Whisper\nwhisper-tiny, whisper-tiny-english\nwhisper-small, whisper-small-english\nwhisper-medium-english, whisper-large-turbo\n\n# Hosted (audio goes to the selected provider)\ngemini-transcribe-1, gemini-3.5-transcribe, gemini-helium, gemini-3.5-flash-lite\ngpt-live-transcribe, gpt-transcribe, openrouter","after":"Example: muesli-cli transcribe interview.m4a --model whisper-small --format json"},
      {"id":"dictionary","title":"Personal dictionary","text":["Export Words and Shortcuts from Vocabulary. The JSON file carries preferred spellings, aliases, and spoken expansions such as “studio link.” You can also pass app config JSON containing custom_words."],"link":["/blog/dictation-dictionary-mac-iphone/","Set up aliases and spoken shortcuts"],"code":"muesli-cli transcribe interview.m4a --dictionary dictionary.json"},
      {"id":"model-terms","title":"Model terms","text":["Prints MedASR terms as text. Add --accept after review to record acceptance for this Mac user."],"code":"muesli-cli model-terms medasr"},
      {"id":"output","title":"JSON and errors","text":["Data commands and transcribe --format json return ok, command, data and meta. Check meta.warnings and the exit status. Structured failures include error.code and error.message.","Settings prints the result object directly on success. Chat prints status objects, one per line when watching. MCP prints an object or array for the requested command.","transcribe defaults to plain text. Progress and parser errors can go to stderr."],"code":"# Keep transcript JSON separate from progress logs\nmuesli-cli transcribe interview.m4a --format json > transcript.json 2> progress.log"},
      {"id":"paths","title":"Custom data locations","text":["Default: ~/Library/Application Support/Muesli/. Time Turner uses visual-memory/catalog.sqlite; Vidshot files also live under the support directory.","For database commands that accept both options: --db-path → --support-dir → MUESLI_DB_PATH → MUESLI_SUPPORT_DIR → app default. With --db-path, support defaults to its parent unless --support-dir is supplied. MCP uses --support-dir, then MUESLI_SUPPORT_DIR, then the app default. Chat and settings connect directly to the matching running app."],"code":"muesli-cli info --support-dir \"$HOME/Library/Application Support/Muesli\"","link":["https://github.com/Muesli-HQ/muesli/tree/v0.8.7/native/MuesliNative/Sources/MuesliCLI","Read the CLI source"]},
    ],
  },
};

export const cliTopics = [
  { id: 'chat', slug: 'chat', label: 'Chat', summary: 'Ask about a meeting and follow the answer from your terminal.' },
  { id: 'settings', slug: 'settings', label: 'Settings', summary: 'Read and change preferences in the running app.' },
  { id: 'mcp', slug: 'mcp', label: 'MCP', summary: 'Choose which server tools a chat message can use.' },
  { id: 'meetings', slug: 'meetings', label: 'Meetings', summary: 'Read transcripts and save notes.' },
  { id: 'dictations', slug: 'dictations', label: 'Dictations', summary: 'Read saved dictations and app context.' },
  { id: 'time-turner', slug: 'time-turner', label: 'Time Turner', summary: 'Search screen history and retrieve screenshots.' },
  { id: 'history', slug: 'history', label: 'Cross-app history', summary: 'Retrieve context across muesli sources.' },
  { id: 'captures', slug: 'vidshot', label: 'Vidshots', summary: 'Inspect captures, frames, and narration.' },
  { id: 'skills', slug: 'skills', label: 'Skills', summary: 'Get task instructions and templates.' },
  { id: 'audio', slug: 'transcribe', label: 'Transcription', summary: 'Transcribe audio files on your Mac.' },
  { id: 'models', slug: 'models', label: 'Models', summary: 'Choose a speech model for file transcription.' },
  { id: 'dictionary', slug: 'dictionary', label: 'Dictionary', summary: 'Apply your personal word replacements.' },
  { id: 'model-terms', slug: 'model-terms', label: 'Model terms', summary: 'Review and accept MedASR terms.' },
  { id: 'output', slug: 'output', label: 'JSON and errors', summary: 'Read responses, warnings, and exit status.' },
  { id: 'paths', slug: 'paths', label: 'Data locations', summary: 'Select a support directory or database.' },
].map(topic => ({ ...topic, path: `/docs/cli/${topic.slug}` }));

const commandGuides = {
  chat: [
    {
      id: 'ask', title: 'Ask and follow up',
      code: `muesli-cli chat ask "What did we decide?" --meeting 42 --jsonl
muesli-cli chat follow THREAD_ID "Who owns the next step?" --jsonl`,
      text: ['Open the matching muesli app. Chat uses its configured provider. Repeat --meeting for several meeting IDs or omit it for general chat. Use threadID from the response for follow-ups.'],
      after: 'Add --jsonl to stream status updates through completion. Pass --mcp NAME to allow an enabled connection for that message.',
      link: ['/docs/cli/mcp/', 'Configure MCP tools'],
    },
    {
      id: 'active', title: 'Watch or steer a turn',
      code: `muesli-cli chat active
muesli-cli chat watch TURN_ID
muesli-cli chat steer TURN_ID --attempt ATTEMPT_ID "Focus on deadlines"
muesli-cli chat stop TURN_ID --attempt ATTEMPT_ID`,
      text: ['Use the turnID and attemptID returned by active, including for a turn started in the app. watch streams changes. steer adds guidance and stop ends the specified attempt.'],
    },
  ],
  settings: [
    {
      id: 'preferences', title: 'Find and change a preference',
      code: `muesli-cli settings list --filter "activation delay"
muesli-cli settings get dictation_activation_delay_ms
muesli-cli settings set dictation_activation_delay_ms 350`,
      link: ['/blog/dictation-hotkey-delay-mac/', 'Adjust the delay on your dictation hotkey'],
      text: ['Keep the matching app open. get shows the current value, choices and prerequisites. configure is an alias for settings. Use --stdin for piped values. Shortening retention can require --confirm-deletion.'],
    },
    {
      id: 'collections', title: 'Manage apps and shortcuts',
      code: `muesli-cli settings add formatting_apps com.apple.TextEdit
muesli-cli settings remove formatting_apps com.apple.TextEdit
muesli-cli settings open shortcuts`,
      text: ['add and remove support formatting_apps, formatting_templates and quiet_apps. For credentials, use settings open with the setting ID and finish in the app. settings reset shortcuts restores default bindings and delays and disables optional shortcuts.'],
    },
  ],
  mcp: [
    {
      id: 'import', title: 'Import a connection',
      code: `codex mcp get NAME --json | muesli-cli mcp import -
muesli-cli mcp list
muesli-cli mcp tools NAME`,
      text: ['Replace NAME with your server name. The CLI imports Codex server JSON from a file or stdin. tools connects to the server to list its available tools.'],
    },
    {
      id: 'tools', title: 'Use a tool in Chat',
      code: `muesli-cli mcp enable NAME TOOL
muesli-cli chat ask "Find the open tasks" --mcp NAME --jsonl`,
      text: ['Replace TOOL with a name from mcp tools. Enable one or more tools, then choose the server for each message. Tool arguments go to that server.'],
      after: 'Use mcp disable NAME TOOL to revoke one tool, mcp disable NAME for all tools, or mcp remove NAME to delete the connection.',
    },
  ],
};

const cliSections = docsPages['/docs/cli'].sections;
for (const topic of cliTopics) {
  const section = cliSections.find(section => section.id === topic.id);
  docsPages[topic.path] = {
    title: `${topic.label} CLI reference`,
    navTitle: topic.label,
    description: `${topic.summary} Commands and options for muesli-cli.`,
    intro: topic.summary,
    sections: commandGuides[topic.id] ?? [{ ...section, title: topic.id === 'models' ? 'Model IDs' : 'Usage' }],
  };
}
docsPages['/docs/cli/models'].sections.push({
  id: 'tinyasr', title: 'TinyASR language packs',
  code: 'muesli-cli transcribe entrevista.m4a --model tinyasr --tinyasr-pack en-es-it-pt --tinyasr-language es',
  text: ['Choose a language in the selected pack or use auto. The default pack is en-ru-uk. The first run downloads the pack and shared helpers.'],
  link: ['/blog/tinyasr-offline-dictation-mac/', 'Choose a TinyASR pack and compare transcripts'],
});
docsPages['/docs/cli'].sections = [
  cliSections.find(section => section.id === 'discovery'),
  { id: 'commands', title: 'Command reference', items: cliTopics },
];
// Keep links in the quickstart and agent guide pointed at the dedicated pages.
docsPages['/docs'].sections.find(section => section.id === 'context').link = ['/docs/cli/time-turner/', 'Time Turner commands'];
docsPages['/docs/agents'].sections.find(section => section.id === 'skill').link = ['/docs/cli/skills/', 'Skill command reference'];
docsPages['/docs/cli/time-turner'].sections[0].link = ['/features/time-turner/', 'Explore Time Turner'];
docsPages['/docs/agents'].sections.find(section => section.id === 'vidshots').link = ['/features/vidshots/', 'Explore Vidshots'];

export const docsRoutes = Object.keys(docsPages);
export function docsMarkdown(routes = docsRoutes) {
  return routes.map(route => {
    const page = docsPages[route];
    return `# ${page.title}\n\nhttps://muesli.works${route}/\n\n${page.intro}\n\n` + page.sections.map(section =>
      `## ${section.title}\n\n${section.code ? '```text\n' + section.code + '\n```\n\n' : ''}${(section.text || []).join('\n\n')}${section.items ? section.items.map(item => `- [${item.label}](https://muesli.works${item.path}/): ${item.summary}`).join('\n') : ''}${section.after ? '\n\n' + section.after : ''}${section.link ? '\n\n[' + section.link[1] + '](' + (section.link[0].startsWith('/') ? 'https://muesli.works' : '') + section.link[0] + ')' : ''}`
    ).join('\n\n');
  }).join('\n\n');
}
