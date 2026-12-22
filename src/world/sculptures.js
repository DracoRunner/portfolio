import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { PALETTES } from './art.js';

/* One solid object per project, about 4 units tall, in the colours of its poster. Each returns { group, update(t) }. */
const paint = (color, o = {}) => new T.MeshPhysicalMaterial({ color, roughness: 0.28, metalness: 0.05, clearcoat: 0.9, clearcoatRoughness: 0.18, ...o });
const dummy = new T.Object3D(), hue = new T.Color();
const many = (geometry, material, n) => { const m = new T.InstancedMesh(geometry, material, n); m.frustumCulled = false; return m; };
const place = (mesh, i, x, y, z, s = 1, rx = 0, ry = 0, rz = 0) => { dummy.position.set(x, y, z); dummy.rotation.set(rx, ry, rz); typeof s === 'number' ? dummy.scale.setScalar(s) : dummy.scale.set(...s); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix); };

const make = [
  /* a sun going down into moving water */
  ([a, b, c, d]) => {
    const group = new T.Group(), sun = new T.Mesh(new T.SphereGeometry(1.35, 48, 32), paint(c, { emissive: c, emissiveIntensity: 0.35 })), sea = many(new RoundedBoxGeometry(1, 0.17, 1.5, 3, 0.07), paint(b), 9), foam = many(new RoundedBoxGeometry(1, 0.17, 1.52, 3, 0.07), paint(d), 4); group.add(sun, sea, foam);
    return { group, update(t) { sun.position.y = 0.55 + Math.sin(t * 0.6) * 0.28; for (let i = 0; i < 9; i++) place(sea, i, Math.sin(t * 1.1 + i * 0.75) * 0.34, -0.5 - i * 0.21, Math.cos(t * 0.8 + i) * 0.12, [4.3 - i * 0.34, 1, 1]); for (let i = 0; i < 4; i++) place(foam, i, Math.sin(t * 1.1 + i * 1.5 + 0.7) * 0.6, -0.605 - i * 0.42, 0.14, [1.7 - i * 0.3, 0.72, 1]); sea.instanceMatrix.needsUpdate = foam.instanceMatrix.needsUpdate = true; } };
  },
  /* broadcast rings turning inside each other */
  ([a, b, c, d]) => {
    const group = new T.Group(), rings = [0.42, 0.8, 1.18, 1.56, 1.94].map((r, i) => { const m = new T.Mesh(new T.TorusGeometry(r, 0.17, 20, 72), paint([d, b, c, d, b][i])); group.add(m); return m; }); group.add(new T.Mesh(new T.SphereGeometry(0.22, 24, 16), paint(c)));
    return { group, update(t) { rings.forEach((m, i) => m.rotation.set(t * (0.5 - i * 0.06), t * (0.22 + i * 0.05) + i * 0.5, 0)); } };
  },
  /* the same frame in every size, twisting into a tunnel */
  ([a, b, c, d]) => {
    const frame = new T.Shape(), hole = new T.Path(), box = (p, w, h, r) => { p.moveTo(-w + r, -h); p.lineTo(w - r, -h); p.quadraticCurveTo(w, -h, w, -h + r); p.lineTo(w, h - r); p.quadraticCurveTo(w, h, w - r, h); p.lineTo(-w + r, h); p.quadraticCurveTo(-w, h, -w, h - r); p.lineTo(-w, -h + r); p.quadraticCurveTo(-w, -h, -w + r, -h); };
    box(frame, 2.4, 1.5, 0.22); box(hole, 2.14, 1.24, 0.12); frame.holes.push(hole); const g = new T.ExtrudeGeometry(frame, { depth: 0.2, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }), group = new T.Group();
    const all = Array.from({ length: 8 }, (_, i) => { const m = new T.Mesh(g, paint([b, c, d][i % 3])); m.scale.setScalar(1 - i * 0.115); group.add(m); return m; });
    return { group, update(t) { all.forEach((m, i) => { m.rotation.z = Math.sin(t * 0.55 - i * 0.28) * 0.75; m.position.z = 1.2 - i * 0.42 + Math.sin(t * 0.8 + i * 0.5) * 0.12; }); } };
  },
  /* sales territories: a map whose columns rise and fall */
  ([a, b, c, d]) => {
    const cells = []; for (let q = -3; q <= 3; q++) for (let r = -3; r <= 3; r++) if (Math.abs(q + r) <= 3) cells.push([(q + r / 2) * 0.72, r * 0.624, q * 7 + r * 3]);
    const group = new T.Group(), map = many(new T.CylinderGeometry(0.385, 0.385, 1, 6), paint('#bdbdbd', { roughness: 0.5, clearcoat: 0.25 }), cells.length), pins = [5, 17, 30].map(n => { const p = new T.Group(), ball = new T.Mesh(new T.SphereGeometry(0.24, 24, 16), paint('#ff6a4d')), tip = new T.Mesh(new T.ConeGeometry(0.13, 0.5, 20), paint('#ff6a4d')); tip.rotation.x = Math.PI; tip.position.y = -0.34; p.add(ball, tip); group.add(p); return [p, n]; });
    cells.forEach((c2, i) => map.setColorAt(i, hue.set([b, c, d, b, c][Math.abs(c2[2]) % 5]))); group.add(map);
    const tall = (i, t) => 0.7 + 0.55 * Math.sin(t * 0.9 + cells[i][0] * 1.4 + cells[i][1] * 1.1);
    return { group, tilt: 0.95, update(t) { cells.forEach(([x, z], i) => { const h = tall(i, t); place(map, i, x, h / 2 - 0.8, z, [1, h, 1]); }); map.instanceMatrix.needsUpdate = true; pins.forEach(([p, n]) => p.position.set(cells[n][0], tall(n, t) - 0.1 + Math.abs(Math.sin(t * 2 + n)) * 0.18, cells[n][1])); } };
  },
  /* a component library: one cube that comes apart into its parts */
  ([a, b, c, d]) => {
    const group = new T.Group(), blocks = many(new RoundedBoxGeometry(0.92, 0.92, 0.92, 3, 0.14), paint('#fff'), 27); let n = 0; const at = []; for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) { at.push([x, y, z]); blocks.setColorAt(n, hue.set([b, c, d, '#f5f2ec'][(x * 5 + y * 3 + z * 7 + 30) % 4])); n++; } group.add(blocks);
    return { group, tilt: 0.45, update(t) { const open = 0.96 + 0.5 * Math.pow(Math.max(0, Math.sin(t * 0.75)), 2); at.forEach(([x, y, z], i) => place(blocks, i, x * open, y * open, z * open, 1, (open - 0.96) * x * 1.2, (open - 0.96) * y * 1.2, 0)); blocks.instanceMatrix.needsUpdate = true; } };
  },
  /* forms and filings: a fan of sheets in a breeze */
  ([a, b, c, d]) => {
    const group = new T.Group(), sheets = many(new RoundedBoxGeometry(2.5, 3.3, 0.05, 2, 0.025), paint('#fff', { roughness: 0.5 }), 13); for (let i = 0; i < 13; i++) sheets.setColorAt(i, hue.set([d, c, b][i % 3])); group.add(sheets);
    return { group, tilt: 0.25, update(t) { for (let i = 0; i < 13; i++) { const k = i - 6, s = Math.sin(t * 0.8 + i * 0.36); place(sheets, i, k * 0.13, s * 0.3, -k * 0.25, 1, 0, 0.32 + s * 0.12, k * -0.055 + s * 0.05); } sheets.instanceMatrix.needsUpdate = true; } };
  },
  /* a train that never stops */
  ([a, b, c, d]) => {
    const group = new T.Group(), R = 1.75, steel = paint(c, { metalness: 0.9, roughness: 0.25 }); for (const r of [R - 0.24, R + 0.24]) { const rail = new T.Mesh(new T.TorusGeometry(r, 0.045, 10, 96), steel); rail.rotation.x = Math.PI / 2; group.add(rail); }
    const ties = many(new T.BoxGeometry(0.86, 0.07, 0.16), paint('#4a515e', { clearcoat: 0 }), 34); for (let i = 0; i < 34; i++) { const w = i / 34 * Math.PI * 2; place(ties, i, Math.cos(w) * R, -0.09, Math.sin(w) * R, 1, 0, -w, 0); } group.add(ties);
    const cars = many(new T.CapsuleGeometry(0.27, 0.42, 8, 20), paint(b), 5), glass = many(new T.CapsuleGeometry(0.275, 0.3, 8, 20), paint('#141820', { roughness: 0.08 }), 5); group.add(cars, glass);
    return { group, tilt: 0.55, size: 1.12, update(t) { for (let i = 0; i < 5; i++) { const w = -t * 0.9 + i * 0.44, x = Math.cos(w) * R, z = Math.sin(w) * R; place(cars, i, x, 0.3, z, 1, Math.PI / 2, 0, w); place(glass, i, x, 0.4, z, [0.93, 0.93, 0.93], Math.PI / 2, 0, w); } cars.instanceMatrix.needsUpdate = glass.instanceMatrix.needsUpdate = true; } };
  },
  /* a ball on its tee, and the grip of a club */
  ([a, b, c, d]) => {
    const group = new T.Group(), skin = new T.SphereGeometry(1.3, 180, 120), at = skin.attributes.position, v = new T.Vector3(), pits = Array.from({ length: 280 }, (_, i) => { const y = 1 - (i + 0.5) / 140, r = Math.sqrt(1 - y * y), w = i * 2.39996; return new T.Vector3(Math.cos(w) * r, y, Math.sin(w) * r); });
    for (let i = 0; i < at.count; i++) { v.fromBufferAttribute(at, i).normalize(); let near = -1; for (const p of pits) near = Math.max(near, v.dot(p)); const k = Math.min(1, Math.acos(Math.min(1, near)) / 0.1); v.multiplyScalar(1.3 - 0.04 * (1 - k * k)); at.setXYZ(i, v.x, v.y, v.z); } skin.computeVertexNormals();
    const ball = new T.Mesh(skin, paint(d, { roughness: 0.35 })), tee = new T.Mesh(new T.CylinderGeometry(0.46, 0.13, 1.5, 40), paint('#ff5a2b')); ball.position.set(-0.6, 0.6, 0); tee.position.set(-0.6, -1.36, 0);
    const club = new T.Group(), rubber = new T.Mesh(new T.CylinderGeometry(0.36, 0.25, 3.9, 40), paint('#1b1d1c', { roughness: 0.75, clearcoat: 0.1 })), cap = new T.Mesh(new T.SphereGeometry(0.36, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), rubber.material), grooves = many(new T.TorusGeometry(1, 0.045, 10, 40), paint(c), 9); cap.scale.y = 0.35; cap.position.y = 1.95; for (let i = 0; i < 9; i++) { const y = 1.5 - i * 0.37, r = 0.305 + y / 3.9 * 0.11; place(grooves, i, 0, y, 0, [r, r, 1], Math.PI / 2); } club.add(rubber, cap, grooves); club.position.set(1.35, -0.1, -0.3); club.rotation.z = -0.24; group.add(ball, tee, club);
    return { group, tilt: 0.16, update(t) { ball.rotation.y = t * 0.3; } };
  },
];

export const sculpture = i => { const s = make[i](PALETTES[i]); s.update(0); return s; };
