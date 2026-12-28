import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { counts, projects, type FeaturedProject } from "../data/site";
import Matrix from "./Matrix";
import Links from "./Links";
import ProjectIndex from "./ProjectIndex";
import SectionHead from "./SectionHead";
import "./styles/work.css";

const Media = ({ p }: { p: FeaturedProject }) => (
  <a
    className="case-media"
    href={p.links[0].href}
    target="_blank"
    rel="noreferrer"
    data-cursor={p.links[0].label === "GitHub" ? "View code" : p.links[0].label}
    tabIndex={-1}
    aria-hidden="true"
  >
    {p.image && <img src={p.image} alt="" width={1440} height={900} loading="lazy" />}
    {p.diagram && (
      <span className="case-diagram">
        <Matrix glyph={p.diagram.glyph} cols={72} rows={28} />
      </span>
    )}
  </a>
);

const Work = () => {
  const root = useRef<HTMLElement>(null);

  // Cards stack through position:sticky where the viewport is big enough to
  // hold a whole one; each recedes as the next slides over it. The query
  // matches the one in work.css: anywhere else cards are plain blocks, and
  // dimming them would grey out something still being read.
  //
  // The dimming rides an overlay's opacity rather than filter:brightness: a
  // card's computed filter starts as `none`, which GSAP can't interpolate.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);

    mm.add(
      ["(min-width: 981px) and (min-height: 780px)", "(min-width: 1241px) and (min-height: 720px)"]
        .map((size) => `${size} and (prefers-reduced-motion: no-preference)`)
        .join(", "),
      () => {
        const cards = gsap.utils.toArray<HTMLElement>(".case");
        cards.slice(0, -1).forEach((card, i) => {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: cards[i + 1],
                start: "top 75%",
                end: "top 12%",
                scrub: 0.4,
              },
            })
            .to(card.querySelector(".case-in"), { scale: 0.94, ease: "none" }, 0)
            .to(card.querySelector(".case-veil"), { opacity: 0.7, ease: "none" }, 0);
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="sec work" id="work" ref={root}>
      <div className="shell">
        <SectionHead
          title="Selected work"
          count={counts.projects}
          note={`${counts.projects} projects, ${counts.live} of them live right now. Start with these six; the rest are in the index below.`}
        />

        <div className="cases">
          {projects.map((p, i) => (
            <article
              className="case"
              id={p.id}
              key={p.id}
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="case-in">
                <div className="case-text">
                  <p className="case-context">{p.context}</p>
                  <h3>{p.title}</h3>
                  <p className="case-kind">{p.kind}</p>
                  <p className="case-summary">{p.summary}</p>
                  <p className="case-stack">{p.stack.join(", ")}</p>
                  <Links className="links--pill" links={p.links} of={p.title} />
                </div>

                <div className={`case-side ${p.diagram ? "has-steps" : ""}`}>
                  <Media p={p} />
                  {p.diagram && (
                    <ol className="case-steps">
                      {p.diagram.steps.map((s) => (
                        <li key={s.name}>
                          <span>{s.name}</span>
                          <b>{s.value}</b>
                          <p>{s.label}</p>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>

                <ul className="case-metrics">
                  {p.metrics.map((m) => (
                    <li key={m.label}>
                      <b>{m.value}</b>
                      <span>{m.label}</span>
                    </li>
                  ))}
                </ul>

                <span className="case-veil" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>

        <ProjectIndex />
      </div>
    </section>
  );
};

export default Work;
