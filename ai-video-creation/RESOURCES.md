# Cinematic Brand Ads with Open-Source AI: Resources

> Source of truth for the create-guide skill. `resources.html` is the rendered page (with trust tiers); keep them in sync.

## Knowledge

- [NVIDIA DGX Spark Hardware Overview](https://docs.nvidia.com/dgx/dgx-spark/hardware.html) and [Porting Guide](https://docs.nvidia.com/dgx/dgx-spark-porting-guide/overview.html)
  Official specs: ARM64 20-core, 128 GB LPDDR5x shared with the GPU. Use for: any fit/speed question.
- [NVIDIA DGX Spark ComfyUI playbook](https://build.nvidia.com/spark/comfyui/image-gen-quick-start)
  Official ComfyUI install for ARM64 + Blackwell (CUDA 13). Use for: setup and environment problems (Lesson 0002).
- [ComfyUI docs: Qwen-Image](https://docs.comfy.org/tutorials/image/qwen/qwen-image), [Wan 2.2](https://docs.comfy.org/tutorials/video/wan/wan2_2), [ControlNet](https://docs.comfy.org/tutorials/controlnet/controlnet), [Upscale](https://docs.comfy.org/tutorials/basic/upscale), [LoRA](https://docs.comfy.org/tutorials/basic/lora)
  Official node workflows. Use for: how to wire any stage in ComfyUI.
- [ComfyUI IPAdapter Plus](https://github.com/cubiq/ComfyUI_IPAdapter_plus)
  Reference IPAdapter implementation incl. FaceID; maintenance-only since 2025-04. Use for: no-training consistency (Lesson 0003).
- [ComfyUI Frame Interpolation](https://github.com/Fannovel16/ComfyUI-Frame-Interpolation)
  RIFE and FILM nodes (MIT). Use for: smoothing frame rate (Lesson 0007).
- [Wan2.2-S2V-14B model card](https://huggingface.co/Wan-AI/Wan2.2-S2V-14B)
  Audio-driven video, Apache-2.0. Use for: lip-sync (Lesson 0010).
- [ostris AI Toolkit](https://github.com/ostris/ai-toolkit)
  MIT LoRA trainer with official DGX Spark / ARM64 support. Use for: training a hero LoRA (Lesson 0011).
- [diffusers: LoRA training](https://huggingface.co/docs/diffusers/training/lora) and [DreamBooth for Qwen-Image](https://github.com/huggingface/diffusers/blob/main/examples/dreambooth/README_qwen.md)
  Primary docs for rank, learning rate and small-dataset baselines. Use for: tuning a training run.
- License cards: [Qwen-Image](https://huggingface.co/Qwen/Qwen-Image), [FLUX.1 schnell](https://huggingface.co/black-forest-labs/FLUX.1-schnell), [FLUX.1 dev](https://huggingface.co/black-forest-labs/FLUX.1-dev), [FLUX.2 Klein 4B](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B), [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0)
  Use for: the licensing gate. Re-check before every ship.
- [ACE-Step 1.5](https://huggingface.co/ACE-Step/Ace-Step1.5) and its [ComfyUI workflow](https://docs.comfy.org/tutorials/audio/ace-step/ace-step-v1-5)
  MIT; outputs explicitly OK for commercial use. Use for: generating the ad's music bed (Lesson 0008). Not MusicGen (CC-BY-NC weights).
- [DaVinci Resolve training](https://www.blackmagicdesign.com/products/davinciresolve/training): Editor's, Colorist and Fairlight guides (free PDFs)
  Official. Use for: edit, sound, grade and delivery (Lessons 0008, 0009, 0012).
- [Platform specs: YouTube encoding](https://support.google.com/youtube/answer/1722171), [Google Ads formats](https://support.google.com/google-ads/answer/2375464), [Meta Reels](https://www.facebook.com/business/ads-guide/update/video/instagram-reels), [Meta Feed](https://www.facebook.com/business/ads-guide/update/video), [TikTok](https://ads.tiktok.com/help/article/video-ads-specifications)
  Official delivery specs and safe zones. Use for: cutdowns (Lesson 0012).
- [Think with Google: the ABCDs of effective creative](https://business.google.com/us/think/future-of-marketing/youtube-video-ad-creative/) and [TikTok creative best practices](https://ads.tiktok.com/help/article/creative-best-practices)
  Official ad-structure guidance. Use for: beat sheets and cutdown pacing (Lessons 0004, 0012).
- [StudioBinder: camera shots](https://www.studiobinder.com/blog/ultimate-guide-to-camera-shots/), [180° rule](https://www.studiobinder.com/blog/what-is-the-180-degree-rule/), [three-point lighting](https://www.studiobinder.com/blog/three-point-lighting/)
  Strong educational primers. Use for: film craft in shot lists and keyframe prompts.
- Community-tier model guides (localaimaster, thundercompute, aimagicx, d-central, apatero): see resources.html. Use for: speed/VRAM comparisons only; verify against model cards.

## Wisdom (Communities)

- [r/StableDiffusion](https://www.reddit.com/r/StableDiffusion/) and [r/comfyui](https://www.reddit.com/r/comfyui/)
  Use for: local-generation troubleshooting and workflow sharing. (Links not machine-verified; reddit blocks fetches.)
- Banodoco ([GitHub org](https://github.com/banodoco); Discord invite in the [Steerable-Motion README](https://github.com/banodoco/Steerable-Motion))
  Open-source AI film/animation community. Use for: Wan/Hunyuan workflow critique. Not banodoco.com (parked domain).
- [Hugging Face Diffusers forum](https://discuss.huggingface.co/c/diffusers/63)
  Use for: LoRA training problems.
- Learner has not yet said whether they want to join any of these.

## Gaps

- **Licensed SFX:** no vetted commercial-safe sound-effects library yet.
- **LoRA dataset size:** "15–30 images" is community practice; no primary source found.
- **FLUX.1 schnell training adapter license:** not yet checked.
- **Whether a LoRA is a "derivative work"** under Apache-2.0: no authoritative source; not legal advice.
