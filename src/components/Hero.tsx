import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { gsap, SplitText, prefersReducedMotion, scrollToId } from "../lib/gsap";
import { profile } from "../data/site";
import Arrow from "./Arrow";
import Widgets from "./Widgets";
import "./styles/hero.css";

const Artifact = lazy(() => import("./three/Artifact"));

const Hero = ({ ready }: { ready: boolean }) => {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [mount3D, setMount3D] = useState(false);

  // Only run WebGL while the hero is anywhere near the viewport.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setMount3D(entry.isIntersecting),
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const [back, front] = gsap.utils
        .toArray<HTMLElement>(".hero-word")
        .map((w) => new SplitText(w, { type: "chars", mask: "chars" }));

      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .set(".hero-word", { opacity: 1 })
        .from(back.chars, { yPercent: 115, duration: 1.3, stagger: 0.045 })
        .from(front.chars, { yPercent: 115, duration: 1.3, stagger: 0.045 }, 0.12)
        .fromTo(
          ".hero-canvas",
          { opacity: 0, scale: 0.72 },
          { opacity: 1, scale: 1, duration: 1.8 },
          0.05
        )
        .from(
          ".hero-lede, .hero-actions > *, .widget",
          { opacity: 0, y: 28, duration: 1, stagger: 0.06, clearProps: "transform" },
          0.45
        );
    }, root);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-dots" aria-hidden="true" />

      <div className="hero-stage shell">
        <h1 className="hero-title" aria-label="Gaurav Tiwari">
          <span className="hero-word is-back" aria-hidden="true">
            {profile.first}
          </span>
          <span className="hero-word is-front" aria-hidden="true">
            {profile.last}
          </span>
        </h1>

        <div className="hero-canvas" ref={stage} aria-hidden="true">
          {mount3D && (
            <Suspense fallback={null}>
              <Artifact />
            </Suspense>
          )}
        </div>

        <div className="hero-intro">
          <p className="hero-lede">
            Backend and AI/ML engineer. I build APIs, storage systems and LLM apps{" "}
            <b>that stay correct</b> when fifty people click at once, the network drops, or the
            model is wrong.
          </p>

          <div className="hero-actions">
            <a
              className="btn btn--solid"
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("work");
              }}
            >
              See the work
            </a>
            <a className="btn btn--ghost" href={profile.resume} target="_blank" rel="noreferrer">
              Résumé
              <Arrow />
            </a>
          </div>
        </div>
      </div>

      <Widgets />
    </section>
  );
};

export default Hero;
