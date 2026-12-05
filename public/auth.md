# Auth.md

## Reading muesli.works

The public marketing pages, guides, comparisons, blog posts, brand assets, and CLI documentation at https://muesli.works require no login or API key.

## Start here

- Page index: https://muesli.works/sitemap.md
- Agent guide: https://muesli.works/llms.txt
- Product facts: https://muesli.works/facts.json
- CLI documentation: https://muesli.works/docs.txt
- Official brand assets: https://muesli.works/brand/assets.json

Send `Accept: text/markdown` when requesting a public page to read its Markdown representation. Each HTML page also links to a downloadable Markdown copy.

## Access to user data

This public website does not expose meeting transcripts, dictation history, or a public meeting-data API. Access to a person's Muesli data requires their authorization and the relevant local app or authenticated integration. Public website access does not grant access to notes.muesli.works or other services.

For local agent setup, follow https://muesli.works/docs/agents/ and inspect the installed CLI with `muesli-cli spec`. Never send credentials or private meeting content to the public marketing site.

## Content use

Search indexing and use of public site content in AI answers are allowed. Use for AI training is disallowed: `search=yes, ai-input=yes, ai-train=no`.
