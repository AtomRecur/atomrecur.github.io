/**
 * Where the hero's 3D overview sits on screen.
 *
 * The headline and view controls own a band at the top of the hero; the scene
 * is fitted into the space below it. The camera (FloatingSandbox) and the
 * static poster (SandboxView) both place themselves from this one function, so
 * the poster lines up with the first live frame at any size.
 *
 * SCENE is the exploded overview's measured on-screen extent in world units at the
 * default camera angle, and how far its centre sits above the camera target.
 * public/hero-poster.webp is a crop of exactly that box; re-capture it if
 * these numbers or the camera angle change.
 */
export const SCENE = { width: 20.3, height: 12.3, lift: 0 };

export interface HeroFraming {
  zoom: number;
  /** Pixels the camera target is moved right / down from the canvas centre. */
  offsetX: number;
  offsetY: number;
  box: { left: number; top: number; width: number; height: number };
}

function reserve(width: number, height: number) {
  if (width <= 520) return { top: 196, bottom: Math.min(190, height * .26), shift: 0 };
  // Mirrors .hero-title: top offset + two lines of clamp(36px, 3.8vw, 60px) + breathing room.
  const font = Math.min(60, Math.max(36, width * .038));
  // Up to 800px the view switch sits under the headline (see SandboxPresentation.css).
  if (width <= 800) return { top: 28 + font * 2.06 + 62, bottom: Math.min(150, height * .18), shift: 0 };
  // Lift the scene clear of the framework cards at bottom left, and ease it right.
  return { top: (width >= 1600 ? 56 : 40) + font * 2.06 + 6, bottom: 44, shift: Math.min(64, width * .04) };
}

export function heroFraming(width: number, height: number): HeroFraming {
  const { top, bottom, shift } = reserve(width, height);
  const available = Math.max(120, height - top - bottom);
  const zoom = Math.max(4, Math.min(width * .94 / SCENE.width, available / SCENE.height));
  const boxWidth = SCENE.width * zoom, boxHeight = SCENE.height * zoom;
  const boxTop = top + (available - boxHeight) / 2;
  const sceneCentre = boxTop + boxHeight / 2;
  return {
    zoom,
    offsetX: shift,
    offsetY: sceneCentre + SCENE.lift * zoom - height / 2,
    box: { left: (width - boxWidth) / 2 + shift, top: boxTop, width: boxWidth, height: boxHeight },
  };
}
