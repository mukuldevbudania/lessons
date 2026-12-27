# Prompting FLUX.2 klein, MiniMax H3 and Chatterbox: Resources

## Knowledge

- [MiniMax: H3 base prompt writing guide](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/references/base-en.txt)
  The official format for text, first-frame, and first-and-last-frame prompts, with full examples. Use for: anything about H3 structure. This is the primary source.
- [ComfyUI: H3 prompt guide](https://docs.comfy.org/tutorials/video/minimax/minimax-h3-prompt-guide)
  The same rules applied to ComfyUI, plus canvas size, dialogue and negative wording. Use for: how the nodes treat a prompt.
- [ComfyUI: H3 overview](https://docs.comfy.org/tutorials/video/minimax/minimax-h3)
  Model files, resolution, clip length, steps and turbo. Use for: settings.
- [ComfyUI: H3 native workflows](https://docs.comfy.org/tutorials/video/minimax/minimax-h3-native)
  Text, image and reference workflows. Use for: how first and last frames are resized.
- [Black Forest Labs: prompt reference](https://docs.bfl.ml/guides/prompting_unified_reference)
  Lens, lighting and composition terms, with a short FLUX.2 klein section. Use for: vocabulary. Most of the page is about FLUX 3.
- [Black Forest Labs: generating with FLUX.2 klein](https://help.bfl.ai/articles/7592221790-how-do-i-generate-quickly-with-flux-2-klein)
  What klein supports, and its core prompting tips. Use for: limits and sizes.
- [Black Forest Labs: photorealistic images](https://docs.bfl.ml/guides/usecases_t2i_photorealistic)
  Prompting FLUX.2 as if a real photo is being taken. Use for: skin, fabric and texture.

- [Black Forest Labs: multi-reference editing](https://docs.bfl.ml/guides/prompting_editing_multi_reference)
  How to give each reference image a job. Use for: wording. Written for FLUX 3, so its box coordinates do not apply to klein.
- [MiniMax: product-ad skill](https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/minimalist-product-ad-generator/SKILL.md)
  MiniMax's workflow for product films. Use for: on-screen text and ad pacing.
- [American Council on Exercise: bodyweight squat](https://www.acefitness.org/resources/everyone/exercise-library/135/bodyweight-squat/) and [forward lunge](https://www.acefitness.org/resources/everyone/exercise-library/94/forward-lunge/)
  Step-by-step form. Use for: turning coaching cues into visible detail.

- [Resemble AI: Chatterbox](https://github.com/resemble-ai/chatterbox)
  Official README, with a short tips section. Use for: exaggeration, cfg_weight, languages and tags. Retired in August 2026.
- [ComfyUI-Chatterbox](https://github.com/wildminder/ComfyUI-Chatterbox)
  The installed nodes. Use for: the 19 Turbo tags, and what each node does. Its pause tag did not work with the classic pack in tests.
- [MiniMax: H3 skills](https://github.com/MiniMax-AI/MiniMax-H3/tree/main/skills)
  Use for: the h3-prompt-writing skill. The ad skills need MiniMax's own agent.
- [NASM: goblet squat](https://www.nasm.org/resource-center/exercise-library/goblet-squat) and [ACE exercise library](https://www.acefitness.org/resources/everyone/exercise-library/)
  Coaching steps for equipment exercises. Use for: start and end positions, grip and common mistakes.

## Wisdom (Communities)

- [MiniMax Discord](https://discord.com/invite/dbMxutw7tP)
  Linked from the official H3 model page. Use for: comparing prompts and results.
- [Comfy-Org/MiniMax-H3 discussions](https://huggingface.co/Comfy-Org/MiniMax-H3/discussions)
  Use for: problems with the ComfyUI model files.

## Licenses

- [MiniMax H3 license](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE) and [Q&A](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/docs/QA-about-License.md)
  Checked 2026-12-26. The open-weights license does not cover the US, EU, UK or South Korea, and has no personal-use exception. MiniMax offers a license application and a hosted API there.

## Gaps

- No source was found that tests lip sync when Chatterbox audio is anchored in H3 with Add Guide.
- No official long-form prompt guide for FLUX.2 klein was found. The current Black Forest Labs guides target FLUX 3.
- No official source was found on prompting H3 for exercise. The recipe and lesson 7 apply the general format.
- The official guide has no full example of speech running across a cut.
- No source was found comparing prompts on 4-bit and 8-bit H3 builds.
