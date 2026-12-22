import { useCallback, useEffect, useRef, useState } from 'react';
import { projectsContent as projects, experienceContent } from './content/portfolioContent';
import { calm, glide, useSteps } from './hooks';
import { PALETTES } from './world/art';
import Room from './components/Room';
import Nav from './components/Nav';
import Hero, { SCREENS } from './components/Hero';
import Work from './components/Work';
import Guide from './components/Guide';
import Platforms from './components/Platforms';
import Contact from './components/Contact';
import CaseStudy from './components/CaseStudy';
import Remote from './components/Remote';

const ZONES = ['home', 'work', 'guide', 'platforms', 'contact'], N = projects.length;

export default function App() {
  const [zone, setZone] = useState('home'), [atTop, setAtTop] = useState(true), [screen, setScreen] = useState(0);
  const [playing, setPlaying] = useState(() => !calm()), [thumbs, setThumbs] = useState(null), [open, setOpen] = useState(null), [inside, setInside] = useState(false);
  const [workRef, workStep, goWork] = useSteps(N), head = useRef(null);
  const jobs = experienceContent.items.length, [guideRef, guideStep, goGuide] = useSteps(jobs, p => head.current?.(p));
  const focus = zone === 'home' || zone === 'contact' ? 0 : workStep; // the landing and the ending show the first project

  useEffect(() => {
    const read = () => {
      const y = scrollY, top = id => document.getElementById(id).offsetTop, work = top('work');
      setZone(ZONES.findLast(id => top(id) <= y + innerHeight * 0.5) || 'home'); setAtTop(y < innerHeight * 0.12);
      const set = (id, name, v) => document.getElementById(id).style.setProperty(name, v); set('home', '--out', Math.min(1, y / (innerHeight * 0.4))); set('work', '--in', Math.min(1, Math.max(0, (y - work) / (innerHeight * 0.12) + 1)));
    };
    read(); addEventListener('scroll', read, { passive: true }); addEventListener('resize', read);
    return () => { removeEventListener('scroll', read); removeEventListener('resize', read); };
  }, []);

  /* left alone, the device goes from screen to screen */
  useEffect(() => {
    if (!playing || !atTop || open !== null) return;
    const id = setTimeout(() => setScreen(i => (i + 1) % SCREENS.length), 4200); return () => clearTimeout(id);
  }, [playing, atTop, screen, open]);

  const press = useCallback(key => {
    const step = key === 'left' ? -1 : key === 'right' ? 1 : 0;
    if (step && zone === 'home') setScreen(i => (i + step + SCREENS.length) % SCREENS.length);
    else if (step && zone === 'work') goWork(workStep + step);
    else if (step && zone === 'guide') goGuide(guideStep + step);
    else if (key === 'ok' && zone === 'contact') document.querySelector('#contact .email').click();
    else if (key === 'ok' && (zone === 'home' || zone === 'work')) setOpen(focus);
    else if (key === 'up' || key === 'down') {
      const next = ZONES[ZONES.indexOf(zone) + (key === 'up' ? -1 : 1)]; if (next) glide(document.getElementById(next).offsetTop);
    }
  }, [zone, workStep, guideStep, goWork, goGuide, focus]);

  /* the left and right arrow keys drive the room too; up and down stay with the browser */
  useEffect(() => {
    const key = e => { if (open === null && !e.altKey && !e.metaKey && !e.ctrlKey && !e.shiftKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && ['home', 'work', 'guide'].includes(zone)) { e.preventDefault(); press(e.key.slice(5).toLowerCase()); } };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [press, open, zone]);

  const [deep, , light] = PALETTES[focus];
  return (
    <div className="app" style={{ '--sig': light, '--deep': deep }}>
      <a className="skip" href="#work">Skip to the work</a>
      <Room projects={projects} screen={screen} playing={playing} onReady={setThumbs} onInside={setInside} onPick={() => atTop && setOpen(focus)} />
      <Nav zone={zone} dark={thumbs ? inside && (zone === 'home' || zone === 'work') : zone === 'work'} />
      <main>
        <Hero screen={screen} setScreen={setScreen} playing={playing} setPlaying={setPlaying} />
        <Work ref={workRef} step={workStep} go={goWork} thumbs={thumbs} onOpen={setOpen} />
        <Guide ref={guideRef} step={guideStep} go={goGuide} head={head} />
        <Platforms />
        <Contact />
      </main>
      <Remote zone={zone} press={press} playing={playing} setPlaying={setPlaying} />
      <CaseStudy index={open} setIndex={setOpen} thumbs={thumbs} />
    </div>
  );
}
