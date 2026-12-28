import { background, currentRole, pastRoles, type Shift } from "../data/site";
import Matrix from "./Matrix";
import SectionHead from "./SectionHead";
import "./styles/experience.css";

const DOTS = 30;

/** Before and after on one dotted scale; the red run is what changed. */
const ShiftBar = ({ s }: { s: Shift }) => {
  const [lo, hi] = [Math.min(s.from, s.to), Math.max(s.from, s.to)].map((v) =>
    Math.round((v / s.max) * DOTS)
  );
  const dropped = s.to < s.from;
  return (
    <li className="shift">
      <span className="shift-label">{s.label}</span>
      <p className="shift-v">
        <span>
          {s.from}
          <i aria-hidden="true"> → </i>
          <span className="sr-only"> to </span>
        </span>
        <b>{s.to}</b>
        <span>{s.unit}</span>
      </p>
      <span className="shift-bar" aria-hidden="true">
        {Array.from({ length: DOTS }, (_, i) => (
          <i key={i} className={i < lo ? "is-on" : i < hi ? (dropped ? "is-cut" : "is-gain") : ""} />
        ))}
      </span>
      <span className="shift-note">{s.note}</span>
    </li>
  );
};

const Experience = () => {
  return (
    <section className="sec sec--paper exp" id="experience">
      <div className="shell">
        <SectionHead title="Experience" note="Remote internships in 2026, alongside the degree." />

        <article className="exp-now rv">
          <div className="exp-trace">
            <Matrix glyph="pulse" cols={132} rows={20} />
          </div>
          <div className="exp-now-head">
            <div>
              <span className="exp-when">
                <i className="live-dot" />
                {currentRole.when}
              </span>
              <h3>{currentRole.org}</h3>
              <p>
                {currentRole.role}. {currentRole.where}.
              </p>
            </div>
            <p className="exp-now-body">{currentRole.body}</p>
          </div>
          <ul className="shifts">
            {currentRole.shifts.map((s) => (
              <ShiftBar key={s.label} s={s} />
            ))}
          </ul>
        </article>

        <div className="exp-past">
          {pastRoles.map((r, i) => (
            <article key={r.org} className="exp-role rv" data-rv-delay={i * 0.08}>
              <span className="exp-when">{r.when}</span>
              <h3>{r.org}</h3>
              <p className="exp-title">
                {r.role}. {r.where}.
              </p>
              <ul>
                {r.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <p className="exp-fig">
                <b>{r.value}</b>
                {r.valueLabel}
              </p>
            </article>
          ))}
        </div>

        <h3 className="exp-sub">Education and leadership</h3>
        <ul className="exp-table">
          {background.map((b) => (
            <li key={b.what}>
              <span className="exp-when">{b.when}</span>
              <strong>{b.what}</strong>
              <span>
                {b.where}
                {b.note && <em>{b.note}</em>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Experience;
