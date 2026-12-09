import React from 'react';

// GIFs and reduced-motion posters from the Mac app's v0.8.7 What's New tour.
const posterHeight = { shortcuts: 490, websites: 478 };
const tours = {
  dictation: [
    ['shortcuts', 'Say a shortcut', 'Save “studio link” as a spoken shortcut in Vocabulary. Dictate those two words to insert the full address.'],
    ['recordings', 'Give a dictation another listen', 'Turn on Keep long dictation recordings and choose a minimum duration. From history, play a saved recording or replace its transcript with another downloaded model.'],
  ],
  meeting: [
    ['calendar', 'Join from the menu bar', 'Open a calendar meeting in the menu bar to join the call, start recording or open a document from the invite.'],
    ['notes', 'Keep the diagram with the discussion', 'Paste a screenshot into your written notes. Drag its bottom-right corner to fit the diagram beside the decision it explains.'],
  ],
  'time-turner': [
    ['websites', 'Choose which sites to skip', 'Add a domain in Time Turner settings to exclude that site and its subdomains from future screenshots and searchable text. Earlier captures stay in history.'],
    ['todos', 'Follow up from Timeline', 'Check off a recap to-do in Timeline. Open its linked recap when you need to remember where the task came from.'],
  ],
  'chat-and-agents': [
    ['mcp', 'Bring a tool into a conversation', 'Import an MCP server from Codex or Claude Code. Enable the tools you need, then @mention the server for one message. Tool requests can include meeting details.'],
    ['chat-settings', 'Change a setting from Chat', 'Ask Chat to give you more time to hold the dictation hotkey. From Terminal, muesli-cli settings can change the same activation delay.'],
  ],
};

export function FeatureTour({ type }) {
  const steps = tours[type];
  if (!steps) return null;

  return (
    <section className="feature-tour" aria-label="Inside the Mac app">
      {steps.map(([asset, title, description]) => (
        <article key={asset}>
          <h2>{title}</h2>
          <p>{description}</p>
          <picture>
            <source media="(prefers-reduced-motion: no-preference)" srcSet={`/tour/0.8.7/${asset}.gif`} />
            <img src={`/tour/0.8.7/${asset}.png`} alt="" loading="lazy" width="680" height={posterHeight[asset] ?? 484} />
          </picture>
        </article>
      ))}
    </section>
  );
}
