# 毎日英語レッスン｜英検対策 — Standalone Web

Static web edition: 9 levels / 1,044 lessons, 8 UI languages
(ja, vi, ne, id, zh, ko, th, pt-BR), original mock exam for 2級
(5 fixed + random; other grades shown as coming soon).
All listening / reading / writing items are original material.
No paywall or payment code is included; the build is entitlement-ready
only in the sense that a future entitlement check can gate content
without restructuring (no such check ships in this package).

## Run locally
Serve this folder with any static server, e.g.
`python3 -m http.server 8000` then open `http://localhost:8000/`.
Opening `index.html` via `file://` works for lessons/mock, but Google
sign-in requires http(s).

## Google login / sync (Firebase eiken-portal-29910)
`sync.js` + `settings.js` reuse Firebase project `eiken-portal-29910`
(Firestore `users/{uid}`, progress never regresses on merge).
**Before login works on a new domain, add that domain in Firebase
Console → Authentication → Settings → Authorized domains**
(e.g. `<username>.github.io` and any custom domain). Until then the
app runs fully with local progress only.

## Deploy to GitHub Pages (new repo)
1. Create a new empty GitHub repo (e.g. `eiken-lessons-web`).
2. Join the split package (see below), unzip, and put the *contents*
   of this folder at the repo root (`index.html` at top level).
   Do not commit the `qa/` folder (tests/screenshots, not needed live).
3. Push. Note: GitHub blocks files over 100 MB and warns over 50 MB;
   every file here is far below that, but there are ~22k files.
4. Repo → Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
5. Add `<username>.github.io` to Firebase Authorized domains (above).

### ⚠️ Size warning — GitHub Pages 1 GB limit
This complete package is about **2.0 GB** (lesson audio ≈1.6 GB,
images ≈0.3 GB, mock audio ≈0.14 GB). GitHub Pages sites are limited
to **1 GB** published size (and ~100 GB/month bandwidth soft limit),
so the complete package **will not fit GitHub Pages as-is**.
Options:
- **Recommended:** host the static site on a host without a 1 GB cap
  (e.g. Cloudflare Pages / Netlify / Firebase Hosting — check each
  plan's file-count and size limits; ~22k files also matters), or
- Split assets: keep HTML/JS + images on GitHub Pages and serve
  `audio/` + `mock-audio/` from object storage / a CDN, then point
  the audio paths there (code change required), or
- Trim: drop some levels' audio (lessons still render; listening
  items for dropped levels would have no sound).

## Split package
The delivery zip is split into parts under 100 MB. On Windows run
`ghep-eiken-lessons-standalone-web.bat` in the folder containing all
`.part-*` files; it joins them into
`eiken-lessons-standalone-web.zip`. Verify the MD5 printed in the
delivery note before unzipping.

## Mock exam rules implemented
2級 only (other grades: coming soon, disabled). 61 MCQ + 2 writing,
85 min + ~25 min listening. Listening speed 1 / 1.25 / 1.5, default
1.25, persisted (`mockSpeed`), shown on the start button, locked at
exam start, recorded in the result. Each listening audio plays once
only (no controls, seek, or replay).

## Lessons rules implemented
Level-select menu (APK-like) with animated cats, sequential unlock
within each level, strict mastery (one locked choice per question,
part passes only at 100% first-try, otherwise warning + Redo with
reshuffled answers), vocabulary gloss in the selected UI language,
gray and non-bold on every vocab path. Listening speed in
⚙ 設定: 1 / 1.25 / 1.5, default 1.25, persisted.

## QA (not shipped live)
`qa/test-i18n.js`, `qa/test-mastery.js`, `qa/test-mock.js`,
`qa/screenshots.js` (headless Chrome; desktop 1280 + tablet 834).
