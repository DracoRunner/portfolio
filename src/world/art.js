/* One poster per project, drawn on the GPU so the same picture is sharp on every screen shape. Order follows projectsContent. */
export const PALETTES = [
  ['#3b1226', '#c2385a', '#ffb08a', '#fff0d2'], // horizon
  ['#4a120a', '#f4511e', '#ffc044', '#fff0d0'], // broadcast rings
  ['#2f2503', '#d9a400', '#ffdc5e', '#fff6d6'], // frames inside frames
  ['#03312e', '#0f9a80', '#96e2b0', '#f6f2c4'], // territories
  ['#2b2140', '#ff705c', '#ffd0b8', '#8fa0ff'], // component blocks
  ['#0c3a58', '#3fa6dc', '#cfeeff', '#ffffff'], // ruled paper
  ['#1d222b', '#dc3129', '#95a2b3', '#f2f1ec'], // rails
  ['#0d2a18', '#2c8a44', '#a5d84e', '#f7f8f0'], // fairway
];

export const vertex = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

export const fragment = /* glsl */ `
varying vec2 vUv;
uniform vec3 uPal[32];
uniform float uId, uTime, uAspect, uZoom;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
vec3 pick(int id, float n) { return uPal[id * 4 + int(mod(n, 4.0))]; }
float edge(float d) { return step(0.0, d); }

vec3 art(int id, vec2 q, float t) {
  vec3 a = uPal[id * 4], b = uPal[id * 4 + 1], c = uPal[id * 4 + 2], d = uPal[id * 4 + 3];
  if (id == 0) {
    float sun = 1.0 - edge(length(q - vec2(0.2, 0.06)) - 0.25);
    if (q.y > -0.08) { vec3 sky = mix(b, a, clamp(floor((q.y + 0.08) * 11.0) / 6.0, 0.0, 1.0)); return mix(sky, mix(c, d, smoothstep(0.0, 0.3, q.y)), sun); }
    float depth = -0.08 - q.y, line = step(0.42, fract(depth * 26.0 / (0.35 + depth) - t * 0.25));
    float glint = 1.0 - edge(abs(q.x - 0.2 + 0.03 * sin(depth * 60.0 + t)) - 0.23 + depth * 0.25);
    return mix(a, mix(b * 0.75, c, glint), line);
  }
  if (id == 1) {
    float r = length(q - vec2(0.42, -0.34)); return pick(id, floor(r * 9.0 - t * 0.22) + 400.0);
  }
  if (id == 2) {
    vec2 p = abs(q - vec2(0.18 * sin(t * 0.21), 0.08 * cos(t * 0.17))); float r = max(p.x * 0.62, p.y); return pick(id, floor(r * 13.0 - t * 0.2) + 400.0);
  }
  if (id == 3) {
    vec2 p = q * 4.2 + 7.0, cell = floor(p); float best = 9.0, second = 9.0; vec2 who = cell;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 n = cell + vec2(x, y); vec2 o = n + 0.5 + 0.36 * sin(t * 0.35 + 6.28 * vec2(hash(n), hash(n + 3.7))); float r = length(p - o); if (r < best) { second = best; best = r; who = n; } else if (r < second) second = r; }
    float h = hash(who + 1.3); vec3 land = h < 0.4 ? b : h < 0.66 ? mix(a, b, 0.45) : h < 0.88 ? c : d;
    return mix(mix(land, a, 1.0 - edge(second - best - 0.07)), a, 1.0 - edge(best - 0.09));
  }
  if (id == 4) {
    vec2 p = q * 5.0 + 20.0, cell = floor(p), f = fract(p); float turn = floor(t * 0.18 + hash(cell + 9.0) * 6.0), h = hash(cell + turn), k = hash(cell * 1.7 + turn);
    vec3 back = k < 0.45 ? a : k < 0.65 ? b : k < 0.85 ? c : d, front = k < 0.45 ? b : k < 0.65 ? c : k < 0.85 ? a : a; vec2 g = h < 0.25 ? f : h < 0.5 ? 1.0 - f : h < 0.75 ? vec2(f.x, 1.0 - f.y) : vec2(1.0 - f.x, f.y);
    float shape = k < 0.3 ? length(g) - 0.98 : k < 0.6 ? length(f - 0.5) - 0.36 : k < 0.8 ? g.x + g.y - 1.0 : g.x - 0.5; return mix(front, back, edge(shape));
  }
  if (id == 5) {
    float y = q.y + 0.07 * sin(q.x * 3.2 + t * 0.35) + 0.03 * sin(q.x * 7.0 - t * 0.25), n = floor(y * 17.0), w = 0.18 + 0.62 * hash(vec2(n, 2.0));
    vec3 paper = mix(a, mix(b, c, hash(vec2(n, 5.0))), 1.0 - edge(fract(y * 17.0) - w)); float r = length(q - vec2(0.36, 0.1)) - 0.27; return mix(mix(d, b, 1.0 - edge(fract(y * 17.0) - 0.3)), paper, edge(r));
  }
  if (id == 6) {
    float y = 0.42 - q.y; if (y < 0.0) return mix(a, c, 0.18); float x = (q.x - 0.12) / (y + 0.02), lane = floor(x * 1.6 + 0.5), rail = 1.0 - edge(abs(fract(x * 1.6 + 0.5) - 0.5) - 0.41);
    float tie = step(0.55, fract(1.1 / (y + 0.05) + t * 0.5)); vec3 ground = mix(mix(a, c, 0.32), a, tie); if (lane == 0.0) ground = mix(b, b * 0.72, tie); return mix(d, ground, rail);
  }
  /* mown stripes, and a ball the size of the screen */
  float mow = q.x * 0.8 + q.y * 0.45 + 0.05 * sin(q.y * 4.0); vec3 grass = mix(a, b, 0.35 + 0.4 * step(0.5, fract(mow * 5.0))); if (q.y < -0.3 + 0.05 * sin(q.x * 3.0)) grass = mix(b, c, 0.35 + 0.3 * step(0.5, fract(mow * 5.0)));
  vec2 p = q - vec2(0.34, 0.02); if (length(p) > 0.33) return grass;
  vec2 g = p * 17.0; g.x += 0.5 * mod(floor(g.y), 2.0); return mix(d, mix(d, a, 0.2), 1.0 - edge(length(fract(g) - 0.5) - 0.34));
}

void main() {
  vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0) * uZoom;
  int id = int(uId); vec2 dx = dFdx(q), dy = dFdy(q); vec3 col = vec3(0.0); // four samples a pixel keep the hard edges smooth
  col += art(id, q + dx * 0.125 + dy * 0.375, uTime); col += art(id, q - dx * 0.125 - dy * 0.375, uTime);
  col += art(id, q + dx * 0.375 - dy * 0.125, uTime); col += art(id, q - dx * 0.375 + dy * 0.125, uTime);
  gl_FragColor = vec4(col * 0.25, 1.0);
}`;
