// Articles and shared page/social metadata.
export const bodhanPosts = [
  {
    "path": "/blog/hinglish-indic-meeting-notes-mac",
    "title": "Hinglish and Indic language meeting notes on Mac with muesli",
    "description": "Set up Bodhan for a Hindi-English meeting on your Mac, then ask for notes in the language your team reads.",
    "date": "2026-09-24",
    "category": "Meeting Notes",
    "tags": [
      "Meeting Notes",
      "Model Guides",
      "Local AI"
    ],
    "readTime": "2 min read",
    "image": "/images/bodhan/udaipur-jagniwas-1767.jpg",
    "imageAlt": "Maharana Ari Singh and his courtiers at the Jagniwas Water Palace in Udaipur, painted in 1767",
    "artTitle": "Maharana Ari Singh with His Courtiers Being Entertained at the Jagniwas Water Palace",
    "artArtist": "Bhima, Kesu Ram, Bhopa, and Nathu",
    "artArtists": [
      "Bhima",
      "Kesu Ram",
      "Bhopa",
      "Nathu"
    ],
    "artDate": "1767",
    "artCollection": "The Metropolitan Museum of Art",
    "artSource": "https://www.metmuseum.org/art/collection/search/38007",
    "imageWidth": 1200,
    "imageHeight": 962,
    "blocks": [
      {
        "type": "paragraph",
        "text": "“Riya design update Thursday ko bhejegi.”"
      },
      {
        "type": "paragraph",
        "text": "Read that out loud as a statement."
      },
      {
        "type": "paragraph",
        "text": "Now ask “Riya design update Thursday ko bhejegi?” We haven’t changed a single word. But if I were Riya, I’d be quite interested in knowing which of the two made it into the minutes."
      },
      {
        "type": "paragraph",
        "text": "Here’s how we’d set up muesli to transcribe that call and check what actually got decided."
      },
      {
        "type": "heading",
        "text": "Record both sides of the call"
      },
      {
        "type": "paragraph",
        "text": "To run Bodhan, you’ll need an Apple Silicon Mac running macOS 15 or later."
      },
      {
        "type": "orderedList",
        "items": [
          "Open **Models** and download **Bodhan Flex** in INT8 or FP16. Start with Mixed output if you want Hindi in Devanagari and English terms in Latin letters. Choose Hindi or try automatic detection.",
          "In **Settings → Meetings**, check **Final transcript**. Select Bodhan here even if you use another model for live captions.",
          "Get everyone’s permission and record a short call. Ask the other person to say the line about Riya, then reply. Stop recording and check that you can find both voices in the transcript."
        ]
      },
      {
        "type": "paragraph",
        "text": "muesli records your microphone and computer audio. No bot joins the call. Bodhan produces the final transcript after you stop recording. [Meeting setup on Mac](https://muesli.works/meeting-notes/)"
      },
      {
        "type": "heading",
        "text": "Ask for the notes in English"
      },
      {
        "type": "paragraph",
        "text": "The person reading the minutes might want them in English even if the meeting was mostly in Hindi. That’s a choice you can make separately. Bodhan transcribes the call. Your summary model writes the notes."
      },
      {
        "type": "paragraph",
        "text": "Try this in a custom meeting template."
      },
      {
        "type": "quote",
        "text": "Write the notes in English. Keep product names and any direct quotes in their original language. For each decision, include the line where somebody agreed to it. If nobody took the task, leave it under open questions."
      },
      {
        "type": "paragraph",
        "text": "Go back to the part about Riya. Did she agree to Thursday? If the transcript leaves you guessing, ask her before circulating the notes. For notes in Hindi, change the first line of the template."
      },
      {
        "type": "heading",
        "text": "Where the transcript goes"
      },
      {
        "type": "paragraph",
        "text": "Bodhan runs on your Mac after setup. For local summaries choose a local Ollama model that handles the languages you speak. If you choose OpenAI, OpenRouter or a connected ChatGPT account, the provider receives the transcript text used for the summary."
      },
      {
        "type": "paragraph",
        "text": "You can export notes and transcripts as Markdown or PDF. A [coding agent with CLI access](https://muesli.works/docs/agents/) can also read a selected meeting and update the notes. A hosted agent may receive the text you share."
      },
      {
        "type": "paragraph",
        "text": "For other language combinations, [Bodhan AI](https://bodhan.ai/) lists 25 languages for [Core](https://huggingface.co/bodhan-ai/indic-transcribe-core) and 27 for [Flex](https://huggingface.co/bodhan-ai/indic-transcribe-flex), including all 22 scheduled languages of India. Their [research article](https://bodhan.ai/research/blogs/indic-transcribe) explains the difference."
      },
      {
        "type": "paragraph",
        "text": "[Download muesli](https://muesli.works/download/) · [Dictate a Hinglish message on Mac](https://muesli.works/blog/hinglish-dictation-mac/)"
      }
    ],
    "modifiedDate": "2027-01-01"
  },
  {
    "path": "/blog/hinglish-dictation-mac",
    "title": "How to dictate in Hinglish on your Mac",
    "description": "To dictate Hindi in English letters on your Mac, choose Romanized in Bodhan Flex. You can switch scripts without downloading another model.",
    "date": "2026-09-24",
    "category": "Model Guides",
    "tags": [
      "Model Guides",
      "Dictation",
      "Local AI"
    ],
    "readTime": "3 min read",
    "image": "/images/bodhan/taj-mahal-1880.jpg",
    "imageAlt": "A View of the Taj Mahal, an 1880 watercolor by Koodrutoollah",
    "artTitle": "A View of the Taj Mahal",
    "artSource": "https://www.metmuseum.org/art/collection/search/910558",
    "imageWidth": 1200,
    "imageHeight": 899,
    "blocks": [
      {
        "type": "paragraph",
        "text": "“Aaj design review hai.”"
      },
      {
        "type": "paragraph",
        "text": "Now if I dictate that and my Mac types “आज design review है”, has it made a mistake?"
      },
      {
        "type": "paragraph",
        "text": "It got every word right. And if I wanted to send the first version to somebody, I’d still have to type half the message myself."
      },
      {
        "type": "paragraph",
        "text": "That’s why we added a script picker to **Bodhan Flex**. It lets you decide which of those two messages lands in the text box."
      },
      {
        "type": "heading",
        "text": "To type Hinglish in English letters, choose Romanized"
      },
      {
        "type": "orderedList",
        "items": [
          "[Install muesli](/download/) on an Apple Silicon Mac running macOS 15 or later. Set up your microphone, dictation hotkey and paste permissions.",
          "Open **Models → Dictation → Bodhan Flex**. Download INT8 or FP16 and wait for the model to be ready.",
          "Choose **Romanized**. For a Hindi conversation with a few English words, start with **Hindi**. You can also try automatic language detection.",
          "Click in a draft, hold your dictation hotkey and say the line above. Release the key. Now switch to **Mixed** and say it again."
        ]
      },
      {
        "type": "paragraph",
        "text": "With **Romanized**, “aaj” stays “aaj”. If you wanted “today”, you’d have asked for a translation. **Mixed** keeps the Hindi in Devanagari and the English in Latin letters. **Native** uses the language’s own script."
      },
      {
        "type": "paragraph",
        "text": "If you can’t see the picker, check that you selected Flex. Bodhan Core writes in native script. [How the app selects an output mode](https://github.com/Muesli-HQ/muesli/blob/v0.8.5/native/MuesliNative/Sources/MuesliNativeApp/BodhanBackend.swift)"
      },
      {
        "type": "heading",
        "text": "A slightly better test than “Aaj design review hai”"
      },
      {
        "type": "paragraph",
        "text": "Try dictating a bug report. A missing “nahi” in the fourth example below would make for a very pleasant update for the engineering team. It would also be wrong."
      },
      {
        "type": "list",
        "items": [
          "Aaj design review ke baad updated mockup bhej dena.",
          "Neha ko Friday tak invoice bhejna hai.",
          "Is order mein 12 notebooks aur 3 pens hain.",
          "Login ho raha hai, lekin export button kaam nahi kar raha.",
          "Pehle Hindi mein explain karunga, then we can discuss the implementation."
        ]
      },
      {
        "type": "paragraph",
        "text": "These are examples to try yourself. Check the name, the quantities and that “nahi” before you worry about punctuation."
      },
      {
        "type": "heading",
        "text": "If the script changes after dictation"
      },
      {
        "type": "paragraph",
        "text": "Turn off optional cleanup and try the same sentence again. A second model can rewrite a perfectly good transcript. If that happens, you now know which setting to look at."
      },
      {
        "type": "paragraph",
        "text": "Bodhan runs locally for free after the download. We use a Core ML encoder and an MLX Swift decoder [on Apple Silicon](https://muesli.works/blog/bodhan-coreml-mlx-apple-silicon/). A hosted cleanup or summary provider can receive your text and may charge for it."
      },
      {
        "type": "heading",
        "text": "What about other Indian languages?"
      },
      {
        "type": "paragraph",
        "text": "[Bodhan AI](https://bodhan.ai/) covers India’s 22 scheduled languages with both models. [Core](https://huggingface.co/bodhan-ai/indic-transcribe-core) supports 25 languages in all and [Flex](https://huggingface.co/bodhan-ai/indic-transcribe-flex) supports 27. See their [Indic-Transcribe research](https://bodhan.ai/research/blogs/indic-transcribe) and our [Bodhan release notes](https://muesli.works/blog/bodhan-indic-transcription-mac/) for the breakdown."
      },
      {
        "type": "paragraph",
        "text": "For Tamil, Bengali, Telugu and other languages, use the [Indian language setup guide](https://muesli.works/blog/indian-language-dictation-mac/). For a call with several speakers, set up [meeting transcription](https://muesli.works/meeting-notes/) and try our [Hinglish meeting example](https://muesli.works/blog/hinglish-indic-meeting-notes-mac/)."
      },
      {
        "type": "paragraph",
        "text": "[Download muesli for Mac](https://muesli.works/download/)"
      }
    ],
    "artArtist": "Koodrutoollah",
    "artDate": "1880",
    "artCollection": "The Metropolitan Museum of Art",
    "seoTitle": "Hinglish Dictation on Mac: Hindi-English Voice Typing | muesli",
    "modifiedDate": "2027-01-01"
  },
  {
    "path": "/blog/bodhan-indic-transcription-mac",
    "title": "Bodhan brings 22 Indian languages to muesli on Mac",
    "description": "Bodhan Core and Flex run locally on Apple Silicon Macs with macOS 15 or later. Both cover all 22 scheduled languages of India.",
    "date": "2026-09-23",
    "category": "Model Guides",
    "tags": [
      "Model Guides",
      "Dictation",
      "Local AI"
    ],
    "readTime": "2 min read",
    "image": "/images/bodhan/damayanti.jpg",
    "imageAlt": "Hamsa Damayanti by Raja Ravi Varma",
    "artTitle": "Hamsa Damayanti",
    "artSource": "https://commons.wikimedia.org/wiki/File:Ravi_Varma-Princess_Damayanthi_talking_with_Royal_Swan_about_Nala.jpg",
    "imageWidth": 2448,
    "imageHeight": 4256,
    "blocks": [
      {
        "type": "paragraph",
        "text": "You can support Tamil, support English, and still have trouble with the two of them in the same sentence."
      },
      {
        "type": "paragraph",
        "text": "Take “இந்த PR merge ஆயிடுச்சா?” You can write the whole thing in Tamil script. I’d much rather see “PR” as it is. Somebody else might want to type the entire question in Latin letters."
      },
      {
        "type": "paragraph",
        "text": "We brought [Bodhan Core](https://huggingface.co/bodhan-ai/indic-transcribe-core) and [Bodhan Flex](https://huggingface.co/bodhan-ai/indic-transcribe-flex) to muesli for local dictation and meeting transcription on Apple Silicon."
      },
      {
        "type": "heading",
        "text": "Which model should you download?"
      },
      {
        "type": "paragraph",
        "text": "Core writes in the language’s native script. Flex can keep English terms in Latin letters alongside the Indian script and format spoken numbers."
      },
      {
        "type": "paragraph",
        "text": "With Flex you can [choose Native, Mixed or Romanized](/blog/hinglish-dictation-mac/). If you prefer “Indha PR merge aayiducha?”, choose Romanized. You can switch scripts without downloading the weights again. [Bodhan backend](https://github.com/Muesli-HQ/muesli/blob/main/native/MuesliNative/Sources/MuesliNativeApp/BodhanBackend.swift)"
      },
      {
        "type": "paragraph",
        "text": "On macOS 15 or later, open **Models**, choose Core or Flex and download FP16 or INT8. Select your language or use automatic detection. Once the model is ready, try dictating a message you’d send to a colleague."
      },
      {
        "type": "heading",
        "text": "Which languages does Bodhan support?"
      },
      {
        "type": "paragraph",
        "text": "The shared coverage includes Assamese, Bengali, Bodo, Dogri, Gujarati, Hindi, Kannada, Kashmiri, Konkani, Maithili, Malayalam, Manipuri, Marathi, Nepali, Odia, Punjabi, Sanskrit, Santali, Sindhi, Tamil, Telugu, and Urdu. English, Bhojpuri, and Bhili bring Core's total to 25. Flex additionally includes Chhattisgarhi and Haryanvi. [Bodhan Core model card](https://huggingface.co/bodhan-ai/indic-transcribe-core), [Bodhan Flex model card](https://huggingface.co/bodhan-ai/indic-transcribe-flex)"
      },
      {
        "type": "heading",
        "text": "What runs on the Mac?"
      },
      {
        "type": "paragraph",
        "text": "We ported the encoder to Core ML and the decoder to MLX Swift. After setup, speech recognition runs on your Mac. The [original implementation](https://github.com/Muesli-HQ/muesli/blob/v0.8.4/native/MuesliNative/Sources/MuesliNativeApp/BodhanCoreML.swift) and our [porting notes](/blog/bodhan-coreml-mlx-apple-silicon/) cover the details."
      },
      {
        "type": "paragraph",
        "text": "If you turn on cleanup or meeting summaries, check which model you’ve selected for each. A hosted provider can receive the text it processes."
      },
      {
        "type": "paragraph",
        "text": "[Download muesli](https://muesli.works/download/) or learn how [on-device dictation](https://muesli.works/on-device-dictation/) works."
      }
    ],
    "modifiedDate": "2027-01-01"
  },
  {
    "path": "/blog/indian-language-dictation-mac",
    "title": "How to dictate in Hindi, Tamil, and other Indian languages on Mac",
    "description": "Dictate a message in Hindi, Tamil, Telugu or another Indian language with Bodhan. Here’s how to pick a model and set it up on an Apple Silicon Mac.",
    "date": "2026-09-23",
    "category": "Model Guides",
    "tags": [
      "Model Guides",
      "Dictation",
      "Local AI"
    ],
    "readTime": "2 min read",
    "image": "/images/bodhan/jatayu-vadham.jpg",
    "imageAlt": "Ravana attacking Jatayu in Jatayu Vadham by Raja Ravi Varma",
    "artTitle": "Jatayu Vadham",
    "artSource": "https://commons.wikimedia.org/wiki/File:Raja_Ravi_Varma,_Jatayu_vadha,_1906.jpg",
    "imageWidth": 2605,
    "imageHeight": 3640,
    "blocks": [
      {
        "type": "paragraph",
        "text": "Before you download a model, open the last message you sent a friend in Tamil or Hindi. How much of it did you actually type in Tamil or Hindi script?"
      },
      {
        "type": "paragraph",
        "text": "That’s the first thing I’d look at when choosing between Bodhan Core and Flex. You could of course download both, but at 2.46 GB apiece for FP16 I’d rather make that decision before the download."
      },
      {
        "type": "paragraph",
        "text": "[Install muesli](/download/) on an Apple Silicon Mac running macOS 15 or later."
      },
      {
        "type": "heading",
        "text": "1. Pick the script you write in"
      },
      {
        "type": "paragraph",
        "text": "Open **Models**. Choose [Bodhan Core](https://huggingface.co/bodhan-ai/indic-transcribe-core) for native script. Choose [Bodhan Flex](https://huggingface.co/bodhan-ai/indic-transcribe-flex) if you’d like to keep English words in Latin letters with **Mixed**, or write the whole message in Latin letters with **Romanized**. Flex can also write in native script."
      },
      {
        "type": "paragraph",
        "text": "For example, if you’d type “நாளைக்கு meeting எத்தனை மணிக்கு?”, try Mixed. If you’d type “Naalaikku meeting ethana manikku?”, try Romanized. Both ask what time tomorrow’s meeting is."
      },
      {
        "type": "heading",
        "text": "2. Download the weights"
      },
      {
        "type": "paragraph",
        "text": "Choose INT8 (about 1.27 GB) or FP16 (about 2.46 GB). Leave extra disk space for compilation. Those numbers tell you how much you’ll download. Your Mac also needs memory to run the model. [Model sizes](https://github.com/Muesli-HQ/muesli/blob/v0.8.4/README.md)"
      },
      {
        "type": "paragraph",
        "text": "Select the language you’ll speak and let muesli finish preparing the model. If you switch between languages, try automatic detection as well."
      },
      {
        "type": "heading",
        "text": "3. Dictate the message"
      },
      {
        "type": "paragraph",
        "text": "Click in a draft, hold your dictation hotkey and say the message in your usual voice. Release the key and compare the result with the one you sent."
      },
      {
        "type": "paragraph",
        "text": "If “meeting” came out in Tamil script, check the [output setting](https://github.com/Muesli-HQ/muesli/blob/v0.8.5/README.md) on Flex. If the time changed from 10 to 2, switching scripts won’t help. Correct the time before you send it."
      },
      {
        "type": "paragraph",
        "text": "If the same word keeps going wrong, a short example you’re comfortable sharing helps us reproduce it. Tell us the language, the model and what you expected to see."
      },
      {
        "type": "heading",
        "text": "What about meetings?"
      },
      {
        "type": "paragraph",
        "text": "Try a short call with permission. Check that the transcript includes your microphone and the other person’s audio, particularly where you interrupted one another. The [Hinglish meeting guide](/blog/hinglish-indic-meeting-notes-mac/) has a sample call you can try."
      },
      {
        "type": "paragraph",
        "text": "To get started, [download muesli](https://muesli.works/download/) or see the [meeting setup guide](https://muesli.works/meeting-notes/)."
      }
    ],
    "modifiedDate": "2027-01-01"
  },
  {
    "path": "/blog/bodhan-coreml-mlx-apple-silicon",
    "title": "Running Bodhan on Apple Silicon with CoreML and MLX Swift",
    "description": "Bodhan’s INT8 weights take up about 1.27 GB. Why does the model need more memory to transcribe a recording? A look inside our Core ML and MLX Swift port.",
    "date": "2026-09-23",
    "category": "Model Guides",
    "tags": [
      "Model Guides",
      "Dictation",
      "Local AI"
    ],
    "readTime": "2 min read",
    "image": "/images/bodhan/saraswati.jpg",
    "imageAlt": "Saraswati by Raja Ravi Varma",
    "artTitle": "Saraswati",
    "artSource": "https://commons.wikimedia.org/wiki/File:Saraswati.jpg",
    "imageWidth": 925,
    "imageHeight": 1496,
    "blocks": [
      {
        "type": "paragraph",
        "text": "The INT8 download says 1.27 GB. Open Activity Monitor while Bodhan is transcribing a recording and you’ll wonder where on earth we got that figure from."
      },
      {
        "type": "paragraph",
        "text": "We added up the encoder and decoder weights. Once you start speaking, those are only part of what has to fit in memory."
      },
      {
        "type": "heading",
        "text": "What happens when you dictate"
      },
      {
        "type": "paragraph",
        "text": "We split Bodhan across two runtimes. A [Core ML encoder](https://github.com/Muesli-HQ/muesli/blob/v0.8.4/native/MuesliNative/Sources/MuesliNativeApp/BodhanCoreML.swift) processes the audio. An [MLX Swift decoder](https://github.com/Muesli-HQ/muesli/blob/v0.8.4/native/MuesliNative/Sources/MuesliNativeApp/BodhanMLXDecoder.swift) uses that output and the text it has written so far to work out what comes next."
      },
      {
        "type": "paragraph",
        "text": "Both [Core](https://huggingface.co/Muesli-HQ/indic-transcribe-core-coreml) and [Flex](https://huggingface.co/Muesli-HQ/indic-transcribe-flex-coreml) use this setup on Apple Silicon with macOS 15 or later. Pick either model in **Models** and muesli prepares the files before the first dictation."
      },
      {
        "type": "heading",
        "text": "What actually gets smaller with INT8?"
      },
      {
        "type": "paragraph",
        "text": "Moving from FP16 to INT8 takes the weights from roughly 2.46 GB to 1.27 GB. We quantize the weights in both halves of the model. The intermediate values (activations) and the decoder’s cache of earlier keys and values stay in floating point."
      },
      {
        "type": "paragraph",
        "text": "That cache is how the decoder can refer back to what it has already processed. Halving the download size won’t necessarily halve memory use. The two downloads are independent, so you can remove the one you’re done testing. [Model storage](https://github.com/Muesli-HQ/muesli/blob/v0.8.4/native/MuesliNative/Sources/MuesliNativeApp/BodhanModelStore.swift) · [Precision options](https://github.com/Muesli-HQ/muesli/blob/v0.8.4/README.md)"
      },
      {
        "type": "heading",
        "text": "Where does the encoder run?"
      },
      {
        "type": "paragraph",
        "text": "Our [Core ML configuration](https://github.com/Muesli-HQ/muesli/blob/v0.8.4/native/MuesliNative/Sources/MuesliNativeApp/BodhanCoreML.swift) defaults to CPU and GPU. Core ML decides where to run the work within those limits. Seeing “Core ML” in the model name tells you very little about Neural Engine usage."
      },
      {
        "type": "paragraph",
        "text": "For [longer recordings](https://github.com/Muesli-HQ/muesli/blob/v0.8.4/native/MuesliNative/Sources/MuesliNativeApp/BodhanBackend.swift) we overlap chunks of audio and merge the text. Say the overlap contains “Friday at four”. If the transcript says “Friday at four Friday at four”, the model may well have heard you correctly both times. The place to check first is the join."
      },
      {
        "type": "heading",
        "text": "What we’d measure on your Mac"
      },
      {
        "type": "paragraph",
        "text": "[Bodhan’s model card](https://huggingface.co/bodhan-ai/indic-transcribe-core) reports a Voice of India average of 8.7 for Core and 11.3 for Flex using orthographically informed word error rate (OIWER). Those are upstream scores. They don’t tell you how much accuracy you give up, if any, by choosing INT8 on your Mac."
      },
      {
        "type": "paragraph",
        "text": "For that, run the same recording through both precisions of the same model. Compare the transcripts with what you said. Time preparation separately from transcription, and include the chip, memory and clip length if you share your numbers."
      },
      {
        "type": "paragraph",
        "text": "[Try Bodhan in muesli](https://muesli.works/download/) or inspect the [original implementation](https://github.com/Muesli-HQ/muesli/tree/v0.8.4)."
      }
    ],
    "modifiedDate": "2027-01-01"
  }
];
