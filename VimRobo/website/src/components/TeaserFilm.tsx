import { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play } from "lucide-react";
import { heroSettled } from "../engine/heroSettled";
import { downloads, RANK, warmImage } from "../engine/downloadQueue";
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
  // Just below the fold, and on tall screens already near. The poster follows the hero's first real
  // view; the film waits until the hero has everything, or for the first sign that someone is coming.
  const [posterReady, setPosterReady] = useState(false);
  const [filmReady, setFilmReady] = useState(false);
  useEffect(() => {
    let active = true;
    const showPoster = () => { if (active) setPosterReady(true); };
    const allowFilm = () => { if (active) setFilmReady(true); };
    void heroSettled.then(() => {
      void warmImage(`${base}teaser/poster.webp`, RANK.poster, 81_000).then(showPoster);
      void downloads.add(async () => {}, RANK.idle).then(allowFilm);
    });
    const timer = window.setTimeout(showPoster, 8000);
    if (window.scrollY > 0 || (ref.current?.getBoundingClientRect().top ?? 0) < window.innerHeight) allowFilm();
    window.addEventListener("scroll", allowFilm, { once: true, passive: true });
    return () => { active = false; window.clearTimeout(timer); window.removeEventListener("scroll", allowFilm); };
  }, [ref]);
  const wanted = everVisible && filmReady;

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (visible && wanted && !paused && !reduced) element.play().catch(() => setPlaying(false));
    else element.pause();
  }, [visible, wanted, paused, reduced]);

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
        src={wanted ? `${base}teaser/vimrobo-teaser.mp4` : undefined}
        poster={wanted || posterReady ? `${base}teaser/poster.webp` : undefined}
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
