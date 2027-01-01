export const dictationEngineeringPosts = [
  {
    "path": "/blog/one-pass-dictation-mac",
    "title": "How we fine-tuned a speech model for one-pass dictation on Mac",
    "seoTitle": "One-pass dictation on Mac with muesli Pro and Lite | muesli",
    "description": "We fine-tuned LFM3-Audio to handle spoken corrections in one pass. One particularly expensive edit cost us 84 words.",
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
        "text": "We gave an early version of muesli a 91-word dictation. We wanted it to change one word."
      },
      {
        "type": "paragraph",
        "text": "It started with “Put the sampling note in the summary.” The speaker spent the next half a minute talking about field interviews, a map and some footnotes, and then said this."
      },
      {
        "type": "quote",
        "text": "On second thought, put the sampling note in the appendix."
      },
      {
        "type": "paragraph",
        "text": "Our 4-bit model duly obliged. “Put the sampling note in the appendix.”"
      },
      {
        "type": "paragraph",
        "text": "Where did the other 84 words go?"
      },
      {
        "type": "heading",
        "text": "How do you teach a model to leave the rest alone?"
      },
      {
        "type": "paragraph",
        "text": "We kept that recording in our test suite. In our usual setup we could inspect the raw transcript and see what the second model had changed during cleanup. With one-pass dictation we were asking a single model to listen, make the edit and give us the finished paragraph."
      },
      {
        "type": "paragraph",
        "text": "We started with Liquid AI’s [LFM3-Audio-2B](https://huggingface.co/LiquidAI/LFM3-Audio-2B). We kept its audio encoder and the layer connecting it to the text decoder frozen. We fine-tuned the decoder using rank-32 LoRA, which let us adjust about 33 million parameters."
      },
      {
        "type": "paragraph",
        "text": "For our custom dataset we put together long dictations where the speaker went back and corrected one specific phrase. We gave those recordings twice the weight of ordinary dictations. We also mixed in 4,300 text examples per pass so the decoder kept practising how to lay out an email or correct a number."
      },
      {
        "type": "paragraph",
        "text": "Three passes later we exported the same fine-tune twice. Pro got the 8-bit decoder and Lite got the 4-bit one. We went back to the sampling note. **Both returned all 91 words.** Lite did take the liberty of changing “neighbourhoods” to “neighborhoods”."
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
        "text": "So why bother with Lite? We timed both on the same 24 clips and alternated which one went first. Lite finished sooner all 24 times. Median decode time was 643 ms for Lite and 1,205 ms for Pro. For a quick reply I’d pick Lite. For the sort of email where I’m still editing the first paragraph halfway through the third, I’d pick Pro."
      },
      {
        "type": "paragraph",
        "text": "Try changing the opening line of your next [dictation on Mac](/on-device-dictation). We’ve published both decoders on Hugging Face. [muesli Pro](https://huggingface.co/Muesli-HQ/muesli-pro-asr-v1-mlx-8bit) · [muesli Lite](https://huggingface.co/Muesli-HQ/muesli-lite-asr-v1-mlx-4bit)"
      }
    ],
    "modifiedDate": "2027-01-01"
  },
  {
    "path": "/blog/dictation-cleanup-models",
    "title": "How we trained muesli to format dictated emails, lists and corrections",
    "seoTitle": "How muesli formats dictated emails, lists and corrections | muesli",
    "description": "We fine-tuned three models to clean up dictation on a Mac. Getting a small model to leave a sentence alone took a surprising amount of work.",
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
        "text": "I’d be very surprised to receive that message with three bullet points. And yet if I were making a note of three things to fix in the flat, I’d be quite annoyed if I had to go back and add the bullets myself."
      },
      {
        "type": "heading",
        "text": "What counts as a list?"
      },
      {
        "type": "paragraph",
        "text": "So much for counting the items. Both sentences have three. So when we built our custom dataset, we paired each rough transcript with the text we’d actually want pasted into the app."
      },
      {
        "type": "paragraph",
        "text": "Take this one from our test set."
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
        "text": "How much of this would you delete?"
      },
      {
        "type": "quote",
        "text": "Okay so yes delete the the export, no, keep it and add a retention flag."
      },
      {
        "type": "paragraph",
        "text": "This is what came back."
      },
      {
        "type": "quote",
        "text": "Okay so keep the export and add a retention flag."
      },
      {
        "type": "paragraph",
        "text": "We left “Okay so” in our reference answer on purpose. If that’s how you start a sentence, why should a dictation app have an opinion on it?"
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
        "text": "The smallest model went from **46 to 119 exact matches**. On the 28 emails alone it went from two to 14. A sevenfold improvement, which sounds quite impressive until you realise we still had to edit half the emails to match our own answers."
      },
      {
        "type": "paragraph",
        "text": "Of course, we wrote the answers too. If you want to see whether you agree with us, dictate a shopping list. Then ask somebody to pick up the very same groceries over WhatsApp. See which one gets bullets."
      },
      {
        "type": "paragraph",
        "text": "[Download the cleanup models on Hugging Face](https://huggingface.co/collections/Muesli-HQ/muesli-cleanup-models-blend-v15-6b093bebd62742b964dec28b) · [Try dictation in muesli](/on-device-dictation)"
      }
    ],
    "modifiedDate": "2027-01-01"
  },
  {
    "path": "/blog/metal-4-dictation-apple-silicon",
    "title": "How Metal 4 cut peak memory by 80% for muesli Pro on Apple Silicon",
    "seoTitle": "Metal 4 for Mac dictation with 80% less peak memory | muesli",
    "description": "On an M5 we brought muesli Pro’s peak memory down from 2,502 MB to 505 MB. On one set of recordings we also made Pro slower.",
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
        "text": "We had a fairly elaborate way of making you wait for your first dictation. We’d load the model in advance so you wouldn’t have to wait for it, and then promptly throw it out of memory."
      },
      {
        "type": "paragraph",
        "text": "Preloading the meeting model evicted the dictation model we’d just warmed up. So when you let go of the hotkey, your Mac had to load the same model all over again."
      },
      {
        "type": "heading",
        "text": "What we fixed in MLX"
      },
      {
        "type": "paragraph",
        "text": "We stopped the meeting model from evicting the dictation model, removed a duplicate copy of the audio encoder weights and cached the instructions that stay the same between dictations. In a live development build, the wait after the first dictation fell from 3.44 seconds to 0.76 seconds. [MLX performance changes](https://github.com/Muesli-HQ/muesli/pull/835)"
      },
      {
        "type": "paragraph",
        "text": "We could process a 30-second dictation in just under a second. But muesli Pro still peaked at **2,502 MB** in our MLX benchmark. That’s quite a bit of memory for an app sitting in your menu bar."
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
        "text": "On the 151 [Voice Arena recordings](https://voicearena.com/dictation-bench), Lite saved 450 ms. Pro took 210 ms longer. If we’d only run our 40 internal clips, we’d have told you both models got faster. And we’d have been wrong."
      },
      {
        "type": "paragraph",
        "text": "Pro’s peak memory fell to **505 MB**, about a fifth of what it used in MLX. On Voice Arena its intended word error rate went from 4.29% to 4.38%. Lite went from 4.80% to 4.86%."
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
    ],
    "modifiedDate": "2027-01-01"
  }
];
