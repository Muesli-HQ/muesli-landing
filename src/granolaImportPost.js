export const granolaImportPost = {
  "path": "/blog/import-granola-notes",
  "title": "Bring your Granola notes home to muesli",
  "seoTitle": "How to export Granola notes and import them into muesli on Mac",
  "description": "Granola’s free export includes older meetings. Here’s how to bring the ZIP or CSV into muesli on your Mac and check what came across.",
  "date": "2026-10-25",
  "category": "Meeting Notes",
  "tags": [
    "Meeting Notes",
    "Privacy",
    "Local AI"
  ],
  "readTime": "3 min read",
  "image": "/images/granola-export-guide.png",
  "imageAlt": "Export Granola notes in three steps: open Settings, generate an export, and choose workspaces.",
  "imageWidth": 2117,
  "imageHeight": 743,
  "imageInBody": true,
  "blocks": [
    {
      "type": "paragraph",
      "text": "If I move from Granola to muesli today, what happens to the meeting I had six months ago? Chances are that’s the one I’ll go looking for tomorrow."
    },
    {
      "type": "paragraph",
      "text": "On your Mac, muesli can import the ZIP or CSV you get with [Granola’s free export](https://docs.granola.ai/help-center/sharing/exporting-notes). You won’t need their [paid API](https://docs.granola.ai/introduction)."
    },
    {
      "type": "heading",
      "text": "Export your notes from Granola"
    },
    {
      "type": "image",
      "src": "/images/granola-export-guide.png",
      "alt": "Granola export in three steps: open Settings, generate an export under Profile, then choose workspaces.",
      "width": 2117,
      "height": 743
    },
    {
      "type": "orderedList",
      "items": [
        "Open your workspace menu in Granola and choose **Settings**.",
        "Go to **Profile**, find **Export historical data**, and click **Generate CSV**.",
        "Choose the workspaces to include and click **Generate CSV** again."
      ]
    },
    {
      "type": "paragraph",
      "text": "Open the email from Granola and sign in with the account you used to request the export. You have 24 hours to download it. Keep the original ZIP or CSV as a backup."
    },
    {
      "type": "paragraph",
      "text": "The useful bit for anyone on Basic is that the 30-day limit on what you can see in the app doesn’t apply to the export. It includes older eligible notes you own. On Enterprise your workspace admin has to enable exports. [Granola’s export instructions](https://docs.granola.ai/help-center/sharing/exporting-notes)"
    },
    {
      "type": "heading",
      "text": "Import the ZIP or CSV on your Mac"
    },
    {
      "type": "paragraph",
      "text": "In muesli, open **Meetings → Import → Granola**, select the files and check the preview. Click **Import**. You’ll find the meetings in a **Granola** folder."
    },
    {
      "type": "paragraph",
      "text": "Open an old meeting you remember well. Your own notes should be separate from Granola’s summary, and the transcript should have its original line breaks. We keep the exported Markdown. Running another AI model over a summary you already have would be a fairly odd way of importing it."
    },
    {
      "type": "paragraph",
      "text": "If you have more than 200 meetings, use global meeting search. The browser shows the latest 200. Search goes back through the rest of your library."
    },
    {
      "type": "paragraph",
      "text": "Already edited a meeting in muesli? We skip document IDs we’ve seen before, so importing the same file again leaves your edits alone. The import is a one-time copy on your Mac. Optional iCloud sync follows your settings. [How the importer works](https://github.com/Muesli-HQ/muesli/blob/main/docs/plans/granola-csv-import.md)"
    },
    {
      "type": "heading",
      "text": "What to check before you switch"
    },
    {
      "type": "paragraph",
      "text": "Look for a few important calls before you close your account. [Granola’s export](https://docs.granola.ai/help-center/sharing/exporting-notes) covers notes you own. It leaves out deleted notes and any note without a summary."
    },
    {
      "type": "paragraph",
      "text": "In the October 2026 export we tested, we got creation dates, but no audio, duration, participant list or speaker timestamps. That’s why the date you see in muesli says “Created”."
    },
    {
      "type": "heading",
      "text": "Why we used the official export"
    },
    {
      "type": "paragraph",
      "text": "Michael [asked how to take his data with him](https://x.com/michael_chomsky/status/2113141317786386907) when he left Granola."
    },
    {
      "type": "tweet",
      "url": "https://twitter.com/michael_chomsky/status/2113141317786386907",
      "author": "Michael (@michael_chomsky)",
      "date": "October 22, 2026",
      "text": "I'm looking to migrate from Granola and export away all of my data"
    },
    {
      "type": "paragraph",
      "text": "Guido Appenzeller had a similar question after he lost local access to his notes."
    },
    {
      "type": "tweet",
      "url": "https://twitter.com/appenz/status/2033597347868111004",
      "author": "Guido Appenzeller (@appenz)",
      "date": "March 16, 2026",
      "text": "Any recommendations for good alternatives? What are you switching to?"
    },
    {
      "type": "paragraph",
      "text": "For a while you could use a tool like [Granary](https://github.com/wassimk/granary) to turn the local cache into Markdown. Then the cache changed, the tool could no longer read the encrypted data and the maintainer archived it. We went with the export Granola supports."
    },
    {
      "type": "paragraph",
      "text": "And if six months from now you want to leave muesli?"
    },
    {
      "type": "paragraph",
      "text": "Open a meeting and export the notes or transcript as Markdown or PDF. Try it with the first meeting you import. We’d look fairly ridiculous asking you to move here to own your notes if we then made it difficult for you to leave."
    },
    {
      "type": "paragraph",
      "text": "muesli is free and open source. You can record new meetings on your Apple Silicon Mac and transcribe them locally. If you choose a cloud provider for new summaries, it receives the transcript and may charge for the service."
    },
    {
      "type": "paragraph",
      "text": "[Download muesli for Mac](/download/)"
    }
  ],
  "modifiedDate": "2027-01-01"
};
