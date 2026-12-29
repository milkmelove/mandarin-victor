# Mandarin, Slowly — 小明的故事

Victor's comprehensible-input Mandarin app. Built Dec 29, 2026 after the Palteca
research: no Mandarin equivalent existed for free, so this is it.

## What it is
- 15 sequenced stories about Xiaoming, true zero-beginner, 10 lines each.
- Each story reuses vocabulary from the stories before it (66% of characters
  after lesson 1 are repeats). Lesson 15 is the big review story.
- Characters first. Pinyin toggleable (on by default). English toggleable
  (off by default — understand from context first, check after).
- Slow / normal speed toggle. Tap any line or word to hear it alone.
- Progress + day streak saved on the phone (localStorage). No accounts.
- Words tab collects vocabulary from finished stories.

## Audio
The app plays `audio/<lesson-id>-<line-index>.mp3` if the file exists, and
otherwise uses the phone's built-in Mandarin voice (speechSynthesis, zh-CN,
slow rate). iPhones ship a good Mandarin voice (Tingting), so it works today
with zero files. To upgrade later: generate MP3s (e.g. edge-tts
zh-CN-YunxiNeural at -25% rate) into `audio/` with those names — no code
change needed. Note: edge-tts and gTTS endpoints were unreachable from the
build machine on Dec 29, 2026 (proxy SSL / connection reset).

## Files
- `index.html` — shell + tab bar
- `styles.css` — dark, mobile-first
- `app.js` — all 15 stories (data at top), scenes, player, progress
- `audio/` — optional recorded lines

## Adding stories
Append to `LESSONS` in `app.js`: id, title, zh, scene, blurb, words
[characters, pinyin, english], lines [characters, pinyin, english].
Keep new words per story under ~10 and reuse old ones heavily.

## Deploy
Static site, no build step. Live on GitHub Pages from this repo.
To move to Cloudflare Pages like the other apps: Cloudflare dashboard →
Workers & Pages → Create → Pages → Connect to Git → this repo →
no build command, output directory `/`.
