import { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play } from "lucide-react";
import { useReducedMotion, useVisibility } from "../hooks";

const base = import.meta.env.BASE_URL;

/**
 * The 33-second film: how a recorded journey becomes memory, and how an
 * evidence graph is rebuilt in context. The file is only requested once the
 * section nears the viewport; it plays while visible and rests otherwise.
 */
export default function TeaserFilm() {
  const { ref, visible, everVisible } = useVisibility<HTMLDivElement>("240px");
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (visible && !paused && !reduced) element.play().catch(() => setPlaying(false));
    else element.pause();
  }, [visible, paused, reduced, everVisible]);

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    if (element.paused) { setPaused(false); element.play().catch(() => undefined); }
    else setPaused(true);
  };

  return <section className="teaser-film section" id="film" aria-labelledby="film-title">
    <div className="section-intro" data-reveal>
      <div>
        <div className="kicker"><i/>How VimRobo works</div>
        <h2 className="section-title" id="film-title">Remember the route.<span>Rebuild the scene in context.</span></h2>
      </div>
      <p className="section-lede">A recorded journey is stored as visual memory.<br/>Relevant frames are recalled and their relations reconnected.</p>
    </div>
    <div className="teaser-frame" ref={ref} data-reveal data-playing={playing}>
      <video
        ref={video}
        src={everVisible ? `${base}teaser/vimrobo-teaser.mp4` : undefined}
        poster={`${base}teaser/poster.webp`}
        width={1920}
        height={1080}
        muted
        loop
        playsInline
        preload="none"
        controls={reduced}
        aria-label="VimRobo teaser film: memory construction, retrieval, and in-context scene relation reconstruction"
        onClick={reduced ? undefined : toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => { const v = event.currentTarget; if (v.duration) setProgress(v.currentTime / v.duration); }}
      />
      {!reduced && <div className="teaser-controls">
        <button type="button" onClick={toggle} aria-label={playing ? "Pause the film" : "Play the film"}>
          {playing ? <Pause size={16}/> : <Play size={16}/>}
        </button>
        <div className="teaser-progress" aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }}/></div>
        <button type="button" onClick={() => video.current?.requestFullscreen?.()} aria-label="Watch full screen">
          <Maximize2 size={15}/>
        </button>
      </div>}
    </div>
  </section>;
}
