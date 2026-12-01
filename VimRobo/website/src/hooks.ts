import { useEffect, useRef, useState, useSyncExternalStore } from "react";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function watchReducedMotion(notify: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}
/** The pre-rendered page knows no preference; the browser's own takes over as soon as React attaches. */
export function useReducedMotion() {
  return useSyncExternalStore(watchReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => false);
}
export function useVisibility<T extends HTMLElement>(margin = "160px") {
  const ref = useRef<T>(null);
  const [visible, set] = useState(false);
  const [everVisible, setEver] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        set(entry.isIntersecting);
        if (entry.isIntersecting) setEver(true);
      },
      { rootMargin: margin },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [margin]);
  return { ref, visible, everVisible };
}
/** Fades in every `[data-reveal]` element once, including ones mounted later. */
export function useRevealOnScroll() {
  useEffect(() => {
    const reveal = (element: Element) => element.classList.add("is-revealed");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("[data-reveal]").forEach(reveal);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveal(entry.target);
        io.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    const watch = (root: ParentNode) => root.querySelectorAll("[data-reveal]:not(.is-revealed)").forEach((element) => io.observe(element));
    watch(document);
    const mo = new MutationObserver((records) => {
      for (const record of records) record.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        if (node.matches("[data-reveal]")) io.observe(node);
        watch(node);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}
