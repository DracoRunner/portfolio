import { useEffect, useRef } from 'react';
import { platformsContent, skillsContent } from '../content/portfolioContent';

/* Every name is stretched to the same width with the font's own width axis: one block of type, any screen */
function useFit() {
  const ref = useRef(null);
  useEffect(() => {
    const list = ref.current, fit = () => {
      const room = list.clientWidth, base = room / 7.4;
      for (const el of list.querySelectorAll('b')) {
        const at = (wdth, size) => { el.style.fontVariationSettings = `"wdth" ${wdth}`; el.style.fontSize = `${size}px`; return el.getBoundingClientRect().width; };
        const slim = at(62, base), broad = at(125, base), k = (room - slim) / (broad - slim), wdth = 62 + 63 * Math.min(1, Math.max(0, k));
        const got = at(wdth, base); at(wdth, base * room / got * 0.995);
      }
    };
    document.fonts.load('800 40px "Archivo Variable"').then(fit, fit); const watch = new ResizeObserver(fit); watch.observe(list); return () => watch.disconnect();
  }, []);
  return ref;
}

export default function Platforms() {
  const list = useFit(), skills = skillsContent.categories.filter(c => c.label !== 'CTV / OTT');
  return (
    <section className="platforms" id="platforms" aria-labelledby="platforms-h">
      <div className="wrap platforms__grid">
        <div><h2 id="platforms-h">{platformsContent.title}</h2><ul className="fit" ref={list}>{platformsContent.names.map(n => <li key={n}><b>{n}</b></li>)}</ul></div>
        <div className="platforms__side">
          <dl className="facts">{platformsContent.facts.map(f => <div key={f.num}><dt>{f.num}</dt><dd>{f.label}</dd></div>)}</dl>
          <dl className="skills">{skills.map(c => <div key={c.label}><dt>{c.label}</dt><dd>{c.skills.join(', ')}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}
