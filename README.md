# Digital Marketing A to Z — 3D Animated Explainer

A cinematic, auto-playing 3D animation that explains **digital marketing from A to Z**: what it is, why it matters, what it **is** and what it is **not**, and then one animated scene for each letter of the alphabet.

**Watch it live:** https://rahul09com.github.io/digital-marketing-a-to-z/

**Created by:** Rahul Singh Rajput · [LinkedIn](https://www.linkedin.com/in/rahul-singh-rajput-digital-marketing/) · [GitHub](https://github.com/Rahul09com)

## The story (33 scenes, about 4–5 minutes)

| Part | Scene | What you see in 3D |
|---|---|---|
| Intro | Digital Marketing from A to Z | A glowing core with all 26 letters orbiting it |
| 1 | What is digital marketing? | "People" streaming from every direction into your brand through 6 channels |
| 2 | Why every business uses it | Four pillars rising: Targeted · Measurable · Flexible · Always on |
| 3 | What it IS | Glowing check marks around a 3D "YES" |
| 4 | What it is NOT | Red crosses around a 3D "NO" that bust common myths |
| 5 | The A to Z | 3D "A" and "Z" |
| A–Z | One scene per letter | A large 3D letter with a halo and particle burst, plus an animated object for the idea |
| End | Attract · Engage · Convert · Delight · Measure | Spinning flywheel and author card |

### The 26 letters
A Analytics · B Branding · C Content Marketing · D Display Ads · E Email Marketing · F Funnel · G Google Ads · H Hashtags · I Influencer Marketing · J Customer Journey · K Keywords · L Landing Page · M Mobile Marketing · N Native Advertising · O Organic Reach · P PPC · Q Quality Score · R Retargeting · S SEO · T Target Audience · U UGC · V Video Marketing · W WhatsApp Marketing · X eXperience (CX/UX) · Y YouTube Marketing · Z ZMOT

## Controls
- **Play / pause:** button or Space
- **Previous / next:** buttons or ← →
- **Jump:** tap any letter in the bottom strip
- **Voice narration:** turn on "Voice" to have each scene read aloud (uses your browser's built-in voice)

## Tech
- Plain HTML, CSS and JavaScript modules, with no build step
- [Three.js](https://threejs.org) r187, bundled in `vendor/three`: 3D text (TextGeometry), extruded shapes, particles and bloom post-processing
- Responsive: on phones the 3D scene sits above the caption

```
index.html       page, controls, start screen
css/style.css    captions, controls, layout
js/content.js    the script: every scene's text (edit this to change the story)
js/scenes.js     3D builders for each scene and each letter's object
js/main.js       renderer, camera, transitions, timeline, narration
```

## Run locally
```bash
python -m http.server 8000   # then open http://localhost:8000
```

Three.js is MIT-licensed. The Helvetiker font is from the Three.js examples (see `vendor/three/fonts/LICENSE`).
