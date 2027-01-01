export const medasrPost = {
  "path": "/blog/medical-dictation-mac-medasr",
  "title": "Medical dictation on Mac with MedASR and MedGemma",
  "seoTitle": "Medical dictation on Mac with MedASR and MedGemma | muesli",
  "description": "Use MedASR for English medical dictation and MedGemma 2 E4B for cleanup on your Mac. Test each step against a sample report you know well.",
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
      "text": "There are three words in “No pleural effusion.” I’d be quite interested in how well a medical dictation model spells “effusion”. I’d be a lot more worried if it missed “no”."
    },
    {
      "type": "paragraph",
      "text": "You can check what happened at each step in muesli. Google’s [MedASR](https://huggingface.co/google/medasr) transcribes the audio. If you turn on cleanup, MedGemma 2 E4B removes fillers and applies spoken corrections. Both models work offline once you’ve downloaded them."
    },
    {
      "type": "paragraph",
      "text": "We converted MedASR to Core ML and published [the weights](https://huggingface.co/Muesli-HQ/medasr-coreml). You can use them for live dictation and for audio files through the CLI. [Handy](https://models.handy.computer/models/medasr/) also offers MedASR."
    },
    {
      "type": "heading",
      "text": "Check the transcript before and after cleanup"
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
      "text": "Try a sample in a blank note. Dictate “Small left pleural effusion. No pneumothorax.” Say “new paragraph” before the impression. Check the paragraph break, then check *left* and *no* in the finished draft."
    },
    {
      "type": "paragraph",
      "text": "To check recognition separately, try MedASR by itself on a de-identified recording of the same passage. Run `muesli-cli transcribe sample.wav --model medasr`. Compare both drafts with your reference and check whether cleanup changed any clinical wording. [CLI transcription guide](/docs/cli/transcribe/)"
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
      "text": "Keep a separate count of missed negations, wrong doses and changes in laterality. A word error rate alone won’t tell you which errors changed the meaning. Validate the workflow with de-identified examples from your specialty and independently verify every draft. [Google’s intended use and limitations](https://huggingface.co/google/medasr#usage-and-limitations)"
    },
    {
      "type": "paragraph",
      "text": "[Download muesli for Mac](/download/)"
    }
  ],
  "modifiedDate": "2027-01-01"
};
