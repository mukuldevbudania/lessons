# Notes

- Three uses: cinematic ads, character and dialogue clips, exercise videos.
- Comfortable with ComfyUI, Python and the command line. Skip the basics.
- Example renders are first results that nobody has checked. The learner judges them against the prompt.
- Local H3 model: FL2VA pruned int8, with a 4-bit text encoder. Ref2VA is not installed.
- ComfyUI does not add the H3 alignment line. It has to be typed into the prompt (checked in the local code, 2026-12-26).

## Status

- Lessons 1 to 9 (the last is now 11) were written together, at the learner's request. No learning records exist yet, because nothing has been demonstrated.
- H3 prompts are checked for format only. None has been rendered.

## Chatterbox tests, 2026-12-27

Classic pack, built-in voice, transcribed with Whisper small:

- Bracket tags, (directions) and *actions* are spoken. "3x12 reps @ 60% w/ 90s" is garbled.
- [pause:1.5] adds no silence in the TTS node or the SRT node.
- 3 to 4.5 words per second. One line ranged from 3.9 to 5.2 s across three seeds.
- SRT cues at 0.5 and 5.7 s started at about 0.55 and 5.8 s.
- The SRT node pads cues under 21 characters, and the filler was heard as "hmm" in 4 of 5 takes. Longer cues, or an empty crash_protection_template, gave 5 of 5 clean.
- Voice conversion kept a 5.24 s line at 5.24 s. Only the built-in voice was tried as the target.
- Turbo, three seeds each: [chuckle], [sigh] and [whispering] were not spoken as words. The chuckle added 1.0 to 1.2 s and the sigh about 0.6 s. Nobody has judged the acting yet.
- Not tested: Hindi, voice samples, and Add Guide with audio.

## Exercise video project (lessons 12 to 17)

- One worked example, a kettlebell goblet squat. Prompts come from version 5 of the learner's private `exercise-video-lab` repo, which keeps every version, seed and failed try.
- Version 1, a dumbbell goblet squat, was judged horrible by the learner: wrong grip, half squat, frozen reps. Lesson 17 records why.
- The learner wants exact front and side views, a camera that never moves within a shot, movement that is not robotic, and spoken breathing cues.
- Tested end to end: stills, clips at 896 × 512 and 1344 × 768, cloned coaching voice, edit.
- Look at every picture before filming it. The format checker does not judge quality.

## Workspace conventions

- `MISSION.md` and `RESOURCES.md` are the source of truth. `mission.html` and `resources.html` are the site's pages. Update both together.
- `assets/prompt-check.js` checks format only. Run every published prompt through it.

## If the course continues

1. Review the final project and record what was learned.
2. Reference-to-video prompts, if the Ref2VA model is installed.
