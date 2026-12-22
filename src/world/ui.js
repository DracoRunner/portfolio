const FONT = '"Archivo Variable", sans-serif';

/* the phone at the end of the page */
export function paintHello(ctx) {
  const { width: w, height: h } = ctx.canvas, shade = ctx.createLinearGradient(0, h, 0, 0); shade.addColorStop(0, 'rgb(10 9 14 / .92)'); shade.addColorStop(0.55, 'rgb(10 9 14 / .3)'); shade.addColorStop(1, 'rgb(10 9 14 / 0)');
  ctx.fillStyle = shade; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#fff'; ctx.textBaseline = 'alphabetic'; ctx.font = `800 expanded 100px ${FONT}`;
  const size = 100 * w * 0.82 / ctx.measureText('hello.').width; ctx.font = `800 expanded ${size}px ${FONT}`; ctx.fillText('Say', w * 0.08, h * 0.93 - size * 0.94); ctx.fillText('hello.', w * 0.08, h * 0.93);
}
