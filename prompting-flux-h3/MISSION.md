# Mission: Prompting FLUX.2 klein 9B, MiniMax H3 and Chatterbox

> Source of truth for the create-guide skill. `mission.html` is the rendered page for the site; keep them in sync.

## Why
Make short videos locally, for personal use, by designing a still in FLUX, animating it in H3 and voicing it in Chatterbox. The prompts should give the intended shot in a few tries instead of many random re-rolls.

## Success looks like
- Write a cinematic ad shot: a product still, then a controlled camera move with sound.
- Write a two-character dialogue shot where the right person says the right line.
- Write an exercise shot that moves cleanly between two correct body positions.
- Write a voice script that sounds natural, and fit it to the picture.
- Make a complete exercise video with gym equipment, step by step: character sheet, location, storyboard, clips, voice.
- Look at a bad result and know which part of the prompt to change.

## Constraints
- Local ComfyUI with FLUX.2 klein 9B (distilled), the MiniMax H3 FL2VA pruned int8 model, and Chatterbox (classic and Turbo).
- Personal use.
- The `exercise-video` tool already covers character sheets, keyframes and assembly. This course teaches the prompts that go into it.

## Out of scope
- Training LoRAs, editing and colour grading, and publishing.
- H3 reference-to-video prompts, which need the separate Ref2VA model.
