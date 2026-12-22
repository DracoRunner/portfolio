const Icon = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
const ARROW = { up: 'M6 15l6-6 6 6', down: 'M6 9l6 6 6-6', left: 'M15 6l-6 6 6 6', right: 'M9 6l6 6-6 6' };

/* A real remote for the work section: up and down change section, left and right change project, OK opens */
export default function Remote({ zone, press, playing, setPlaying }) {
  return (
    <div className="remote" data-zone={zone} role="group" aria-label="Remote control">
      <div className="pad">
        <button type="button" className="up" aria-label="Previous section" onClick={() => press('up')}><Icon d={ARROW.up} /></button>
        <button type="button" className="left" aria-label="Previous project" onClick={() => press('left')}><Icon d={ARROW.left} /></button>
        <button type="button" className="ok" aria-label="Open this project" onClick={() => press('ok')}>OK</button>
        <button type="button" className="right" aria-label="Next project" onClick={() => press('right')}><Icon d={ARROW.right} /></button>
        <button type="button" className="down" aria-label="Next section" onClick={() => press('down')}><Icon d={ARROW.down} /></button>
      </div>
      <button type="button" className="play" aria-label={playing ? 'Pause the motion' : 'Play the motion'} onClick={() => setPlaying(!playing)}><Icon d={playing ? 'M9 6v12M15 6v12' : 'M8 5l11 7-11 7z'} /></button>
    </div>
  );
}
