export const autotypePost = {
  path: '/blog/offline-autocomplete-mac',
  title: 'How to autocomplete text in any Mac app offline',
  seoTitle: 'Offline autocomplete on Mac with muesli Autotype',
  description: 'Turn on typeahead in muesli and add muesli AutoType as a Mac input source. Once the model downloads, you can accept suggestions with Tab even with Wi-Fi off.',
  date: '2026-12-16',
  category: 'Local AI',
  tags: ['Local AI', 'Privacy'],
  readTime: '2 min read',
  image: '/images/og/autotype.jpg',
  videoPreview: { src: '/images/og/offline-autocomplete-mac.mp4', width: 1200, height: 630 },
  animatedPreview: {
    src: '/images/og/offline-autocomplete-mac.gif',
    alt: 'A Tab key in a lakeside garden, followed by a walkthrough of setting up muesli AutoType on Mac and accepting a suggestion in an email.',
  },
  imageAlt: 'A Tab key in a lakeside garden beside the muesli logo and the words “Autotype. Keep the words coming.”',
  imageWidth: 1200,
  imageHeight: 630,
  imageBanner: true,
  blocks: [
    {
      type: 'paragraph',
      text: 'Why does macOS ask you to add a keyboard? That’s how [Autotype](/features/autotype) can finish a sentence in Mail, Notes or a browser without a separate extension for each app. You keep your usual keyboard and can switch back to it anytime.',
    },
    {
      type: 'tutorial',
      src: '/tour/0.8.7/autotype-setup.gif',
      alt: 'Enable typeahead in muesli, add the English muesli AutoType input source in Keyboard settings, accept a suggestion in an email draft and exclude Xcode from suggestions.',
    },
    { type: 'heading', text: '1. Turn on typeahead' },
    {
      type: 'paragraph',
      text: '[Download muesli](/download/) on an Apple Silicon Mac. Open **Settings → Experimental**, scroll to **AutoType** and turn on **Typeahead suggestions**.',
    },
    {
      type: 'paragraph',
      text: 'Stay online while muesli downloads the default model, **Qwen 3.5 0.8B** (424 MB). If you’ve already added the input source, muesli selects it for you and you can skip to step 4.',
    },
    { type: 'heading', text: '2. Open Input Sources' },
    {
      type: 'paragraph',
      text: 'Leave the muesli setup guide open. It takes you to **System Settings → Keyboard**. Scroll to **Text Input** and click **Edit…** next to **Input Sources**.',
    },
    {
      type: 'paragraph',
      text: 'Click **+** at the bottom left, below your list of keyboards.',
    },
    { type: 'heading', text: '3. Add muesli AutoType' },
    {
      type: 'paragraph',
      text: 'Select **English** on the left. On the right, look for the waveform and select **muesli AutoType**.',
    },
    {
      type: 'paragraph',
      text: '**Is the list blank?** It was on our Mac. Click another language, then click **English** again. If other keyboards show up but muesli is still missing, save your work, log out of macOS, log back in and repeat step 1.',
    },
    {
      type: 'paragraph',
      text: 'Click **Add**, then **Done**. With the guide open, muesli switches to AutoType as soon as you add it.',
    },
    { type: 'heading', text: '4. Try it in any text field' },
    {
      type: 'paragraph',
      text: 'Click in any text field. Start typing, hit the space bar and pause. A suggestion should appear in grey after your cursor. Once the model has downloaded, try it again with Wi-Fi off.',
    },
    {
      type: 'paragraph',
      text: 'Press **Option + Right Arrow** to take just the first word. Press **Tab** to take the rest. If you had something else in mind, keep typing.',
    },
    { type: 'heading', text: 'Why am I getting no suggestions?' },
    {
      type: 'paragraph',
      text: 'Open the [Input menu](https://support.apple.com/guide/mac-help/write-in-another-language-on-mac-mchlp1406/mac) in the Mac menu bar and check that **muesli AutoType** is selected. In muesli, check **Models → AutoType** for the download. Try another text field, too. Some fields don’t support inline suggestions.',
    },
    { type: 'heading', text: 'How do I keep suggestions in Mail but turn them off in Xcode?' },
    {
      type: 'paragraph',
      text: 'If Xcode already finishes your code, you probably don’t want muesli chiming in too. Leave **Typeahead suggestions** on. In **Settings → Experimental → AutoType**, find **Quiet in these apps** and click **Add app**.',
    },
    {
      type: 'paragraph',
      text: 'Pick **Xcode** under **Open apps**, or click **Choose from Applications…** if it’s closed. You’ll still get suggestions in Mail. To bring them back in Xcode, click the **×** next to its name.',
    },
    { type: 'heading', text: 'Where does my writing go?' },
    {
      type: 'paragraph',
      text: 'Autotype runs entirely on your Mac. **It never sends what you type or what it suggests to the cloud.**',
    },
    {
      type: 'paragraph',
      text: 'muesli keeps suggestion history on your Mac. Your **Timeline** can show the words you accepted, the text leading up to them and the app you were using.',
    },
  ],
};
