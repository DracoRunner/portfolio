import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { PALETTES, fragment, vertex } from './art.js';
import { paintHello } from './ui.js';
import { createDevice, glassOf, RIM, SHAPES } from './device.js';
import { sculpture } from './sculptures.js';

const ROOM = '#0d0c11', GAP = 40, TALL = 10, FAR = 17, DIM = 0.62, REAL = 0.92, KINDS = ['phone', 'tablet', 'tv'], clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
/* A value that glides to its target: it keeps its speed when the target moves, so wheel clicks never show as jerks */
const spring = v => ({ v, speed: 0, to(target, time, dt) { const w = 2 / time, x = this.v - target, k = (this.speed + w * x) * dt, e = Math.exp(-w * dt); this.speed = (this.speed - w * k) * e; this.v = target + (x + k) * e; return this.v; }, set(x) { this.v = x; this.speed = 0; } });

export function createWorld(canvas, { projects, shot, still, onReady, onPick, onInside }) {
  const N = projects.length, renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); renderer.setClearColor(ROOM);
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(32, 1, 0.1, 160), tan = Math.tan(camera.fov * Math.PI / 360);
  const palette = PALETTES.flat().map(c => { const n = parseInt(c.slice(1), 16); return new T.Vector3(n >> 16 & 255, n >> 8 & 255, n & 255).divideScalar(255); });

  /* posters are drawn once into a picture, never again every frame */
  const flat = new T.Scene(), quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms: { uPal: { value: palette }, uId: { value: 0 }, uTime: { value: 4 }, uAspect: { value: 16 / 9 }, uZoom: { value: 1 } } })), flatEye = new T.OrthographicCamera(-1, 1, 1, -1, -1, 1); flat.add(quad);
  const thumbs = (() => { renderer.setPixelRatio(1); renderer.setSize(480, 270, false); return projects.map((_, i) => { quad.material.uniforms.uId.value = i; renderer.render(flat, flatEye); const c = document.createElement('canvas'); c.width = 480; c.height = 270; c.getContext('2d').drawImage(canvas, 0, 0); return c; }); })();
  const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; pm.dispose(); scene.environmentIntensity = 0.55;
  const tint = new T.Color(PALETTES[0][1]), lamp = new T.PointLight(tint, 46, 0, 1.4), key = new T.DirectionalLight('#ffffff', 1.6); scene.add(lamp, key, key.target);
  const glow = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ depthWrite: false, depthTest: false, vertexShader: vertex, uniforms: { uTint: { value: tint }, uAspect: { value: 1 }, uDay: { value: 1 }, uMid: { value: new T.Vector2(0.5, 0.5) } }, fragmentShader: 'varying vec2 vUv; uniform vec3 uTint; uniform vec2 uMid; uniform float uAspect, uDay;\nvoid main() { vec2 q = (vUv - uMid) * vec2(min(uAspect, 1.5), 1.0); float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;\nfloat k = exp(-dot(q, q) * 6.5); vec3 night = vec3(0.0040, 0.0037, 0.0056) + uTint * 0.15 * k, day = mix(vec3(0.775, 0.775, 0.755), vec3(0.965), k); gl_FragColor = vec4(mix(night, day, uDay), 1.0);\n#include <colorspace_fragment>\ngl_FragColor.rgb += n / 255.0; }' })); glow.renderOrder = -1; glow.frustumCulled = false; scene.add(glow);

  const shade = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: vertex, uniforms: { uK: { value: 1 } }, fragmentShader: 'varying vec2 vUv; uniform float uK; void main() { vec2 q = (vUv - 0.5) * 2.0; gl_FragColor = vec4(0.0, 0.0, 0.0, uK * 0.34 * exp(-dot(q, q) * 4.5) * smoothstep(1.0, 0.7, length(q))); }' })); scene.add(shade);

  /* pictures of the real products */
  const loader = new T.TextureLoader(), photos = {}, photo = name => { if (!photos[name]) { photos[name] = loader.load(shot(name), t => !dead && renderer.initTexture(t)); photos[name].anisotropy = 8; } return photos[name]; };
  /* a screen showing one picture, or fading from A to B; each fills the glass without being stretched */
  const picture = (map, dim = 1) => new T.ShaderMaterial({ vertexShader: vertex, uniforms: { uA: { value: map }, uB: { value: map }, uFitA: { value: new T.Vector2(1, 1) }, uFitB: { value: new T.Vector2(1, 1) }, uAtA: { value: new T.Vector2(0.5, 0.5) }, uAtB: { value: new T.Vector2(0.5, 0.5) }, uMix: { value: 1 }, uDim: { value: dim } }, fragmentShader: 'varying vec2 vUv; uniform sampler2D uA, uB; uniform vec2 uFitA, uFitB, uAtA, uAtB; uniform float uMix, uDim;\nvoid main() { vec3 a = texture2D(uA, (vUv - 0.5) * uFitA + uAtA).rgb, b = texture2D(uB, (vUv - 0.5) * uFitB + uAtB).rgb; gl_FragColor = vec4(pow(mix(a, b, uMix) * uDim, vec3(2.2)), 1.0);\n#include <colorspace_fragment>\n}' });
  const cover = (fit, at, glass, kind) => { const own = glassOf(kind); fit.set(Math.min(1, glass / own), Math.min(1, own / glass)); at.set(0.5, 0.5); };
  /* only the artwork of a TV picture, without the product's own words */
  const closeUp = (fit, at, glass, { x, y, w, tallX }) => { const own = glassOf('tv'), wide = Math.min(glass < 0.9 ? 1 : w, glass / own), high = wide * own / glass; fit.set(wide, high); at.set(clamp(glass < 0.9 ? tallX : x, wide / 2, 1 - wide / 2), clamp(1 - y, high / 2, 1 - high / 2)); };
  /* a live project fills the wall of its room; the same product on a smaller screen floats in front */
  const showcase = ({ name, front }) => { const d = createDevice(picture(photo(`${name}-${front}`))), { w, h, r } = SHAPES[front]; d.shape(w, h, r); d.glass.visible = false; return { group: d.group, size: front === 'phone' ? 0.74 : 0.52, x: front === 'phone' ? 0.285 : 0.25, screen: true, tilt: 0.05, update() {} }; };

  /* 1. one device, any screen */
  const device = createDevice(picture(null)), look = device.pane.material.uniforms, pictures = {}; scene.add(device.group);
  const draw = () => {
    for (const k of KINDS) pictures[k] = photo(`sky-${k}`);
    const c = document.createElement('canvas'), ctx = c.getContext('2d'), u = quad.material.uniforms; c.width = 640; c.height = Math.round(640 / glassOf('phone')); u.uId.value = 0; u.uAspect.value = c.width / c.height; renderer.setSize(c.width, c.height, false); renderer.render(flat, flatEye); ctx.drawImage(canvas, 0, 0); paintHello(ctx);
    pictures.hello = new T.CanvasTexture(c); pictures.hello.anisotropy = 8;
  };

  /* 2. the corridor: one giant screen per project, with its object standing in front of it. Two drawn posters are enough: this room and the next */
  const hall = new T.Group(), frameMat = new T.MeshPhysicalMaterial({ color: '#2b2933', metalness: 0.7, roughness: 0.3, clearcoat: 0.6 }), unit = new T.PlaneGeometry(1, 1), box = new RoundedBoxGeometry(1, 1, 1, 3, 0.02); hall.position.x = 400; scene.add(hall);
  const slots = [0, 1].map(() => ({ id: -1, target: new T.WebGLRenderTarget(8, 8, { depthBuffer: false }) }));
  const rooms = projects.map((_, i) => { const g = new T.Group(), pane = new T.Mesh(unit, picture(slots[i % 2].target.texture, DIM)), frame = new T.Mesh(box, frameMat); g.position.z = -i * GAP; g.add(pane, frame); hall.add(g); g.visible = false; return { g, pane, frame, thing: null }; });
  const furnish = i => { const r = rooms[i]; if (!r || r.thing) return; const live = projects[i].live; r.thing = live ? showcase(live) : sculpture(i); r.stand = new T.Group(); r.stand.add(r.thing.group); r.g.add(r.stand); wall(i); };
  const wall = i => { const live = projects[i].live, u = rooms[i].pane.material.uniforms; if (!live || !rooms[i].thing) return; u.uB.value = photo(`${live.name}-tv`); u.uA.value = i ? u.uB.value : pictures[entry()]; u.uDim.value = REAL; cover(u.uFitA.value, u.uAtA.value, W / H, entry()); closeUp(u.uFitB.value, u.uAtB.value, W / H, live.art); };
  const hang = i => { const slot = slots[i % 2]; if (!rooms[i] || projects[i].live || slot.id === i) return; slot.id = i; const u = quad.material.uniforms; u.uId.value = i; u.uAspect.value = W / H; u.uZoom.value = zoom(); renderer.setRenderTarget(slot.target); renderer.render(flat, flatEye); renderer.setRenderTarget(null); };

  let W = 0, H = 0, at = {}, time = 4, last = 0, screen = 0, playing = true, seenOnce = false, dead = false, ratio = 1, best = 2, slow = 0, frames = 0, shown = '', from = '', wasHall = false; const near = spring(0);
  let turn = 0, turning = 0, down = null, where = 'home', wantX = 0, wantY = 0; const fly = spring(0), s = spring(0), leanX = spring(0), leanY = spring(0), spin = spring(0), rise = spring(still ? 0 : 1), size = { w: spring(SHAPES.phone.w), h: spring(SHAPES.phone.h), r: spring(SHAPES.phone.r) };
  const ray = new T.Raycaster(), point = new T.Vector2(9, 9), v1 = new T.Vector3(), v2 = new T.Vector3(), q1 = new T.Quaternion(), hue = new T.Color(), byId = id => document.getElementById(id), root = document.documentElement;
  const upright = () => W / H < 0.9, entry = () => (upright() ? 'phone' : 'tv'), zoom = () => Math.min(1, glassOf(entry()) / (W / H));

  /* where things are on the page: read when the layout changes, not on every frame */
  const measure = () => {
    const w = innerWidth, h = canvas.parentElement.clientHeight, spot = id => { const el = byId(id), a = el.firstElementChild.getBoundingClientRect(), b = el.querySelector('.stage').getBoundingClientRect(); return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2, w: b.width, h: b.height }; }, work = byId('work'), contact = byId('contact');
    at = { top: work.offsetTop, len: work.offsetHeight - innerHeight, workEnd: work.offsetTop + work.offsetHeight, contact: contact.offsetTop, home: spot('home'), end: spot('contact') };
    if (w !== W || h !== H) { W = w; H = h; resize(); }
  };
  const resize = () => {
    ratio = Math.min(devicePixelRatio, best, Math.max(1, Math.sqrt(5.5e6 / (W * H)))); if (best < 1) ratio = best; renderer.setPixelRatio(ratio); renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
    const wide = TALL * W / H; for (const r of rooms) { r.pane.scale.set(wide, TALL, 1); r.frame.scale.set(wide + 0.36, TALL + 0.36, 0.5); r.frame.position.z = -0.27; } for (const slot of slots) { slot.target.setSize(Math.round(W * ratio), Math.round(H * ratio)); slot.id = -1; } rooms.forEach((_, i) => wall(i));
  };

  /* the page's words follow the camera, not the scroll: the landing waits until we are out of the screen, the projects until we are in it */
  let told = '', inside = null;
  const tell = (away, arrived) => { const id = `${away.toFixed(2)} ${arrived.toFixed(2)}`; if (id !== told) { told = id; byId('home').style.setProperty('--away', away.toFixed(2)); byId('work').style.setProperty('--arrived', arrived.toFixed(2)); } if (inside !== arrived > 0.3) onInside(inside = arrived > 0.3); };

  function frame(now) {
    const raw = (now - last) / 1000, dt = Math.min(raw, 0.05); last = now;
    const y = scrollY, ending = y > at.contact - H, seen = y < at.workEnd || ending;
    canvas.style.visibility = seen ? '' : 'hidden'; if (!seen) { seenOnce = false; return; }
    const jump = !seenOnce || still; seenOnce = true;

    /* the scroll only says where to go; the springs decide how to get there */
    const f = clamp((y - at.top) / Math.max(1, at.len)) * N, step = Math.min(N - 1, Math.floor(f)), goal = step + (step && !still ? (f - step) * 0.05 : 0), dive = ending ? 0 : clamp((y - H * 0.05) / (at.top - H * 0.05));
    if (jump || ending) { fly.set(still ? Math.round(dive) : dive); s.set(goal); }
    else {
      const back = fly.v > 0.999 && s.v > 0.002; fly.to(back ? 1 : dive, 0.34, dt); if (Math.abs(fly.v - dive) < 0.0008 && Math.abs(fly.speed) < 0.01) fly.set(dive);
      if (fly.v > 0.999) { const far = goal - s.v; if (Math.abs(far) > 2.5) s.v += Math.trunc(far) - Math.sign(far) * 2; s.to(goal, y < at.top ? 0.2 : 0.62, dt); if (Math.abs(s.v - goal) < 0.0004) s.set(goal); } else s.set(0);
    }
    const inHall = !ending && fly.v > 0.999, e = ease(clamp(fly.v)); where = ending ? 'contact' : inHall ? 'work' : fly.v < 0.1 ? 'home' : 'flight';
    if (!ending) tell(clamp(e / 0.3), clamp((e - 0.6) / 0.35));
    if (playing && !still) time += dt; leanX.to(wantX, 0.5, dt); leanY.to(wantY, 0.5, dt);
    const c = palette[(inHall ? Math.round(s.v) : 0) * 4 + 1]; tint.lerp(hue.setRGB(c.x, c.y, c.z, T.SRGBColorSpace), jump ? 1 : 1 - Math.exp(-4 * dt)); lamp.color.copy(tint);
    device.group.visible = shade.visible = !inHall; glow.material.uniforms.uDay.value = inHall ? 0 : 1; hall.visible = inHall; const mid = glow.material.uniforms.uMid.value;

    if (inHall) {
      const i = Math.min(N - 1, Math.floor(s.v)), go = s.v - i, stand = TALL / (2 * tan) * 0.985, calmLean = 1 - Math.min(1, Math.abs(s.speed)); mid.set(0.5, 0.5);
      camera.position.set(400 + leanX.v * 0.4 * calmLean, leanY.v * 0.25 * calmLean, stand - s.v * GAP); camera.rotation.set(0, 0, 0); if (!wasHall) near.set(jump ? 1 : 0); near.to(1, 0.32, dt); rooms[0].pane.material.uniforms.uMix.value = near.v; furnish(i); furnish(i + 1); hang(i); hang(i + 1);
      if (!down) spin.to(0, 0.9, dt); turning = mix(turning, 0, 1 - Math.exp(-2 * dt)); turn += (turning + (playing && !still ? 0.2 : 0)) * dt;
      rooms.forEach((r, n) => {
        const on = n === i ? camera.position.z > r.g.position.z + 0.05 : n === i + 1 && go > 0; r.g.visible = on; if (!on) return;
        const screen = r.thing.screen, big = (upright() ? 0.54 * Math.min(1, W / H / 0.56) : clamp(W / H / 1.6, 0.6, 1.08) * (H < 500 ? 0.85 : 1.22)) * (r.thing.size || 1);
        r.stand.visible = !(screen && upright()); r.stand.position.set(upright() ? 0 : TALL * W / H * (r.thing.x || 0.2), upright() ? TALL * 0.262 : H < 500 ? 0.4 : 0.85, 3); r.stand.scale.setScalar(big); r.stand.rotation.set((r.thing.tilt || 0.12) - leanY.v * 0.2, (screen ? -0.34 + Math.sin(time * 0.45) * 0.08 * !still + spin.v : turn) + (still ? 0 : (n - s.v) * 0.5) + leanX.v * (screen ? 0.2 : 0.35), 0); r.thing.update(time);
      });
    } else {
      const kind = ending ? 'phone' : e > 0.02 ? entry() : KINDS[screen], name = ending ? 'hello' : kind, home = projects[0].live, d = SHAPES[kind], r = d.r * (1 - e * 0.9) + 0.01;
      if (jump) { size.w.set(d.w); size.h.set(d.h); size.r.set(r); } else { size.w.to(d.w, 0.42, dt); size.h.to(d.h, 0.42, dt); size.r.to(r, 0.42, dt); }
      const glass = device.shape(size.w.v, size.h.v, Math.max(0.075, size.r.v)), next = pictures[name];
      /* the picture for the new shape fades in while the device is still changing */
      if (jump) { shown = from = name; look.uA.value = look.uB.value = next; look.uMix.value = 1; }
      else if (wasHall) { shown = from = 'art'; look.uA.value = look.uB.value = photo(`${home.name}-tv`); look.uMix.value = 1; } // coming back out of the first room
      else if (shown !== name && look.uMix.value === 1 && next.image) { from = shown; shown = name; look.uA.value = look.uB.value; look.uB.value = next; look.uMix.value = 0; }
      look.uMix.value = Math.min(1, look.uMix.value + dt * 2.2); for (const [k, n] of [['A', from], ['B', shown]]) { const fit = look[`uFit${k}`].value, at2 = look[`uAt${k}`].value; n === 'art' ? closeUp(fit, at2, glass, home.art) : cover(fit, at2, glass, n === 'hello' ? 'phone' : n); } look.uDim.value = mix(1, REAL, clamp((e - 0.75) / 0.25)); device.glass.material.opacity = 1 - clamp((e - 0.5) / 0.4);

      const spot = ending ? at.end : at.home, px = 2 * tan * FAR / H, scale = Math.min(spot.w / (ending ? 3 : 7.3), spot.h / 4.85) * px, cy = ending ? at.contact - y + spot.y : spot.y; rise.to(0, 1.1, dt); if (!down) spin.to(0, 0.9, dt);
      camera.position.set(0, 0, FAR); camera.rotation.set(0, 0, 0); camera.updateMatrixWorld(); const g = device.group, sway = still || ending ? 0 : 1;
      g.position.set((spot.x - W / 2) * px, (H / 2 - cy) * px + Math.sin(time * 0.7) * 0.07 * sway - rise.v * 1.6, -rise.v * 3); g.scale.setScalar(scale); g.rotation.set(0.06 - leanY.v * 0.16, (upright() ? -0.24 : -0.4) + Math.sin(time * 0.45) * 0.07 * sway + leanX.v * 0.24 + spin.v - rise.v * 1.7, 0.012);
      mid.set(spot.x / W, 1 - cy / H);
      shade.position.set(g.position.x, g.position.y - (size.h.v / 2 + 0.42) * scale, -1); shade.scale.set(size.w.v * scale * 1.5, scale * 1.15, 1); shade.material.uniforms.uK.value = 1 - clamp(e * 4);
      if (e > 0) { const dist = Math.min((size.h.v - RIM * 2) / (2 * tan), (size.w.v - RIM * 2) / (2 * tan * W / H)) * 0.985; v1.set(0, 0, FAR - dist - device.front); g.position.lerp(v1, e); g.scale.setScalar(mix(scale, 1, e)); g.quaternion.slerp(q1, ease(clamp(e * 1.15))); mid.lerp(v2.set(0.5, 0.5, 0), e); }
    }
    wasHall = inHall; camera.updateMatrixWorld(); const cx = camera.position.x, cz = camera.position.z; lamp.position.set(cx - 5, 3, inHall ? cz - 8 : -5); key.position.set(cx + 5, 8, cz + 2); key.target.position.set(cx + 2, 0, cz - 14); key.target.updateMatrixWorld();
    const back = 120, tall = 2 * tan * back; glow.scale.set(tall * W / H * 1.02, tall * 1.02, 1); glow.position.set(cx, camera.position.y, cz - back); glow.material.uniforms.uAspect.value = W / H; renderer.render(scene, camera);
    slow += raw; if (++frames === 45) { if (slow / 45 > 0.024 && raw < 1 && ratio > 0.75) { best = Math.max(0.75, ratio * 0.8); resize(); } slow = frames = 0; } // a slow machine gets fewer pixels
  }

  /* build the objects one by one while the visitor is still reading, so none of them stutters in later */
  const warm = i => { if (dead || i === N) return; furnish(i); const { g, stand } = rooms[i], was = [hall.visible, g.visible]; hall.visible = g.visible = true; renderer.compile(stand, camera, scene); [hall.visible, g.visible] = was; setTimeout(warm, 250, i + 1); };

  /* turn the device, or a project's object, by dragging */
  const own = e => e.target.closest?.('a, button, dialog, .nav, .remote'), over = () => { if (!device.group.visible) return false; ray.setFromCamera(point, camera); return ray.intersectObject(device.shell).length > 0; };
  const aim = e => point.set(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2), can = e => !own(e) && (where === 'work' ? upright() ? e.clientY < H * 0.45 : e.clientX > W * 0.55 && e.clientY < H * 0.68 : where !== 'flight' && seenOnce && over());
  const move = e => {
    aim(e); if (e.pointerType === 'mouse') { if (playing) { wantX = point.x; wantY = point.y; } if (!down) root.classList.toggle('can-grab', can(e)); }
    if (!down) return; const dx = e.clientX - down.x, gone = Math.max(1, e.timeStamp - down.t); down.far = Math.max(down.far, Math.abs(e.clientX - down.x0)); down.x = e.clientX; down.t = e.timeStamp;
    if (down.far > 4) { if (where === 'work') { turn += dx * 0.008; turning = mix(turning, dx / gone * 8, 0.4); spin.v += dx * 0.006; } else { spin.v += dx * 0.007; spin.speed = mix(spin.speed, dx / gone * 7, 0.4); } }
  };
  const press = e => { aim(e); if (e.button || !can(e)) return; down = { x: e.clientX, x0: e.clientX, t: e.timeStamp, far: 0 }; if (e.pointerType === 'mouse') e.preventDefault(); root.classList.add('is-grabbing'); };
  const drop = e => { if (!down) return; const tap = e.type === 'pointerup' && down.far < 6 && where === 'home'; down = null; spin.v = Math.atan2(Math.sin(spin.v), Math.cos(spin.v)); root.classList.remove('is-grabbing'); if (tap) onPick(); };
  addEventListener('pointermove', move, { passive: true }); addEventListener('pointerdown', press); addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  const watch = new ResizeObserver(measure);
  Promise.all(['800 40px', '600 20px'].map(f => document.fonts.load(`${f} "Archivo Variable"`))).catch(() => {}).then(() => { if (dead) return; draw(); onReady(thumbs.map(c => c.toDataURL('image/jpeg', 0.86))); measure(); watch.observe(document.body); watch.observe(canvas.parentElement); last = performance.now(); renderer.setAnimationLoop(frame); setTimeout(warm, 2200, 0); });
  return {
    setScreen: i => { screen = i; }, setPlaying: v => { playing = v; if (!v) wantX = wantY = 0; },
    destroy() { dead = true; renderer.setAnimationLoop(null); watch.disconnect(); removeEventListener('pointermove', move); removeEventListener('pointerdown', press); removeEventListener('pointerup', drop); removeEventListener('pointercancel', drop); root.classList.remove('can-grab', 'is-grabbing'); scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.(); }); quad.geometry.dispose(); quad.material.dispose(); [...Object.values(pictures), ...Object.values(photos)].forEach(p => p.dispose()); slots.forEach(o => o.target.dispose()); scene.environment.dispose(); scene.clear(); renderer.dispose(); },
  };
}
