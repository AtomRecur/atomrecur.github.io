import { Component, useCallback, useEffect, useRef, useState } from "react";
import type { ComponentProps, ComponentType, CSSProperties, ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { useVisibility } from "../hooks";
import { behindPreview, loadScenePreview, prefetchDetail, previewNearlyDone } from "../engine/sceneAssets";
import { prefetchRobot } from "../engine/robotAssets";
import { heroFraming } from "../engine/heroFraming";
import { markHeroSettled } from "../engine/heroSettled";

type SandboxProps = ComponentProps<typeof import("./FloatingSandbox").default>;
// Imported by hand instead of through lazy(): React holds a lazy component back for up to
// 300 ms after its fallback was shown, which delayed the live scene on ordinary connections.
let loadedSandbox: ComponentType<SandboxProps> | null = null;
const loadSandbox = () => import("./FloatingSandbox").then(module => (loadedSandbox = module.default));

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { error: boolean }> {
  state = { error: false };
  static getDerivedStateFromError() { return { error: true }; }
  componentDidCatch(error: Error) {
    console.warn("VimRobo interactive scene is unavailable", error);
    this.props.onError();
  }
  render() { return this.state.error ? null : this.props.children; }
}

export default function SandboxView(props: SandboxProps) {
  const { ref, visible, everVisible } = useVisibility<HTMLDivElement>();
  const shouldMount = !!props.hero || everVisible;
  const inView = useRef(false);
  inView.current = visible;
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const ready = useCallback(() => setStatus("ready"), []);
  const failed = useCallback(() => { setStatus("error"); markHeroSettled(); }, []);
  const [Sandbox, setSandbox] = useState<ComponentType<SandboxProps> | null>(() => loadedSandbox);
  useEffect(() => {
    if (!shouldMount) return;
    let active = true;
    void loadScenePreview(!!props.overview).catch(() => {});
    if (props.overview) {
      void behindPreview().then(prefetchRobot);
      void previewNearlyDone.then(() => { if (active && inView.current && !document.hidden) prefetchDetail(); });
    }
    loadSandbox().then(component => { if (active) setSandbox(() => component); }, error => {
      console.warn("VimRobo interactive scene is unavailable", error);
      if (active) failed();
    });
    return () => { active = false; };
  }, [shouldMount, props.overview, failed]);
  // The hero poster and overlays follow the same box the camera fits the scene into.
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  useEffect(() => {
    const element = ref.current;
    if (!props.hero || !element) return;
    const observer = new ResizeObserver(() => setSize({ width: element.clientWidth, height: element.clientHeight }));
    observer.observe(element);
    return () => observer.disconnect();
  }, [props.hero, ref]);
  const framing = size ? heroFraming(size.width, size.height) : null;
  const box = framing?.box ?? null, placed = !!box;
  const frameVars = framing ? { "--scene-top": `${framing.box.top}px`, "--scene-height": `${framing.box.height}px`, "--scene-shift": `${framing.offsetX}px` } as CSSProperties : undefined;
  // The poster fades in once it is placed and loaded. In the pre-rendered page the inline script
  // in index.html (src/boot.ts) has usually done this already, long before React attaches.
  const poster = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const image = poster.current;
    if (!image || !placed) return;
    const show = () => { image.dataset.shown = ""; };
    if (image.complete && image.naturalWidth) return show();
    image.addEventListener("load", show, { once: true });
    return () => image.removeEventListener("load", show);
  }, [placed]);
  return <div className="sandbox-canvas" ref={ref} data-scene-status={status} aria-busy={status === "loading"} style={frameVars}>
    {props.hero && status !== "error" && <img ref={poster} style={box ? { left: box.left, top: box.top, width: box.width, height: box.height } : undefined} className="scene-poster" src={`${import.meta.env.BASE_URL}hero-poster.webp`} alt="" aria-hidden="true" decoding="async" fetchPriority="high" draggable={false}/>}
    <div className="sandbox-live">
      <SceneBoundary onError={failed}>
        {shouldMount && Sandbox && <Sandbox {...props} visible={visible} onReady={ready} />}
      </SceneBoundary>
    </div>
    {status === "loading" && <div className="scene-status" role="status"><span className="scene-progress"/><span>Loading interactive view</span></div>}
    {status === "error" && <button className="scene-retry" onClick={() => window.location.reload()}><RotateCcw size={16}/>Retry 3D</button>}
  </div>;
}
