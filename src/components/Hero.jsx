import { contactContent, heroContent } from '../content/portfolioContent';
import { poster } from './Work';

const bold = text => text.split('**').map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t));
export const SCREENS = ['Phone', 'Tablet', 'TV'];

export default function Hero({ screen, setScreen, playing, setPlaying }) {
  return (
    <section className="hero" id="home" aria-labelledby="home-h">
      <div className="hero__pin wrap">
        <div className="words">
          <h1 id="home-h">{heroContent.headline.map((line, i) => <span className={i ? 'line stretch' : 'line'} key={line}>{line} </span>)}</h1>
          <p className="lead">{bold(heroContent.lead)}</p>
          <div className="row">
            <a className="btn" href="#work">See the work</a>
            <a className="btn btn--quiet" href={`mailto:${contactContent.email}`}>Email me</a>
          </div>
        </div>
        <div className="show">
          {/* the 3D device is drawn over this space; without 3D it holds a flat poster */}
          <div className="stage" aria-hidden="true"><i style={poster(0)} /></div>
          <div className="switch" role="group" aria-label="Show the app on">
            {SCREENS.map((name, i) => <button type="button" key={name} aria-pressed={i === screen} onClick={() => { setPlaying(false); setScreen(i); }}>{name}</button>)}
            <button type="button" className="switch__play" aria-label={playing ? 'Pause the motion' : 'Play the motion'} onClick={() => setPlaying(!playing)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={playing ? 'M9 6v12M15 6v12' : 'M8 5l11 7-11 7z'} /></svg></button>
          </div>
        </div>
      </div>
    </section>
  );
}
