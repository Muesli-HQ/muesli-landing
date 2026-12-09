export const medasrPost = {
  "path": "/blog/medical-dictation-mac-medasr",
  "title": "Medical dictation on Mac with MedASR and MedGemma",
  "seoTitle": "Medical dictation on Mac with MedASR and MedGemma | muesli",
  "description": "Set up MedASR for English medical dictation and MedGemma 2 E4B for on-device cleanup. Try both on your Mac with a short sample report.",
  "date": "2026-11-11",
  "category": "Model Guides",
  "tags": [
    "Model Guides",
    "Dictation",
    "Local AI"
  ],
  "readTime": "2 min read",
  "image": "/images/og/medical-dictation-medasr.jpg",
  "imageAlt": "A clinician dictates into a microphone beside a laptop in a sunlit clinic. The banner reads “Medical dictation” and “Google MedASR on Mac.”",
  "imageWidth": 1200,
  "imageHeight": 630,
  "imageBanner": true,
  "blocks": [
    {
      "type": "paragraph",
      "text": "“No pleural effusion.” Three words in a radiology report. Drop the first and the finding reads the other way."
    },
    {
      "type": "paragraph",
      "text": "We added Google’s MedASR to muesli in 0.8.6 so you could dictate English medical terminology on your Mac. In 0.8.7 we added MedGemma 2 E4B for the next step. MedASR turns speech into text. MedGemma takes that transcript, removes filler words, and applies spoken corrections. Once you download both models, you can dictate and clean up a draft offline. [muesli 0.8.7 release notes](https://github.com/Muesli-HQ/muesli/releases/tag/v0.8.7)"
    },
    {
      "type": "paragraph",
      "text": "MedASR is still an unusual option in a Mac dictation app. Handy also offers it. For muesli, we converted the model to Apple’s Core ML format and published the weights. The same model handles a sentence you dictate live and a recording you transcribe later. [Our Core ML model](https://huggingface.co/Muesli-HQ/medasr-coreml) · [Handy’s model list](https://models.handy.computer/models/medasr/)"
    },
    {
      "type": "heading",
      "text": "Try it with a passage you know"
    },
    {
      "type": "medicalDictationTutorial"
    },
    {
      "type": "paragraph",
      "text": "Open **Models → Dictation**, download **MedASR**, and choose **Set Active**. MedASR runs on macOS 14.2 or later. [MedASR setup](https://github.com/Muesli-HQ/muesli/blob/v0.8.7/docs/medasr.md)"
    },
    {
      "type": "paragraph",
      "text": "For cleanup, use an Apple Silicon Mac running macOS 15 or later. Open **Models → Cleanup**, download **MedGemma 2 E4B**, and choose **Use for Cleanup**. Each download asks you to review Google’s model terms. In Settings, turn on **AI transcript cleanup**."
    },
    {
      "type": "paragraph",
      "text": "For a first pass, open a blank note and dictate “Small left pleural effusion. No pneumothorax.” Read the sample back. Did it keep *left*? Did it keep *no*? Try saying “new paragraph” before the impression. muesli turns that spoken cue into a paragraph break."
    },
    {
      "type": "paragraph",
      "text": "To test MedASR alone on a de-identified recording, run `muesli-cli transcribe sample.wav --model medasr`. To evaluate the cleaned draft, dictate the same passage with the app hotkey and compare it with your reference text. [CLI transcription guide](/docs/cli/transcribe/)"
    },
    {
      "type": "heading",
      "text": "What Google measured for MedASR"
    },
    {
      "type": "paragraph",
      "text": "On Google’s held-out radiologist dictations, MedASR had a **6.6% word error rate** with greedy decoding. Whisper Large v3 scored **25.3%** on the same recordings. Those figures cover speech recognition on Google’s dataset. The evaluation did not include muesli’s Mac conversion or the MedGemma cleanup step. [Google’s MedASR evaluation](https://huggingface.co/google/medasr#performance-and-evaluations)"
    },
    {
      "type": "paragraph",
      "text": "For clinicians evaluating dictation, the words that change meaning deserve their own tally. Count a missed negation or a wrong dose separately from a misplaced comma. Google calls for validation in each intended workflow and independent verification of the output. Start with a few de-identified passages from your specialty, use your usual microphone, and keep the reference text beside you. [Google’s intended use and limitations](https://huggingface.co/google/medasr#usage-and-limitations)"
    },
    {
      "type": "paragraph",
      "text": "[Download muesli for Mac](/download/)"
    }
  ],
  "modifiedDate": "2026-12-09"
};
