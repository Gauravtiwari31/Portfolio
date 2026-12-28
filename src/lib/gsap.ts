import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText };

export const isTouch = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: none), (pointer: coarse)").matches;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Anchor navigation. Native scrolling is used throughout (no transformed
 * smooth-scroll wrapper) so `position: sticky` keeps working for the stacked
 * project cards. The hash is updated so any section can be linked to.
 */
export const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  history.replaceState(null, "", id === "top" ? window.location.pathname : `#${id}`);
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
};
