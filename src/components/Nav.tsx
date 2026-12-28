import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, scrollToId } from "../lib/gsap";
import { profile } from "../data/site";
import Arrow from "./Arrow";
import "./styles/nav.css";

const LINKS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "record", label: "Record" },
  { id: "toolkit", label: "Toolkit" },
  { id: "contact", label: "Contact" },
];

const Nav = ({ ready }: { ready: boolean }) => {
  const pill = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [mark, setMark] = useState({ left: 0, width: 0 });

  useEffect(() => {
    if (!ready) return;
    gsap.to(".nav", { opacity: 1, y: 0, duration: 1, ease: "expo.out", delay: 0.35 });
  }, [ready]);

  // The section crossing the middle of the viewport is the current one.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -54% 0px" }
    );
    document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Slide the marker under the current link, and keep it there through font
  // loads and resizes.
  useLayoutEffect(() => {
    const nav = pill.current;
    if (!nav) return;
    const place = () => {
      const link = nav.querySelector<HTMLElement>("[aria-current]");
      if (link) setMark({ left: link.offsetLeft, width: link.offsetWidth });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(nav);
    return () => ro.disconnect();
  }, [active]);

  // While the sheet is open the page behind it stays put; Escape closes it,
  // and so does growing past the width where the burger exists.
  useEffect(() => {
    document.body.classList.toggle("is-locked", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 901px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => scrollToId(id));
  };

  const known = LINKS.some((l) => l.id === active);

  return (
    <>
      <header className="nav">
        <a className="nav-mark" href="#top" onClick={(e) => go(e, "top")} aria-label="Back to top">
          GT
        </a>

        <nav className="nav-pill" aria-label="Sections" ref={pill}>
          <span
            className="nav-ind"
            aria-hidden="true"
            style={{
              width: mark.width,
              transform: `translateX(${mark.left}px)`,
              opacity: known ? 1 : 0,
            }}
          />
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => go(e, l.id)}
              aria-current={active === l.id ? "true" : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-side">
          <a className="nav-status" href="#contact" onClick={(e) => go(e, "contact")}>
            <i className="live-dot" />
            Open to internships
          </a>
          <a className="nav-cv" href={profile.resume} target="_blank" rel="noreferrer">
            Résumé
            <Arrow />
          </a>
        </div>

        <button
          className={`nav-burger ${open ? "is-open" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav-sheet"
        >
          <span />
          <span />
        </button>
      </header>

      <div className={`nav-sheet ${open ? "is-open" : ""}`} id="nav-sheet">
        <nav aria-label="Menu">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => go(e, l.id)}
              style={{ transitionDelay: `${open ? 0.1 + i * 0.045 : 0}s` }}
            >
              {l.label}
              {active === l.id && <i className="live-dot" />}
            </a>
          ))}
        </nav>
        <div className="nav-sheet-foot">
          <a className="btn btn--solid" href={profile.resume} target="_blank" rel="noreferrer">
            Résumé
            <Arrow />
          </a>
          <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
            Email me
          </a>
        </div>
      </div>
    </>
  );
};

export default Nav;
