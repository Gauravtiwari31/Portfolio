import { useEffect, useRef } from "react";
import { gsap, isTouch, prefersReducedMotion } from "../lib/gsap";
import "./styles/cursor.css";

/**
 * A label that trails the pointer over project media, where the whole picture
 * is a link and nothing else says so. Opt in with data-cursor="Label".
 */
const Cursor = () => {
  const tag = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = tag.current;
    if (!el || isTouch()) return;

    const duration = prefersReducedMotion() ? 0 : 0.35;
    const x = gsap.quickTo(el, "x", { duration, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration, ease: "power3" });

    const onMove = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const host = (e.target as Element | null)?.closest?.<HTMLElement>("[data-cursor]");
      if (host) el.textContent = host.dataset.cursor!;
      el.classList.toggle("is-on", !!host);
    };
    const onLeave = () => el.classList.remove("is-on");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <span className="cur" ref={tag} aria-hidden="true" />;
};

export default Cursor;
