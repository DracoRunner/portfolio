import { useEffect, useRef } from 'react';
import { projectsContent as projects } from '../content/portfolioContent';
import { poster, shot, split } from './Work';

export default function CaseStudy({ index, setIndex, thumbs }) {
  const box = useRef(null), p = projects[index ?? 0], i = index ?? 0, n = projects.length;
  useEffect(() => { const d = box.current; if (index !== null && !d.open) d.showModal(); if (index === null && d.open) d.close(); d.scrollTop = 0; document.documentElement.style.overflow = index === null ? '' : 'hidden'; }, [index]);
  return (
    <dialog className="case" ref={box} aria-labelledby="case-h" onClose={() => setIndex(null)} onClick={e => e.target === box.current && setIndex(null)}>
      <div className="case__in">
        <div className="case__art" style={p.live ? { backgroundImage: `url(${shot(`${p.live.name}-tv`)})` } : poster(i, thumbs)}><button type="button" className="btn btn--small" onClick={() => setIndex(null)}>Close</button></div>
        <div className="case__text">
          <p className="meta">{p.client}, {p.year}</p>
          <h2 id="case-h">{split(p.title)[0]}</h2>
          <p className="case__sub">{p.sub}</p>
          {p.live && <p className="case__live"><a href={p.live.url} target="_blank" rel="noopener">Visit {new URL(p.live.url).hostname.replace('www.', '')}</a><span>Picture from the live site, December 2026</span></p>}
          <h3>Context</h3><p>{p.context}</p>
          <h3>My role</h3><p>{p.role}</p>
          <h3>Approach</h3><ul>{p.approach.map(a => <li key={a}>{a}</li>)}</ul>
          {p.outcome && <><h3>Outcome</h3><p className="case__out">{p.outcome}</p></>}
          <h3>Stack</h3><p>{p.stack.join(', ')}</p>
          <div className="row case__next"><button type="button" className="btn btn--quiet" onClick={() => setIndex((i + n - 1) % n)}>Previous</button><button type="button" className="btn" onClick={() => setIndex((i + 1) % n)}>Next project</button></div>
        </div>
      </div>
    </dialog>
  );
}
