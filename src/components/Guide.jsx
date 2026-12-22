import { forwardRef, useEffect, useRef } from 'react';
import { experienceContent } from '../content/portfolioContent';

const jobs = experienceContent.items.map(job => {
  const [from, to] = job.period.split(' — '), [company, city] = job.company.split(' · ');
  return { ...job, company, city, short: company.split(' / ')[0], when: `${from} to ${to}`, years: `${from.slice(-4)} to ${to === 'Present' ? 'now' : to.slice(-4)}` };
});

/* The companies on one side, everything about the chosen one on the other. The scroll walks through them, newest first. */
const Guide = forwardRef(function Guide({ step, go, head }, ref) {
  const list = useRef(null);
  useEffect(() => {
    head.current = p => { const f = p * jobs.length; list.current?.style.setProperty('--p', Math.min(1, f - Math.min(jobs.length - 1, Math.floor(f)))); };
    return () => { head.current = null; };
  }, [head]);
  return (
    <section className="guide" id="guide" ref={ref} aria-labelledby="guide-h">
      <div className="guide__pin wrap">
        <div className="guide__head"><h2 id="guide-h">{experienceContent.title}</h2><p>{experienceContent.intro}</p></div>
        <div className="career">
          <ol className="jobs" ref={list}>
            {jobs.map((job, i) => <li key={job.company}><button type="button" className={i === step ? 'is-on' : undefined} aria-pressed={i === step} onClick={() => go(i)}><b>{job.short}</b><span>{job.years}</span></button></li>)}
          </ol>
          <div className="shows">
            {jobs.map((job, i) => (
              <article key={job.company} className={i === step ? 'is-on' : i < step ? 'is-past' : undefined}>
                <header><p className="shows__when">{job.when}</p><h3>{job.role}</h3><p>{job.company}, {job.city}</p></header>
                <p className="shows__body">{job.body}</p>
                <dl>{job.kpis.map(k => <div key={k.desc}><dt>{k.val}</dt><dd>{k.desc}</dd></div>)}</dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});
export default Guide;
