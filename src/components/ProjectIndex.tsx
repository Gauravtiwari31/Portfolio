import { useEffect, useRef, useState } from "react";
import { gsap, isTouch, prefersReducedMotion } from "../lib/gsap";
import { areas, moreProjects, type Area } from "../data/site";
import Links from "./Links";
import "./styles/projects.css";

const FIRST = 8;

const ProjectIndex = () => {
  const root = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [area, setArea] = useState<Area | null>(null);
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [shot, setShot] = useState<string | undefined>();

  const matching = area ? moreProjects.filter((p) => p.areas.includes(area)) : moreProjects;
  const shown = area || all ? matching : matching.slice(0, FIRST);

  // A screenshot trails the pointer while it moves over the rows.
  useEffect(() => {
    const el = preview.current;
    const list = root.current?.querySelector(".index-list");
    if (!el || !list || isTouch()) return;

    const duration = prefersReducedMotion() ? 0 : 0.5;
    const x = gsap.quickTo(el, "x", { duration, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration, ease: "power3" });
    const move = (e: Event) => {
      const { clientX, clientY } = e as PointerEvent;
      const { offsetWidth: w, offsetHeight: h } = el;
      x(Math.min(clientX + 28, window.innerWidth - w - 16));
      // 84 keeps it clear of the nav
      y(Math.min(Math.max(clientY - h / 2, 84), window.innerHeight - h - 16));
    };
    const warm = () => moreProjects.forEach((p) => p.image && (new Image().src = p.image));

    list.addEventListener("pointermove", move, { passive: true });
    list.addEventListener("pointerenter", warm, { once: true });
    return () => {
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerenter", warm);
    };
  }, []);

  const pick = (next: Area | null) => {
    setArea(next);
    setOpen(null);
  };

  return (
    <div className="index" ref={root}>
      <div className="index-head">
        <h3>More projects</h3>
        <div className="index-filters" role="group" aria-label="Filter projects by area">
          <button aria-pressed={area === null} onClick={() => pick(null)}>
            All <i>{moreProjects.length}</i>
          </button>
          {areas.map((a) => (
            <button key={a} aria-pressed={area === a} onClick={() => pick(a)}>
              {a} <i>{moreProjects.filter((p) => p.areas.includes(a)).length}</i>
            </button>
          ))}
        </div>
      </div>

      <ul className="index-list" onPointerLeave={() => setShot(undefined)}>
        {shown.map((p, i) => {
          const isOpen = open === p.title;
          const id = `project-${i}`;
          return (
            <li
              key={p.title}
              className={isOpen ? "is-open" : ""}
              onPointerEnter={() => setShot(isOpen ? undefined : p.image)}
            >
              <div className="index-row">
                <button
                  className="index-toggle"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => {
                    setOpen(isOpen ? null : p.title);
                    setShot(undefined);
                  }}
                >
                  <span className="index-plus" aria-hidden="true" />
                  <strong>{p.title}</strong>
                  <span className="index-kind">{p.kind}</span>
                  <span className="index-proof">{p.proof}</span>
                </button>
                <Links links={p.links} of={p.title} />
              </div>

              <div className="index-drawer" id={id}>
                <div className="index-drawer-in">
                  <div className="index-body">
                    <div>
                      <p className="index-summary">{p.summary}</p>
                      <dl>
                        <dt>Context</dt>
                        <dd>{p.context}</dd>
                        <dt>Built with</dt>
                        <dd>{p.stack.join(", ")}</dd>
                        {p.tests && (
                          <>
                            <dt>Tests</dt>
                            <dd>{p.tests}</dd>
                          </>
                        )}
                      </dl>
                    </div>
                    {p.image && (
                      <img
                        src={p.image}
                        alt={`${p.title} interface`}
                        width={960}
                        height={600}
                        loading="lazy"
                      />
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {shown.length < matching.length && (
        <button className="btn btn--ghost index-more" onClick={() => setAll(true)}>
          Show all {matching.length} projects
        </button>
      )}

      <div className={`index-preview ${shot ? "is-on" : ""}`} ref={preview} aria-hidden="true">
        {shot && <img src={shot} alt="" />}
      </div>
    </div>
  );
};

export default ProjectIndex;
