export const modelsPost = {
  "path": "/blog/muesli-models-hugging-face",
  "title": "muesli models are on Hugging Face",
  "seoTitle": "muesli Cleanup Models and Apple Silicon Ports on Hugging Face",
  "description": "Download our dictation cleanup models in MLX, GGUF and LiteRT formats, plus our Core ML ports of Bodhan for Apple Silicon.",
  "date": "2026-10-26",
  "category": "Model Guides",
  "tags": [
    "Model Guides",
    "Local AI",
    "Dictation"
  ],
  "readTime": "2 min read",
  "image": "/images/muesli-hugging-face-banner.webp",
  "imageAlt": "muesli’s blue waveform logo beside the yellow Hugging Face logo, above the words muesli models on Hugging Face.",
  "imageWidth": 1774,
  "imageHeight": 887,
  "imageInBody": false,
  "blocks": [
    {
      "type": "paragraph",
      "text": "Dictate “Move the call to Friday, sorry, Thursday.” A speech model can get every word right and still leave you with two days to choose from."
    },
    {
      "type": "paragraph",
      "text": "We fine-tune smaller models to make that edit for you. We’ve put the weights and prompts on [Hugging Face](https://huggingface.co/Muesli-HQ) so you can try them outside muesli as well."
    },
    {
      "type": "heading",
      "text": "Pick a cleanup model"
    },
    {
      "type": "paragraph",
      "text": "These models take English text as input. They can remove fillers, apply corrections and lay out a list. You can also give them context from the app you’re dictating into. We’ve written up [how we taught them when to leave a sentence alone](/blog/dictation-cleanup-models/)."
    },
    {
      "type": "list",
      "items": [
        "**Qwen3.5 0.8B:** [MLX 8-bit](https://huggingface.co/Muesli-HQ/qwen35-0.8b-muesli-cleanup-v12-mlx-8bit) for Apple Silicon, with a [GGUF version](https://huggingface.co/Muesli-HQ/qwen35-0.8b-muesli-cleanup-v12-gguf) for llama.cpp.",
        "**Qwen3.5 2B:** [MLX 8-bit](https://huggingface.co/Muesli-HQ/qwen35-2b-muesli-cleanup-v12-mlx-8bit) and [GGUF builds](https://huggingface.co/Muesli-HQ/qwen35-2b-muesli-cleanup-v12-gguf) for the larger Qwen cleanup model.",
        "**LFM2.5 1.2B:** [MLX 4-bit](https://huggingface.co/Muesli-HQ/lfm25-1.2b-muesli-cleanup-v12-mlx-4bit), [MLX 8-bit](https://huggingface.co/Muesli-HQ/lfm25-1.2b-muesli-cleanup-v12-mlx-8bit), and [GGUF](https://huggingface.co/Muesli-HQ/lfm25-1.2b-muesli-cleanup-v12-gguf) options.",
        "**Gemma 4 E2B:** [MLX 4-bit](https://huggingface.co/Muesli-HQ/gemma4-e2b-muesli-cleanup-v12-mlx-4bit) for Apple Silicon and a [LiteRT-LM build](https://huggingface.co/Muesli-HQ/gemma4-e2b-muesli-cleanup-v12-litert)."
      ]
    },
    {
      "type": "paragraph",
      "text": "Use the prompt on the model card for your first run. Our published scores use examples we wrote. I’d be more interested in how the model handles the last five things you had to correct by hand."
    },
    {
      "type": "heading",
      "text": "Transcribe Indic speech on Apple Silicon"
    },
    {
      "type": "list",
      "items": [
        "[Indic-Transcribe Flex CoreML](https://huggingface.co/Muesli-HQ/indic-transcribe-flex-coreml) supports mixed-script output, including Hindi in Devanagari alongside English in Latin script.",
        "[Indic-Transcribe Core CoreML](https://huggingface.co/Muesli-HQ/indic-transcribe-core-coreml) produces native-script output for Indic speech."
      ]
    },
    {
      "type": "paragraph",
      "text": "We checked a small set of transcripts against the upstream models using CPU and GPU on macOS 15 or later. We still have more testing to do across languages and longer recordings."
    },
    {
      "type": "heading",
      "text": "Before you reuse the weights"
    },
    {
      "type": "paragraph",
      "text": "Each card lists the upstream model and license. Check the terms for the one you’re using, particularly the custom licenses on the Liquid AI and Indic models. Our work builds on models from Qwen, Liquid AI, Google, Bodhan AI, AI4Bharat and NVIDIA."
    },
    {
      "type": "paragraph",
      "text": "[All muesli models](https://huggingface.co/Muesli-HQ/models) · [Source code](https://github.com/Muesli-HQ/muesli) · [Download muesli](https://muesli.works/download/) · [How we ported Bodhan](https://muesli.works/blog/bodhan-coreml-mlx-apple-silicon/)"
    }
  ],
  "imageBanner": true,
  "modifiedDate": "2027-01-01"
};
