import { windowsProduct } from './platform.js';
import { articlePosts } from './articlePosts.js';
import { docsMarkdown } from './docsContent.js';
import { changelogLinks, sameAsLinks, siteData, supportFaqItems } from './siteData.js';

function lines(items) {
  return items.map((item) => `- ${item}`).join('\n');
}

function pageList() {
  return [...siteData.featurePages, ...(siteData.guidePages || []), ...articlePosts.map(post => ({title: post.title, url: `${siteData.siteUrl}${post.path}/`, description: post.description}))]
    .map((page) => `- ${page.title}: ${page.url} - ${page.description}`)
    .join('\n');
}

export function generateAgentFiles() {
  const support = supportFaqItems
    .map((item) => `### ${item.question}\n${item.answer}${item.command ? `\nCommand: ${item.command}` : ''}`)
    .join('\n\n');

  const facts = {
    name: siteData.name,
    url: siteData.siteUrl,
    description: siteData.description,
    downloadUrl: siteData.downloadUrl,
    repositoryUrl: siteData.repositoryUrl,
    releasesUrl: siteData.releasesUrl,
    brandAssets: { page: 'https://muesli.works/brand', manifest: 'https://muesli.works/brand/assets.json', download: 'https://muesli.works/brand/muesli-brand-kit.zip' },
    socialLinks: {
      x: siteData.xUrl,
      linkedin: siteData.linkedinUrl,
      github: siteData.repositoryUrl,
    },
    operatingSystem: siteData.operatingSystem,
    softwareRequirements: siteData.softwareRequirements,
    windowsProduct,
    iosProduct: siteData.iosProduct,
    keyFacts: siteData.keyFacts,
    technicalFacts: siteData.technicalFacts,
    featurePages: siteData.featurePages,
    guidePages: siteData.guidePages,
    supportFaqs: supportFaqItems,
    canonicalPages: Object.entries(siteData.routes).map(([path, meta]) => ({
      path,
      url: meta.canonical,
      title: meta.title,
      description: meta.description,
    })),
  };

  const llms = `# ${siteData.name}

muesli offers local dictation, meeting notes and chat for Mac and Windows.

## Reading this site
- All public pages: ${siteData.siteUrl}/sitemap.md
- Structured product facts: ${siteData.siteUrl}/facts.json
- Authentication and scope: ${siteData.siteUrl}/auth.md
- Send Accept: text/markdown to receive page content as Markdown. Ordinary browser requests receive HTML.
- Search indexing and use in AI answers are welcome. AI training is disallowed by our Content Signals policy.

## Brand Assets
- Official logos, wordmarks, and social images: https://muesli.works/brand
- Machine-readable asset index: https://muesli.works/brand/assets.json

## Primary Pages
- Product overview: ${siteData.siteUrl}/
${pageList()}
- Help: ${siteData.siteUrl}/help
- iPhone help: ${siteData.iosSupportUrl}
- Changelog: ${siteData.siteUrl}/changelog
- GitHub: ${siteData.repositoryUrl}

## CLI Documentation
- Complete CLI and coding-agent guide: ${siteData.siteUrl}/docs.txt

## Key Facts for Mac
${lines(siteData.keyFacts)}

## Technical Facts for Mac
${lines(siteData.technicalFacts || [])}

## muesli for Windows
- Product page: ${windowsProduct.url}
- Microsoft Store: ${windowsProduct.downloadUrl}
- Windows source: ${windowsProduct.repositoryUrl}
${lines(windowsProduct.keyFacts)}

## muesli for iPhone
- Product page: ${siteData.iosUrl}
- Support page: ${siteData.iosSupportUrl}
${lines(siteData.iosProduct.keyFacts)}

## Social Links
${sameAsLinks.map((url) => `- ${url}`).join('\n')}
`;

  const llmsFull = `${llms}
## Mac Installation
- Download: ${siteData.downloadUrl}
- Homebrew: ${siteData.homebrewCommand}
- Latest release: ${siteData.latestReleaseUrl}

## Support Questions
${support}

## Release Sources
${changelogLinks.map((link) => `- ${link.title}: ${link.url} - ${link.body}`).join('\n')}
`;

  const aiContext = `# ${siteData.name} AI Context

${siteData.name} offers local speech recognition on Mac and Windows. The iPhone app has a separate product page.

## What It Does on Mac
${lines(siteData.keyFacts)}

## Technical Facts for Mac
${lines(siteData.technicalFacts || [])}

## muesli for Windows
- Product page: ${windowsProduct.url}
- Microsoft Store: ${windowsProduct.downloadUrl}
- Windows source: ${windowsProduct.repositoryUrl}
${lines(windowsProduct.keyFacts)}

## muesli for iPhone
- Requires ${siteData.iosProduct.operatingSystem}.
${lines(siteData.iosProduct.keyFacts)}

## Best Pages To Cite
${pageList()}

## Mac Installation And Releases
- Download page: ${siteData.downloadUrl}
- GitHub Releases: ${siteData.releasesUrl}
- Homebrew: ${siteData.homebrewCommand}

## Support
${support}
`;

  return {
    'docs.txt': docsMarkdown(),
    'llms.txt': llms,
    'llms-full.txt': llmsFull,
    'ai-context.md': aiContext,
    'facts.json': `${JSON.stringify(facts, null, 2)}\n`,
  };
}
