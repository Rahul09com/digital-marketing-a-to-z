// Digital Marketing A–Z — cinematic 3D animation engine
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { buildChapters } from './content.js';
import { setFont, buildScene, col } from './scenes.js';

const $ = s => document.querySelector(s);
const CH = buildChapters();
const mobileQ = matchMedia('(max-width: 820px)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- renderer ----------
const canvas = $('#stage');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, mobileQ.matches ? 1.4 : 1.75));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x04050d); scene.fog = new THREE.Fog(0x04050d, 26, 70);
const camera = new THREE.PerspectiveCamera(45, 1, .1, 400);
scene.add(new THREE.HemisphereLight(0x9fb4ff, 0x120822, 1.15));
const key = new THREE.DirectionalLight(0xffffff, 1.8); key.position.set(6, 10, 12); scene.add(key);
const rim = new THREE.PointLight(0x7c5cff, 60, 40); rim.position.set(-8, 4, -6); scene.add(rim);
const composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), .85, .55, .6); composer.addPass(bloom); composer.addPass(new OutputPass());

// stars + nebula glows
{
  const N = mobileQ.matches ? 2200 : 5000; const p = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(40 + Math.random() * 120); p.set([v.x, v.y, v.z], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  var stars = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xcfd8ff, size: .22, transparent: true, opacity: .8, fog: false, depthWrite: false }));
  scene.add(stars);
}
const nebTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(.4, 'rgba(255,255,255,.15)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); return t; })();
const nebulae = [[-14, 6, -30, 40], [16, -6, -34, 46], [0, 12, -40, 36]].map(([x, y, z, s]) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: nebTex, transparent: true, opacity: .35, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); m.position.set(x, y, z); m.scale.set(s, s, 1); scene.add(m); return m; });

// ---------- layout ----------
let anchor = new THREE.Vector3();
function resize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h); composer.setSize(w, h); bloom.setSize(w, h);
  camera.aspect = w / h; camera.fov = w / h < .8 ? 62 : 45; camera.updateProjectionMatrix();
  // desktop: caption on the left → scene sits right; phone: caption at bottom → scene sits up
  anchor.set(w / h > 1.15 ? 3.6 : 0, w / h > 1.15 ? 0 : 2.6, 0);
}
addEventListener('resize', resize); resize();

// ---------- chapters & transitions ----------
let cur = null, prev = null, idx = -1, local = 0, playing = true, narrate = false, chapterDur = 8;
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
function durationFor(ch) { const words = [ch.title, ch.body, ch.example, ...(ch.points || [])].join(' ').split(/\s+/).length; return Math.max(ch.kind === 'letter' ? 7.5 : 7, words / 2.7 + 2.5); }

function go(i, { user = false } = {}) {
  i = Math.max(0, Math.min(CH.length - 1, i)); if (i === idx && !user) return;
  if (prev) { scene.remove(prev.s.group); dispose(prev.s.group); }
  prev = cur ? { s: cur, t: 0 } : null;
  idx = i; local = 0; const ch = CH[i];
  cur = buildScene(ch); cur.group.userData.enter = 0; scene.add(cur.group);
  chapterDur = durationFor(ch);
  const h = ch.hue ?? [250, 200, 160, 150, 350, 280, 0][['intro', 'define', 'why', 'is', 'not', 'az', 'outro'].indexOf(ch.kind)] ?? 250;
  nebulae.forEach((n, k) => n.material.color.copy(col(h + k * 40, .8, .5)));
  rim.color.copy(col(h, .8, .6));
  renderCaption(ch, i); speak(ch);
}
function dispose(g) { g.traverse(o => { o.geometry?.dispose(); [].concat(o.material || []).forEach(m => { m.map?.dispose(); m.dispose(); }); }); }

// ---------- captions & UI ----------
const cap = $('#caption'), strip = $('#strip'), bar = $('#bar span'), counter = $('#counter');
strip.innerHTML = CH.map((c, i) => `<button data-i="${i}" title="${c.title}">${c.kind === 'letter' ? c.letter : c.kind === 'outro' ? '★' : i === 0 ? '▶' : i}</button>`).join('');
strip.querySelectorAll('button').forEach(b => b.onclick = () => { go(+b.dataset.i, { user: true }); });
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function renderCaption(ch, i) {
  const big = ch.kind === 'letter' ? `<div class="biglet" style="--h:${ch.hue}">${ch.letter}</div>` : '';
  const pts = ch.points ? `<ul class="${ch.kind}">${ch.points.map((p, k) => `<li style="animation-delay:${.5 + k * .55}s">${esc(p)}</li>`).join('')}</ul>` : '';
  const author = ch.kind === 'outro' ? `<div class="author"><img src="assets/author.jpg" alt="" onerror="this.remove()"><div><small>Created by</small><b>Rahul Singh Rajput</b><span><a href="https://www.linkedin.com/in/rahul-singh-rajput-digital-marketing/" target="_blank" rel="noopener">LinkedIn</a> · <a href="https://github.com/Rahul09com" target="_blank" rel="noopener">GitHub</a></span></div></div>` : '';
  cap.className = 'caption ' + ch.kind; cap.style.setProperty('--h', ch.hue ?? 250);
  cap.innerHTML = `<div class="inner">${big}<p class="kicker">${esc(ch.kicker)}</p><h1>${esc(ch.title)}</h1>${ch.body ? `<p class="body">${esc(ch.body)}</p>` : ''}${ch.example ? `<p class="ex"><b>Example</b> ${esc(ch.example)}</p>` : ''}${pts}${author}</div>`;
  void cap.offsetWidth; cap.classList.add('show');
  strip.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === i));
  strip.querySelector('.on')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  counter.textContent = ch.kind === 'letter' ? `${ch.letter} / Z` : `${i + 1} / ${CH.length}`;
}

// narration (Web Speech API, optional)
let voice = null;
function pickVoice() { const vs = speechSynthesis?.getVoices?.() || []; voice = vs.find(v => /en-IN/i.test(v.lang)) || vs.find(v => /en-(GB|US)/i.test(v.lang) && /female|zira|samantha|google/i.test(v.name)) || vs.find(v => /^en/i.test(v.lang)) || null; }
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
let speakingDone = true;
function speak(ch) {
  if (!narrate || !('speechSynthesis' in window)) return; speechSynthesis.cancel();
  const text = [ch.kind === 'letter' ? `${ch.letter} is for ${ch.term}.` : ch.title + '.', ch.body, ch.example ? 'For example: ' + ch.example : '', ...(ch.points || [])].filter(Boolean).join(' ').replace(/→/g, ', then ').replace(/₹/g, 'rupees ');
  const u = new SpeechSynthesisUtterance(text); if (voice) u.voice = voice; u.rate = 1; u.pitch = 1;
  speakingDone = false; u.onend = u.onerror = () => { speakingDone = true; };
  try { speechSynthesis.speak(u); } catch { speakingDone = true; }
}
const playBtn = $('#play'), voiceBtn = $('#voice');
function setPlaying(p) { playing = p; playBtn.textContent = p ? '❚❚' : '▶'; playBtn.setAttribute('aria-label', p ? 'Pause' : 'Play'); if ('speechSynthesis' in window) p ? speechSynthesis.resume() : speechSynthesis.pause(); }
playBtn.onclick = () => { if (idx === CH.length - 1 && local > chapterDur) go(0, { user: true }); setPlaying(!playing); };
$('#prev').onclick = () => go(idx - 1, { user: true });
$('#next').onclick = () => go(idx + 1, { user: true });
$('#restart').onclick = () => { go(0, { user: true }); setPlaying(true); };
voiceBtn.onclick = () => {
  narrate = !narrate; voiceBtn.classList.toggle('on', narrate); voiceBtn.textContent = narrate ? '🔊 Voice on' : '🔈 Voice off';
  if (!('speechSynthesis' in window)) { voiceBtn.textContent = 'Voice not supported'; narrate = false; return; }
  if (narrate) { speak(CH[idx]); } else { speechSynthesis.cancel(); speakingDone = true; }
};
addEventListener('keydown', e => { if (e.target.closest('input,textarea')) return; if (e.key === ' ') { e.preventDefault(); playBtn.click(); } if (e.key === 'ArrowRight') go(idx + 1, { user: true }); if (e.key === 'ArrowLeft') go(idx - 1, { user: true }); });
$('#start').onclick = () => { $('#intro-screen').classList.add('gone'); if ($('#startVoice').checked) voiceBtn.click(); setPlaying(true); go(0, { user: true }); };

// ---------- loop ----------
let last = performance.now(), T = 0;
const tmp = new THREE.Vector3();
function frame(now) {
  const dt = Math.min((now - last) / 1000, .05); last = now; T += dt * (reduced ? .3 : 1);
  if (cur) {
    if (playing) local += dt;
    const e = ease(Math.min(1, local / 1.3));
    const g = cur.group; g.position.copy(anchor).add(tmp.set(0, 0, (1 - e) * -30)); g.scale.setScalar(.4 + .6 * e);
    g.rotation.y = (1 - e) * -1.2; cur.update(T, local, playing ? dt : 0);
    if (playing && local > chapterDur && (!narrate || speakingDone) && idx < CH.length - 1) go(idx + 1);
    if (playing && idx === CH.length - 1 && local > chapterDur + 2) setPlaying(false);
    const total = CH.length; bar.style.width = ((idx + Math.min(1, local / chapterDur)) / total * 100) + '%';
  }
  if (prev) { prev.t += dt; const e = ease(Math.min(1, prev.t / 1.1)); const g = prev.s.group; g.position.copy(anchor).add(tmp.set(0, 0, e * 22)); g.scale.setScalar(1 + e * .4); g.rotation.y = e * 1.4; prev.s.update(T, 99, 0); if (prev.t > 1.1) { scene.remove(g); dispose(g); prev = null; } }
  // cinematic camera drift
  const r = mobileQ.matches ? 22 : 17;
  camera.position.set(Math.sin(T * .12) * 3.2, 1.2 + Math.sin(T * .17) * .9, r + Math.cos(T * .1) * 1.2);
  camera.lookAt(anchor.x * .55, anchor.y * .55, 0);
  stars.rotation.y = T * .01; stars.rotation.x = T * .004;
  composer.render(); requestAnimationFrame(frame);
}

// ---------- boot ----------
new FontLoader().loadAsync('vendor/three/fonts/helvetiker_bold.typeface.json').then(font => {
  setFont(font); $('#loading').remove(); $('#start').disabled = false; $('#start').textContent = '▶ Play the animation';
  go(0); setPlaying(false); requestAnimationFrame(frame);
}).catch(err => { $('#loading').textContent = 'Could not load 3D font: ' + err.message; });
