export const dictationEngineeringPosts = [
  {
    "path": "/blog/one-pass-dictation-mac",
    "title": "How we fine-tuned a speech model for one-pass dictation on Mac",
    "seoTitle": "One-pass dictation on Mac with muesli Pro and Lite | muesli",
    "description": "How we fine-tuned LFM3-Audio to transcribe speech and apply edits in one pass, then tested muesli Pro and Lite against 11 local speech models.",
    "date": "2026-12-20",
    "category": "Model Guides",
    "tags": [
      "Dictation",
      "Local AI",
      "Model Guides"
    ],
    "readTime": "3 min read",
    "image": "/images/og/one-pass-dictation-mac.jpg",
    "imageAlt": "A blue and brass microphone overlooks a coastal town. One-pass dictation. How we trained muesli Pro and Lite.",
    "imageWidth": 1200,
    "imageHeight": 630,
    "imageBanner": true,
    "series": "Building muesli dictation",
    "blocks": [
      {
        "type": "paragraph",
        "text": "An early build of muesli got the first sentence exactly right. Then it deleted the other 84 words."
      },
      {
        "type": "paragraph",
        "text": "The recording started with “Put the sampling note in the summary.” The speaker went on for half a minute about field interviews, a map and some footnotes. Then came the edit."
      },
      {
        "type": "quote",
        "text": "On second thought, put the sampling note in the appendix."
      },
      {
        "type": "paragraph",
        "text": "Our 4-bit model returned “Put the sampling note in the appendix.” End of document."
      },
      {
        "type": "paragraph",
        "text": "We kept that recording in our test suite. It captures what we wanted from muesli Pro and Lite. You should be able to change your mind halfway through a dictation and trust that the rest of the paragraph will survive."
      },
      {
        "type": "heading",
        "text": "Teaching one model to listen and edit"
      },
      {
        "type": "paragraph",
        "text": "Our usual setup ran speech recognition first. A second model read the transcript, applied corrections and formatted the text. We wanted to go straight from audio to the words you’d paste."
      },
      {
        "type": "paragraph",
        "text": "We started with Liquid AI’s [LFM3-Audio-2B](https://huggingface.co/LiquidAI/LFM3-Audio-2B). We kept its audio encoder and the layer connecting it to the text decoder frozen. We fine-tuned the decoder using rank-32 LoRA, which let us adjust about 33 million parameters."
      },
      {
        "type": "paragraph",
        "text": "The part of our custom dataset that mattered most for that disappearing paragraph was a set of long dictations with edits aimed at one specific phrase. We gave those examples twice the weight of ordinary recordings. We also mixed in 4,300 text examples per training pass so the decoder kept practicing how to lay out an email or fix a number."
      },
      {
        "type": "paragraph",
        "text": "After three passes, we exported the same fine-tune at two precisions. Pro uses 8-bit weights. Lite uses 4-bit weights. Both returned all 91 words on the sampling note test. Lite even picked a side on “neighbourhoods.” It went with the American spelling."
      },
      {
        "type": "heading",
        "text": "How often did we get the edit right?"
      },
      {
        "type": "paragraph",
        "text": "We tested six recordings with a late correction and six controls where the original wording should stand. A pass required the right decision and at least 90% of the surrounding words in order. **Pro passed all 12.** Lite passed four of the six corrections and five of the six controls."
      },
      {
        "type": "paragraph",
        "text": "We paired 11 other local speech models with our standalone cleanup model, which we fine-tuned from [LFM3-1.7B](https://huggingface.co/LiquidAI/LFM3-1.7B). Here’s how three familiar options compared on 151 English dictations from Voice Arena. We scored each result against the text the speaker intended to write. A lower word error rate means fewer words to add, remove or replace."
      },
      {
        "type": "table",
        "caption": "Intended word error rate on 151 Voice Arena dictations",
        "columns": [
          "Setup",
          "Intended word error rate"
        ],
        "rows": [
          [
            "muesli Pro",
            "4.29%"
          ],
          [
            "Parakeet Unified + muesli cleanup",
            "4.71%"
          ],
          [
            "Whisper Large Turbo + muesli cleanup",
            "4.79%"
          ],
          [
            "muesli Lite",
            "4.80%"
          ],
          [
            "Apple SpeechAnalyzer + muesli cleanup",
            "6.91%"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "These are our MLX results on the [Voice Arena public split](https://voicearena.com/dictation-bench). Across our broader 558-clip replay, both versions produced text for every recording. For passages of 15 words or more, we flagged any output shorter than 65% of the expected length. Both models cleared that check every time."
      },
      {
        "type": "paragraph",
        "text": "For a long email where you tend to double back, we’d pick Pro. For quick replies, Lite has a good argument. In a separate timing test, we alternated which model ran first. Lite finished sooner on all 24 clips, with a median decode time of 643 ms against Pro’s 1,205 ms."
      },
      {
        "type": "paragraph",
        "text": "Try changing the opening line of your next [dictation on Mac](/on-device-dictation). We’ve published both decoders on Hugging Face. [muesli Pro](https://huggingface.co/Muesli-HQ/muesli-pro-asr-v1-mlx-8bit) · [muesli Lite](https://huggingface.co/Muesli-HQ/muesli-lite-asr-v1-mlx-4bit)"
      }
    ]
  },
  {
    "path": "/blog/dictation-cleanup-models",
    "title": "How we trained muesli to format dictated emails, lists and corrections",
    "seoTitle": "How muesli formats dictated emails, lists and corrections | muesli",
    "description": "When should three items become a list? See the transcripts we used to test our cleanup models and how often they matched the intended formatting.",
    "date": "2026-12-20",
    "category": "Model Guides",
    "tags": [
      "Dictation",
      "Local AI",
      "Model Guides"
    ],
    "readTime": "3 min read",
    "image": "/images/og/dictation-cleanup-models.jpg",
    "imageAlt": "A green typewriter by an open window above a hillside town. Dictation cleanup. Teaching muesli to format emails and lists.",
    "imageWidth": 1200,
    "imageHeight": 630,
    "imageBanner": true,
    "series": "Building muesli dictation",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Would you turn this into a bulleted list?"
      },
      {
        "type": "quote",
        "text": "Hey, can you bring the insurance quote, proof of income, and my checkbook?"
      },
      {
        "type": "paragraph",
        "text": "We’d send it as one sentence. But give us three repairs to jot down for the flat and we’d like a checklist. Getting a small model to make that call took more work than getting it to drop an “um.”"
      },
      {
        "type": "heading",
        "text": "What counts as a list?"
      },
      {
        "type": "paragraph",
        "text": "We built a custom dataset of rough transcripts paired with the text we wanted at the cursor. For every example where we wanted bullets, we had to think about what would make us keep the same words in a sentence."
      },
      {
        "type": "paragraph",
        "text": "Here’s an actual input from our held-out set."
      },
      {
        "type": "quote",
        "text": "I think the flat needs new smoke alms, gutter repairs, and a locksmith."
      },
      {
        "type": "paragraph",
        "text": "Our earlier cleanup model fixed “smoke alms” and kept everything on one line. After fine-tuning, the same 0.8B model returned this."
      },
      {
        "type": "quote",
        "text": "I think the flat needs:",
        "items": [
          "New smoke alarms",
          "Gutter repairs",
          "A locksmith"
        ]
      },
      {
        "type": "paragraph",
        "text": "The insurance quote example went through that same model. It removed a repeated “my” and a trailing “you know,” then left the three items in the sentence."
      },
      {
        "type": "heading",
        "text": "Where an edit should stop"
      },
      {
        "type": "paragraph",
        "text": "One of our tests starts with a request to delete something."
      },
      {
        "type": "quote",
        "text": "Okay so yes delete the the export, no, keep it and add a retention flag."
      },
      {
        "type": "paragraph",
        "text": "Here’s what the model pasted."
      },
      {
        "type": "quote",
        "text": "Okay so keep the export and add a retention flag."
      },
      {
        "type": "paragraph",
        "text": "We deliberately kept “Okay so.” You can hear how the person talks. We wanted the model to pick up the change of plan and leave that voice alone."
      },
      {
        "type": "paragraph",
        "text": "Email has its own rules. If you say “Hi Anke,” the body starts after a blank line. If you finish without signing off, muesli has no business adding “Best regards.”"
      },
      {
        "type": "heading",
        "text": "Did the new training recipe work?"
      },
      {
        "type": "paragraph",
        "text": "We used the same recipe to fine-tune [Qwen3.5-0.8B](https://huggingface.co/Qwen/Qwen3.5-0.8B), [Qwen3.5-2B](https://huggingface.co/Qwen/Qwen3.5-2B) and [LFM3-1.7B](https://huggingface.co/LiquidAI/LFM3-1.7B). We tested their 8-bit versions on an Apple M5 with 258 held-out transcripts. We counted exact matches because a missing paragraph break can cost you a trip back to the keyboard even when every word is right."
      },
      {
        "type": "table",
        "caption": "Cleanup results on 258 held-out transcripts using an Apple M5",
        "columns": [
          "Cleanup model",
          "Exact match",
          "Word error rate",
          "Median time"
        ],
        "rows": [
          [
            "Earlier Qwen 0.8B",
            "17.8%",
            "4.00%",
            "0.71 s"
          ],
          [
            "Fine-tuned Qwen 0.8B",
            "46.1%",
            "1.21%",
            "0.67 s"
          ],
          [
            "Fine-tuned Qwen 2B",
            "45.3%",
            "1.01%",
            "1.46 s"
          ],
          [
            "Fine-tuned LFM3 1.7B",
            "47.7%",
            "1.02%",
            "1.04 s"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The smallest model went from **46 to 119 exact matches**. On the 28 email examples alone, it went from two to 14. That’s the result we care about when you’re halfway out the door, dictating a reply you’d like to send as soon as you lift your finger."
      },
      {
        "type": "paragraph",
        "text": "Our reference text reflects our own formatting choices. If you’re trying the models, give them a shopping list and a message asking someone to pick up the same groceries. See which one gets bullets."
      },
      {
        "type": "paragraph",
        "text": "[Download the cleanup models on Hugging Face](https://huggingface.co/collections/Muesli-HQ/muesli-cleanup-models-blend-v15-6b093bebd62742b964dec28b) · [Try dictation in muesli](/on-device-dictation)"
      }
    ]
  },
  {
    "path": "/blog/metal-4-dictation-apple-silicon",
    "title": "How Metal 4 cut peak memory by 80% for muesli Pro on Apple Silicon",
    "seoTitle": "Metal 4 for Mac dictation with 80% less peak memory | muesli",
    "description": "We wrote a native Metal 4 decoder for Apple Silicon. On an M5, muesli Pro’s peak memory fell from 2,502 MB to 505 MB. Here’s how Lite fared on speed.",
    "date": "2026-12-20",
    "category": "Model Guides",
    "tags": [
      "Dictation",
      "Local AI",
      "Model Guides"
    ],
    "readTime": "3 min read",
    "image": "/images/og/metal-4-dictation-apple-silicon.jpg",
    "imageAlt": "A train crosses an alpine lake beside a blue processor. Metal 4 on Mac. 80% less peak memory for muesli Pro.",
    "imageWidth": 1200,
    "imageHeight": 630,
    "imageBanner": true,
    "series": "Building muesli dictation",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We got a 30-second dictation down to just under a second of processing time. Then we turned to the memory bill. If you’re running a browser, a video call and an editor, how much room does that leave for dictation?"
      },
      {
        "type": "paragraph",
        "text": "On our test Mac, muesli Pro peaked at **2,502 MB** in the MLX benchmark. Our native Metal 4 decoder brought that down to **505 MB**. The biggest speed gain went to muesli Lite."
      },
      {
        "type": "heading",
        "text": "First we fixed the wait after launch"
      },
      {
        "type": "paragraph",
        "text": "We’d warm up the dictation model when muesli opened. Then the app would preload a meeting model and evict the dictation model we’d just warmed up. You paid the loading cost again the first time you let go of the hotkey."
      },
      {
        "type": "paragraph",
        "text": "We fixed that, removed a duplicate copy of the audio encoder weights and cached the instructions that stay the same between dictations. In a live development build, the wait after the first dictation fell from 3.44 seconds to 0.76 seconds. All of that happened while we were still using MLX. [MLX performance changes](https://github.com/Muesli-HQ/muesli/pull/835)"
      },
      {
        "type": "heading",
        "text": "Eight steps at a time"
      },
      {
        "type": "paragraph",
        "text": "We built Pro and Lite on Liquid AI’s [LFM3-Audio-2B](https://huggingface.co/LiquidAI/LFM3-Audio-2B). Both use a Core ML encoder to turn audio into a sequence the decoder can read. The decoder then writes the text a piece at a time. Each piece depends on the one before it."
      },
      {
        "type": "paragraph",
        "text": "With Metal 4, we could decide how often the GPU had to check back with the CPU. We grouped eight decoding steps together and kept the intermediate results on the GPU. We also mapped the weights directly from disk so the decoder could use them without making a second full copy."
      },
      {
        "type": "paragraph",
        "text": "We wrote separate GPU kernels for Pro’s 8-bit weights and Lite’s 4-bit weights. Then we ran both versions against the same recordings. [Metal 4 implementation](https://github.com/Muesli-HQ/muesli/pull/851)"
      },
      {
        "type": "heading",
        "text": "What changed on an Apple M5"
      },
      {
        "type": "paragraph",
        "text": "We tested 191 English clips on macOS 26.6.2. The times below are median processing times for each set. The memory figures are peak measurements from the model benchmark."
      },
      {
        "type": "table",
        "caption": "Peak memory and median processing time on an Apple M5",
        "columns": [
          "Measurement",
          "MLX",
          "Metal 4"
        ],
        "rows": [
          [
            "Pro peak memory",
            "2,502 MB",
            "505 MB"
          ],
          [
            "Lite peak memory",
            "About 1,700 MB",
            "582 MB"
          ],
          [
            "Pro, 40 internal clips",
            "0.96 s",
            "0.75 s"
          ],
          [
            "Pro, 151 Voice Arena clips",
            "0.76 s",
            "0.97 s"
          ],
          [
            "Lite, 40 internal clips",
            "0.83 s",
            "0.48 s"
          ],
          [
            "Lite, 151 Voice Arena clips",
            "1.04 s",
            "0.59 s"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Lite saved nearly half a second on the [Voice Arena recordings](https://voicearena.com/dictation-bench). Pro took 210 ms longer on that set. We kept the result in the table because it changes which model we’d pick for rapid-fire replies."
      },
      {
        "type": "paragraph",
        "text": "We checked the words too. On Voice Arena, Pro’s intended word error rate went from 4.29% to 4.38%. Lite’s went from 4.80% to 4.86%."
      },
      {
        "type": "heading",
        "text": "The dictation that broke our first build"
      },
      {
        "type": "paragraph",
        "text": "A 37-second recording came back empty. With screen context enabled, the audio and prompt together needed 1,497 tokens. We’d allowed 1,024."
      },
      {
        "type": "paragraph",
        "text": "We now process the input in chunks of 512 tokens and let the decoder grow its working space as needed, up to 8,192 tokens. We reserve room for the audio before adding optional screen context. We replayed the same recording with even more context and got all 475 characters back."
      },
      {
        "type": "paragraph",
        "text": "If you already have the MLX models on macOS 26 or later, you can choose **Update** in Models when the Metal upgrade appears. Your existing download keeps working offline until you switch. [How model updates work](https://github.com/Muesli-HQ/muesli/pull/852)"
      }
    ]
  }
];
