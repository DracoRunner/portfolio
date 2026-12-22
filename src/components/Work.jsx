import { forwardRef } from 'react';
import { projectsContent as projects } from '../content/portfolioContent';
import { PALETTES } from '../world/art';

/* the real product where it is public, its poster where it is not */
export const shot = name => `${import.meta.env.BASE_URL}live/${name}.webp`;
export const poster = (i, thumbs) => (projects[i].live ? { backgroundImage: `url(${shot(`${projects[i].live.name}-small`)})` } : thumbs ? { backgroundImage: `url(${thumbs[i]})` } : { background: `linear-gradient(120deg, ${PALETTES[i][0]} 30%, ${PALETTES[i][1]} 30% 62%, ${PALETTES[i][2]} 62%)` });
export const split = title => title.split(' — ');

/* A streaming menu: the scroll moves the row, the focus ring stays where the thumb expects it */
const Work = forwardRef(function Work({ step, go, thumbs, onOpen }, ref) {
  return (
    <section className="work on-dark" id="work" ref={ref} aria-labelledby="work-h">
      <div className={projects[step].live ? 'work__pin is-live' : 'work__pin'} style={projects[step].live && { '--shot': `url(${shot(`${projects[step].live.name}-tv`)})` }}>
        <h2 id="work-h" className="sr">Work</h2>
        <div className="work__text wrap">
          {projects.map((p, i) => (
            <article key={p.slug} className={i === step ? 'is-on' : undefined} inert={i === step ? undefined : ''}>
              <p className="meta">{p.tag}, {p.year}</p>
              <h3>{split(p.title)[0]}</h3>
              <p className="desc">{p.desc}</p>
              <button type="button" className="btn" onClick={() => onOpen(i)}>Read the case study</button>
            </article>
          ))}
        </div>
        <div className="rail">
          <span className="ring" />
          <ul style={{ '--i': step }}>
            {projects.map((p, i) => (
              <li key={p.slug}><button type="button" className={i === step ? 'is-on' : i < step ? 'is-past' : undefined} style={poster(i, thumbs)} aria-label={`Show ${split(p.title)[0]}`} aria-current={i === step ? 'true' : undefined} onClick={() => (i === step ? onOpen(i) : go(i))} /></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
});
export default Work;
