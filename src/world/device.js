import * as T from 'three';

/* One device that can be any screen. w, h: the body, r: its corner, px: how wide its picture is drawn */
export const SHAPES = { phone: { w: 2.3, h: 4.75, r: 0.36, px: 640 }, tablet: { w: 5.3, h: 3.85, r: 0.3, px: 1100 }, tv: { w: 7.3, h: 4.16, r: 0.13, px: 1600 } };
export const RIM = 0.1;
export const glassOf = kind => (SHAPES[kind].w - RIM * 2) / (SHAPES[kind].h - RIM * 2);
const DEEP = 0.2, SOFT = 0.07, ARC = 12, ROUND = 6;

/* the outline of a rounded rectangle: which corner each point belongs to, and which way it faces */
const outline = []; for (let k = 0; k < 4; k++) for (let j = 0; j <= ARC; j++) { const a = (k + j / ARC) * Math.PI / 2; outline.push([k === 0 || k === 3 ? 1 : -1, k < 2 ? 1 : -1, Math.cos(a), Math.sin(a)]); }
const P = outline.length;

export function createDevice(paneMaterial) {
  /* the edge is a stack of outlines, front to back; the first and last are closed with a fan */
  const rings = []; for (const side of [1, -1]) for (let i = 0; i <= ROUND; i++) { const a = (side > 0 ? 1 - i / ROUND : -i / ROUND) * Math.PI / 2; rings.push([Math.cos(a), Math.sin(a), side * (DEEP / 2 - SOFT)]); }
  const R = rings.length, normals = [], index = [];
  rings.forEach(([c, s]) => outline.forEach(([, , x, y]) => normals.push(x * c, y * c, s))); normals.push(0, 0, 1, 0, 0, -1);
  for (let i = 0; i < R - 1; i++) for (let j = 0; j < P; j++) { const a = i * P + j, b = i * P + (j + 1) % P; index.push(a, a + P, b, b, a + P, b + P); }
  for (let j = 0; j < P; j++) { const n = (j + 1) % P; index.push(R * P, j, n, R * P + 1, (R - 1) * P + n, (R - 1) * P + j); }
  const body = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(normals.length), 3)).setAttribute('normal', new T.Float32BufferAttribute(normals, 3)).setIndex(index);
  const face = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(P * 3 + 3), 3)).setAttribute('normal', new T.Float32BufferAttribute(Array.from({ length: P + 1 }, () => [0, 0, 1]).flat(), 3)).setAttribute('uv', new T.BufferAttribute(new Float32Array(P * 2 + 2), 2)).setIndex(outline.flatMap((_, j) => [P, j, (j + 1) % P]));
  const group = new T.Group(), shell = new T.Mesh(body, new T.MeshPhysicalMaterial({ color: '#4b4a55', metalness: 0.95, roughness: 0.3, clearcoat: 0.5, clearcoatRoughness: 0.2 })), pane = new T.Mesh(face, paneMaterial);
  /* only the reflections of the glass, laid over the picture */
  const glass = new T.Mesh(face, new T.MeshStandardMaterial({ color: '#000', roughness: 0.16, metalness: 0, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); pane.position.z = DEEP / 2 + 0.004; glass.position.z = DEEP / 2 + 0.008; group.add(shell, pane, glass);
  shell.frustumCulled = pane.frustumCulled = glass.frustumCulled = false;

  return {
    group, shell, pane, glass, front: DEEP / 2 + 0.004,
    shape(w, h, r) {
      const p = body.attributes.position, f = face.attributes.position, uv = face.attributes.uv, x = w / 2 - r, y = h / 2 - r, pw = w - RIM * 2, ph = h - RIM * 2, pr = Math.max(0, r - RIM), px = pw / 2 - pr, py = ph / 2 - pr;
      rings.forEach(([c, s, z], i) => outline.forEach(([sx, sy, nx, ny], j) => { const d = r - SOFT + SOFT * c; p.setXYZ(i * P + j, sx * x + nx * d, sy * y + ny * d, z + SOFT * s); })); p.setXYZ(R * P, 0, 0, DEEP / 2); p.setXYZ(R * P + 1, 0, 0, -DEEP / 2);
      outline.forEach(([sx, sy, nx, ny], j) => { const a = sx * px + nx * pr, b = sy * py + ny * pr; f.setXYZ(j, a, b, 0); uv.setXY(j, a / pw + 0.5, b / ph + 0.5); }); uv.setXY(P, 0.5, 0.5);
      p.needsUpdate = f.needsUpdate = uv.needsUpdate = true; body.computeBoundingSphere(); return pw / ph;
    },
  };
}
