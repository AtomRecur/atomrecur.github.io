import { Component, lazy, Suspense, useCallback, useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { useVisibility } from "../hooks";
import { loadScenePreview } from "../engine/sceneAssets";
import { heroFraming } from "../engine/heroFraming";
const Sandbox = lazy(() => import("./FloatingSandbox"));

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { error: boolean }> {
  state = { error: false };
  static getDerivedStateFromError() { return { error: true }; }
  componentDidCatch(error: Error) {
    console.warn("VimRobo interactive scene is unavailable", error);
    this.props.onError();
  }
  render() { return this.state.error ? null : this.props.children; }
}

export default function SandboxView(props: React.ComponentProps<typeof Sandbox>) {
  const { ref, visible, everVisible } = useVisibility<HTMLDivElement>();
  const shouldMount = !!props.hero || everVisible;
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const ready = useCallback(() => setStatus("ready"), []);
  const failed = useCallback(() => setStatus("error"), []);
  useEffect(() => {
    if (shouldMount) void loadScenePreview(!!props.overview).catch(() => {});
  }, [shouldMount, props.overview]);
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
  const box = framing?.box ?? null;
  const frameVars = framing ? { "--scene-top": `${framing.box.top}px`, "--scene-height": `${framing.box.height}px`, "--scene-shift": `${framing.offsetX}px` } as CSSProperties : undefined;
  return <div className="sandbox-canvas" ref={ref} data-scene-status={status} aria-busy={status === "loading"} style={frameVars}>
    {props.hero && box && status !== "error" && <img style={{ left: box.left, top: box.top, width: box.width, height: box.height }} className="scene-poster" src={`${import.meta.env.BASE_URL}hero-poster.webp`} alt="" aria-hidden="true" decoding="async" fetchPriority="high" draggable={false}/>}
    <div className="sandbox-live">
      <SceneBoundary onError={failed}>
        <Suspense fallback={null}>
          {shouldMount && <Sandbox {...props} visible={visible} onReady={ready} />}
        </Suspense>
      </SceneBoundary>
    </div>
    {status === "loading" && <div className="scene-status" role="status"><span className="scene-progress"/><span>Loading interactive view</span></div>}
    {status === "error" && <button className="scene-retry" onClick={() => window.location.reload()}><RotateCcw size={16}/>Retry 3D</button>}
  </div>;
}
