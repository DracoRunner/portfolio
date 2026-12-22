import { useEffect, useState } from 'react';
import { contactContent, heroContent } from '../content/portfolioContent';

const LINKS = [['work', 'Work'], ['guide', 'Career'], ['platforms', 'Platforms'], ['contact', 'Contact']];

export default function Nav({ zone, dark }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { const esc = e => e.key === 'Escape' && setOpen(false); addEventListener('keydown', esc); return () => removeEventListener('keydown', esc); }, []);
  return (
    <header className={`nav${open ? ' is-open' : ''}${['guide', 'platforms', 'contact'].includes(zone) ? ' is-solid' : ''}${dark ? ' on-dark' : ''}`}>
      <a className="nav__name" href="#home" onClick={() => setOpen(false)}>{heroContent.name}</a>
      <nav id="menu" aria-label="Sections">
        {LINKS.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={zone === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="btn btn--small" href={`mailto:${contactContent.email}`}>Email me</a>
      <button type="button" className="nav__toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    </header>
  );
}
