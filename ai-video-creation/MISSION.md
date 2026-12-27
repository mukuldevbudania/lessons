# Mission: Cinematic brand ads with open-source AI

> Source of truth for the create-guide skill. `mission.html` is the rendered page for the site; keep them in sync.

## Why
Produce cinematic brand advertisements end-to-end on a DGX Spark using only open-source, commercially-licensed models, so the work can actually be shipped to a (for now fictional) brand.

## Success looks like
- **Milestone 1:** a 15–30s spot where the hero is the same across ≥4 shots, it follows a written brief + shot list, it is cut, graded and sound-designed in Resolve, and every asset is commercial-licensed (lessons 0001–0009).
- **Milestone 2:** a hero LoRA on a commercial-licensed base that holds in ≥4 never-trained scenes, plus a five-file delivery set (16:9, 9:16, 4:5, 15s, 6s) from one 16:9 master (lessons 0010–0012).

## Constraints
- Hardware: NVIDIA DGX Spark: 128 GB unified memory, but only ~273 GB/s bandwidth. Models fit; they run slowly, so batch/overnight.
- Tools: ComfyUI (already installed), DaVinci Resolve free (no Studio-only features), Claude Pro for writing.
- Licensing: commercial-OK weights only (Qwen-Image, FLUX.1 [schnell], SDXL*, Wan 2.2, HunyuanVideo 1.5, LTX-Video). Never FLUX.1 [dev], FLUX.2 Klein 9B or Qwen-Image-2.1. Audio must be licensed too.
- Fictional brand; 16:9 is the primary delivery format.

## Out of scope
- Closed models (Runway, Kling, Veo, Sora, Midjourney) in the shipping pipeline.
- Real-brand trademark / brand-guideline work.
- Paid tools (Resolve Studio).
