import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { scrollToId } from "../lib/gsap";
import { profile } from "../data/site";
import Arrow from "./Arrow";
import "./styles/contact.css";

const WaveField = lazy(() => import("./three/WaveField"));

const ELSEWHERE = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "LeetCode", href: profile.leetcode },
  { label: "CodeChef", href: profile.codechef },
  { label: "Résumé", href: profile.resume },
];

const Contact = () => {
  const root = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);
  const [copied, setCopied] = useState(false);

  // The field only runs while it is near the viewport.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), {
      rootMargin: "150px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = () =>
    navigator.clipboard?.writeText(profile.email).then(
      () => setCopied(true),
      () => {}
    );

  return (
    <section className="contact" id="contact" ref={root}>
      <div className="contact-field" aria-hidden="true">
        {live && (
          <Suspense fallback={null}>
            <WaveField />
          </Suspense>
        )}
      </div>

      <div className="shell contact-in">
        <h2 className="contact-head" data-split>
          Got something worth building?
        </h2>

        <div className="contact-mail rv">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button onClick={copy} aria-live="polite">
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="contact-grid">
          <div className="rv">
            <h3>Available for</h3>
            <p>
              <i className="live-dot" />
              SDE internships
            </p>
            <p>Backend, full-stack and ML</p>
            <p>Remote or relocating</p>
          </div>
          <div className="rv" data-rv-delay={0.06}>
            <h3>Direct</h3>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            <p>{profile.location}</p>
            <p>{profile.languages}</p>
          </div>
          <div className="contact-links rv" data-rv-delay={0.12}>
            <h3>Elsewhere</h3>
            {ELSEWHERE.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                {l.label}
                <Arrow />
              </a>
            ))}
          </div>
        </div>
      </div>

      <footer className="foot shell">
        <span>© 2026 Gaurav Tiwari</span>
        <a href={profile.source} target="_blank" rel="noreferrer">
          Built with React, Three.js and GSAP. See the source
        </a>
        <button onClick={() => scrollToId("top")}>Back to top ↑</button>
      </footer>
    </section>
  );
};

export default Contact;
