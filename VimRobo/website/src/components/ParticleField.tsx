import { useEffect, useRef } from "react";
import { startParticleField } from "../engine/particleField";
import { useReducedMotion } from "../hooks";

/** Fixed, decorative background field; see engine/particleField. */
export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => ref.current ? startParticleField(ref.current, reduced) : undefined, [reduced]);
  return <canvas className="particle-field" ref={ref} aria-hidden="true"/>;
}
