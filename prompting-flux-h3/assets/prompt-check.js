/* Checks MiniMax H3 prompts against the format rules in the official base guide and Comfy's prompt guide,
   and FLUX.2 klein prompts against Black Forest Labs' klein tips.
   "error" is a format rule. "warn" is advice, including a few rules of thumb from this course.
   It cannot tell whether the result will look good.
   Modes: t2va, i2va, fl2va (H3), flux (new still), edit (FLUX with reference images),
   tts and srt (Chatterbox scripts and subtitles; data-pack="turbo" allows sound tags).
   Browser: <div class="checker" data-mode="i2va" data-seconds="5"><textarea>...</textarea></div>
   Node: require("./prompt-check.js").check(text, mode, seconds) */
(function (root) {
  "use strict";
  var I2VA = "For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.";
  var FIELDS = ["integrated_multimodal_description:", "overall_soundscape:", "non_diegetic_music:"];
  var CAMERA = /\b(zooms? (in|out)|push(es)? in|pulls? out|pans? (left|right)|trucks? (left|right)|tilts? (up|down)|pedestals? (up|down)|arc shot|arcs|tracking shot|tracks|static shot|shakes?|pov|rolls? (counter)?clockwise)\b/i;

  // ComfyUI rounds a clip up to the next 17k+5 frames at 24 fps.
  function snap(seconds) {
    var n = Math.max(5, Math.round(seconds * 24));
    n += ((5 - (n % 17)) + 17) % 17;
    return { frames: n, seconds: n / 24 };
  }

  var NEGATIVE = /\b(no|not|without|avoid|never|don't|do not)\s+\w+/i;

  function checkFlux(text, mode) {
    var out = [];
    function add(level, msg) { out.push({ level: level, msg: msg }); }
    text = text.trim();
    var words = text.split(/\s+/).filter(Boolean).length;
    var plain = text.replace(/"[^"]*"/g, "");
    if (mode === "edit") {
      if (!/\bimage 1\b/i.test(text)) add("error", "Name the reference: say what image 1 supplies.");
      if (!/\b(keep|same)\b/i.test(text)) add("error", "Say what stays the same.");
      if (!/\b(change only|only change|now|place|put|wears?|holds?|holding|grips?|stands?|sits?|walks?)\b/i.test(text)) add("error", "Say what is different in the new picture.");
    } else {
      var sentences = (text.match(/[.!?](\s|$)/g) || []).length, commas = (text.match(/,/g) || []).length;
      if (sentences < 2 && commas > 3) add("error", "This is a keyword list. Rewrite it as sentences.");
      if (words < 40) add("warn", "Only " + words + " words. Klein gets just what you write, so add the setting, light and texture.");
      if (!/\b(close-up|medium|wide|full-body|two-shot|low-angle|high-angle|eye level|side view|front view|overhead)\b/i.test(text)) add("error", "Name the framing, for example: medium shot at eye level.");
      if (!/\b(light|sun|sunlight|daylight|lamp|neon|candle|moonlight)\b/i.test(plain)) add("error", "Name the light source.");
      else {
        if (!/\b(from|behind|above|below|overhead|left|right|side)\b/i.test(plain)) add("error", "Say where the light comes from.");
        if (!/\b(soft|hard|harsh|diffused|crisp|gentle)\b/i.test(plain)) add("error", "Say whether the light is soft or hard.");
      }
      if (!/\b(\d+mm|f\/\d|depth of field|focus|macro|anamorphic)\b/i.test(text)) add("warn", "Add a lens or focus choice, such as 35mm or shallow depth of field.");
      if (!/Style:\s*\S/.test(text) || !/Mood:\s*\S/.test(text)) add("warn", "End with Style: ... Mood: ... to keep a set of shots consistent.");
      var soon = plain.match(/\b(ready to|about to|preparing to|getting ready to)\s+\w+/i);
      if (soon) add("warn", "\"" + soon[0] + "\" may be drawn as if it is happening now. Describe only this moment.");
      var filler = text.match(/\b(masterpiece|best quality|ultra[- ]?detailed|trending on \w+|award[- ]winning|[48]k)\b/i);
      if (filler) add("warn", "\"" + filler[0] + "\" describes nothing visible. Replace it with a real detail.");
    }
    var neg = plain.match(NEGATIVE);
    if (neg) add("warn", "Negative wording: \"" + neg[0] + "\". Describe what should be there instead.");
    if (!out.length) add("pass", mode === "edit" ? "The edit names its reference, what stays and what changes." : "The prompt covers framing, light, lens, style and mood.");
    return out;
  }

  var TURBO = ["laugh","sigh","gasp","chuckle","cough","sniff","groan","shush","clear throat","angry","fear","surprised","whispering","advertisement","dramatic","narration","crying","happy","sarcastic"];

  // Chatterbox scripts. Advice comes from its docs and from test renders made for this course.
  function speechRules(text, pack, add) {
    (text.match(/\[[^\]]+\]/g) || []).forEach(function (t) {
      var name = t.slice(1, -1);
      if (/^(pause|wait|stop)\s*:/i.test(name)) add("error", t + " had no effect in tests with the classic pack. Split the script, or use subtitle cues.");
      else if (pack !== "turbo") add("error", t + " is spoken as a word by this pack. Sound tags need Turbo or Nano.");
      else if (TURBO.indexOf(name) < 0) add("error", t + " is not one of Turbo's 19 tags. Spelling and lower case must match exactly.");
    });
    if (/<[a-z_ ]+>/i.test(text)) add("error", "Use square brackets for tags, and only with Turbo or Nano.");
    if (/\([^)]*\)|\*[^*]+\*/.test(text)) add("error", "Stage directions are read aloud. Take them out, and show the feeling in the words.");
    if (/[@#%&=+\/$€£₹]|\d+\s*x\s*\d+|\bw\//i.test(text)) add("error", "Symbols and shorthand get garbled. Write them as you would say them.");
    else if (/\d/.test(text.replace(/\[[^\]]*\]/g, ""))) add("warn", "Numbers are safer written as words.");
    if (/\.\.\.|…|[;:—–]/.test(text)) add("warn", "Ellipses, colons, semicolons and dashes are simplified before speaking. Use a comma or a full stop.");
    if (/\b[A-Z]{4,}\b/.test(text)) add("warn", "Capitals are not a volume control. Put the key word at the end of the sentence.");
    text.split(/[.!?]+/).forEach(function (s) {
      var n = s.split(/\s+/).filter(Boolean).length;
      if (n > 25) add("warn", "One sentence has " + n + " words. Split it so the voice has somewhere to breathe.");
    });
  }

  function checkVoice(text, pack) {
    var out = [];
    function add(level, msg) { out.push({ level: level, msg: msg }); }
    text = text.trim();
    if (!text) { add("error", "Write something for the voice to say."); return out; }
    speechRules(text, pack, add);
    if (text.length < 20) add("warn", "Very short lines can be unreliable. Try a few seeds, or join it to the next line.");
    if (!/[.!?"]$/.test(text)) add("warn", "End with a full stop, question mark or exclamation mark.");
    if (!out.length) add("pass", "This script is ready to be spoken.");
    return out;
  }

  function checkSrt(text) {
    var out = [], prev = 0;
    function add(level, msg) { out.push({ level: level, msg: msg }); }
    var cues = text.replace(/\r/g, "").trim().split(/\n\s*\n/).filter(Boolean);
    if (!cues.length) add("error", "Add at least one cue.");
    cues.forEach(function (cue, i) {
      var n = i + 1, lines = cue.split("\n"), t = (lines[1] || "").match(/^(\d\d):(\d\d):(\d\d),(\d{3}) --> (\d\d):(\d\d):(\d\d),(\d{3})$/);
      if (lines[0].trim() !== String(n)) add("error", "Cue " + n + " should start with a line that says " + n + ".");
      if (!t) { add("error", "Cue " + n + " needs a time line like 00:00:00,500 --> 00:00:05,000"); return; }
      t = t.slice(1).map(Number);
      var from = t[0] * 3600 + t[1] * 60 + t[2] + t[3] / 1000, to = t[4] * 3600 + t[5] * 60 + t[6] + t[7] / 1000;
      if (to <= from) add("error", "Cue " + n + " ends before it starts.");
      if (from < prev) add("error", "Cue " + n + " overlaps the cue before it.");
      prev = to;
      var words = lines.slice(2).join(" ").trim(), count = words.split(/\s+/).filter(Boolean).length;
      if (!count) { add("error", "Cue " + n + " has no words."); return; }
      if (words.length < 21) add("error", "Cue " + n + " is under 21 characters, so the node may add an audible \"hmm\". Lengthen it, or clear crash_protection_template.");
      if (count > (to - from) * 3) add("warn", "Cue " + n + " has " + count + " words for " + (to - from).toFixed(1) + "s. Aim for " + Math.floor((to - from) * 3) + " or fewer.");
      speechRules(words, "classic", add);
    });
    if (!out.length) add("pass", "The cues are in order and the words fit.");
    return out;
  }

  function check(text, mode, seconds, pack) {
    if (mode === "tts") return checkVoice(text, pack);
    if (mode === "srt") return checkSrt(text);
    if (mode === "flux" || mode === "edit") return checkFlux(text, mode);
    var out = [], clip = snap(seconds), end = clip.seconds.toFixed(2);
    function add(level, msg) { out.push({ level: level, msg: msg }); }
    text = text.replace(/\r/g, "").trim();
    var first = text.split("\n")[0].trim();

    if (mode === "i2va" && first !== I2VA) add("error", "First line must be the fixed first-frame line: " + I2VA);
    if (mode === "fl2va") {
      var m = first.match(/^How the reference pictures align with the target video — Picture 1 \(from Shot 1\) aligns with the 0\.00-second mark of the target video; Picture 2 \(from Shot \d+\) aligns with the (\d+\.\d\d)-second mark of the target video\.$/);
      if (!m) add("error", "First line must be the fixed first-and-last-frame alignment line.");
      else if (m[1] !== end) add("error", "Picture 2 should align with the " + end + "-second mark: that is the real length of this clip.");
    }
    if (mode === "t2va" && text.indexOf(FIELDS[0]) !== 0) add("error", "A text-only prompt starts directly with " + FIELDS[0]);
    if (mode !== "t2va" && !/^[^\n]*\n\s*\n/.test(text)) add("error", "Leave one blank line after the first line.");

    var at = FIELDS.map(function (f) { return text.indexOf(f); });
    FIELDS.forEach(function (f, i) { if (at[i] < 0) add("error", "Missing field: " + f); });
    var complete = at.every(function (i) { return i >= 0; });
    if (complete && !(at[0] < at[1] && at[1] < at[2])) { add("error", "Put the three fields in the official order."); complete = false; }
    if (complete) {
      if (!text.slice(at[1] + FIELDS[1].length, at[2]).trim()) add("error", "overall_soundscape is empty. Describe the sounds.");
      if (!text.slice(at[2] + FIELDS[2].length).trim()) add("error", "non_diegetic_music is empty. Write N/A if there is no score.");
    }

    var body = complete ? text.slice(at[0], at[1]) : text;
    var shots = [], re = /\[Shot (\d+)\]\s*(At (\d\d):(\d\d\.\d{3}),)?/g, s;
    while ((s = re.exec(body))) shots.push({ n: +s[1], t: s[2] ? +s[3] * 60 + +s[4] : null });
    if (!shots.length || shots[0].n !== 1) add("error", "The description must open with [Shot 1].");
    var prev = 0;
    shots.forEach(function (shot, i) {
      if (shot.n !== i + 1) add("error", "Number shots in order. Found [Shot " + shot.n + "] in place " + (i + 1) + ".");
      if (i === 0) { if (shot.t !== null) add("error", "[Shot 1] takes no timestamp."); return; }
      if (shot.t === null) { add("error", "[Shot " + shot.n + "] needs a cut time, for example: At 00:03.500,"); return; }
      if (shot.t <= prev) add("error", "Cut times must increase.");
      if (shot.t >= clip.seconds) add("error", "[Shot " + shot.n + "] starts after the clip ends at " + end + "s.");
      prev = shot.t;
    });
    if (/\[?\d+(\.\d+)?s?\s*[-–]\s*\d+(\.\d+)?s\]?/.test(body)) add("error", "Use single cut times, not ranges like [0s-2s].");
    if (mode === "fl2va" && shots.length > 1) add("warn", "First-and-last-frame clips generally work best as one shot.");

    var opens = (body.match(/<d>/g) || []).length, closes = (body.match(/<\/d>/g) || []).length;
    if (opens !== closes) add("error", "Every <d> needs a matching </d>.");
    (body.match(/<d>[\s\S]*?<\/d>/g) || []).forEach(function (d) {
      if (!/^<d>\s*\[[A-Z][A-Za-z ]+\]/.test(d)) add("error", "Start each spoken line with its language: <d>[English] ...</d>");
    });
    if (opens && !/\(S\d+(,\s*S\d+)*\)/.test(body)) add("error", "Give each speaker an ID such as (S1), outside the <d> tag.");
    if (/\b(says?|asks?|answers?|replies|shouts?|whispers?)\b[^<"\n]{0,40}"/i.test(body)) add("error", "Spoken words go in <d>[English] ...</d>. Double quotes are for text visible on screen.");
    var spoken = (body.match(/<d>[\s\S]*?<\/d>/g) || []).join(" ").replace(/<[^>]+>|\[[^\]]+\]/g, " ").split(/\s+/).filter(Boolean).length;
    if (spoken > clip.seconds * 2.5) add("warn", spoken + " spoken words is a lot for " + end + "s. Aim for " + Math.floor(clip.seconds * 2.5) + " or fewer.");
    if (/voice-?over/i.test(body) && !/lips/i.test(body)) add("warn", "After a voiceover line, say that the on-screen character's lips remain closed.");

    var silent = text.replace(/<d>[\s\S]*?<\/d>/g, "").replace(/"[^"]*"/g, "");
    var neg = silent.match(NEGATIVE);
    if (neg) add("warn", "Negative wording: \"" + neg[0] + "\". H3 has no negative branch here, so state what should appear instead.");
    if (!CAMERA.test(body)) add("warn", "No camera instruction found. Name a move, or write: The camera holds a static shot.");
    if (complete) {
      var mood = text.slice(at[2] + FIELDS[2].length).match(/\b(epic|emotional|inspiring|inspirational|uplifting|energetic|dramatic|sad|happy|exciting|powerful)\b/i);
      if (mood) add("warn", "\"" + mood[0] + "\" is a mood word. Name instruments, tempo and changes in the music instead.");
    }
    if (!out.length) add("pass", "The structure follows the official format.");
    return out;
  }

  var api = { check: check, snap: snap };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; return; }
  root.PromptCheck = api;

  document.querySelectorAll(".checker").forEach(function (box) {
    var area = box.querySelector("textarea"), row = document.createElement("div"), list = document.createElement("ul");
    var still = ["flux", "edit", "tts", "srt"].indexOf(box.dataset.mode) >= 0;
    row.className = "row"; list.setAttribute("aria-live", "polite");
    row.innerHTML = '<label>Input <select><option value="t2va">Text only</option><option value="i2va">First frame</option>' +
      '<option value="fl2va">First and last frame</option></select></label>' +
      '<label>Seconds <input type="number" min="1" max="15" step="0.5"></label><span></span>';
    var mode = row.querySelector("select"), secs = row.querySelector("input"), info = row.querySelector("span");
    mode.value = box.dataset.mode || "i2va"; secs.value = box.dataset.seconds || "5";
    area.spellcheck = false; area.setAttribute("aria-label", "Prompt to check");
    if (!still) box.insertBefore(row, area);
    box.appendChild(list);
    function run() {
      var sec = Math.max(1, Number(secs.value) || 5), clip = snap(sec);
      info.textContent = "Renders " + clip.frames + " frames = " + clip.seconds.toFixed(2) + "s";
      list.textContent = "";
      check(area.value, still ? box.dataset.mode : mode.value, sec, box.dataset.pack).forEach(function (r) {
        var li = document.createElement("li"); li.className = r.level; li.textContent = r.msg; list.appendChild(li);
      });
    }
    [area, mode, secs].forEach(function (el) { el.addEventListener("input", run); });
    run();
  });
})(typeof window !== "undefined" ? window : globalThis);
