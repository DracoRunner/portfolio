import { useEffect, useRef } from 'react';
import { calm } from '../hooks';
import { shot } from './Work';

/* The 3D room behind the page. It loads after the words, and without WebGL or with data saver on the page keeps its flat posters. */
export default function Room({ projects, screen, playing, onReady, onPick, onInside }) {
  const box = useRef(null), canvas = useRef(null), world = useRef(null), now = useRef({}); now.current = { screen, playing, onReady, onPick, onInside };
  useEffect(() => {
    const flat = () => document.documentElement.classList.add('no-room');
    if (navigator.connection?.saveData) return flat();
    let gone = false;
    const start = async () => {
      try {
        const { createWorld } = await import('../world/world'); if (gone) return;
        const w = createWorld(canvas.current, { projects, shot, still: calm(), onPick: () => now.current.onPick(), onInside: v => now.current.onInside(v), onReady: t => { box.current?.classList.add('is-on'); document.documentElement.classList.add('has-room'); now.current.onReady(t); } });
        w.setScreen(now.current.screen); w.setPlaying(now.current.playing); world.current = w;
      } catch (e) { flat(); console.warn('The 3D room could not start, showing the flat page.', e); }
    };
    const idle = window.requestIdleCallback || (f => setTimeout(f, 200)), queue = () => idle(start, { timeout: 1200 });
    if (document.readyState === 'complete') queue(); else addEventListener('load', queue, { once: true });
    return () => { gone = true; removeEventListener('load', queue); world.current?.destroy(); world.current = null; };
  }, [projects]);
  useEffect(() => { world.current?.setScreen(screen); }, [screen]);
  useEffect(() => { world.current?.setPlaying(playing); }, [playing]);
  return <div className="room" ref={box} aria-hidden="true"><canvas ref={canvas} /></div>;
}
