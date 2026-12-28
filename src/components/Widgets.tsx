import { useEffect, useState } from "react";
import { scrollToId } from "../lib/gsap";
import { counts, currentRole, profile } from "../data/site";
import Matrix from "./Matrix";
import "./styles/widgets.css";

const time = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

const Clock = () => {
  const [now, setNow] = useState(() => time.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setNow(time.format(new Date())), 1000);
    return () => clearInterval(id);
  }, []);
  return <b className="widget-v">{now}</b>;
};

type Props = { to: string; title: string; note: string; children: React.ReactNode };

const Widget = ({ to, title, note, children }: Props) => (
  <a
    className="widget"
    href={`#${to}`}
    onClick={(e) => {
      e.preventDefault();
      scrollToId(to);
    }}
  >
    <span className="widget-top">{children}</span>
    <strong>{title}</strong>
    <span className="widget-note">{note}</span>
  </a>
);

/** The home-screen row under the name: four facts, each with a live readout. */
const Widgets = () => (
  <div className="widgets shell">
    <Widget to="experience" title={currentRole.org} note={currentRole.role}>
      <span className="widget-now">
        <i className="live-dot" />
        Now
      </span>
      <Matrix glyph="pulse" cols={34} rows={13} />
    </Widget>

    <Widget to="amazon-ml" title="Rank of 29,000+ teams" note="Amazon ML Challenge 2026">
      <b className="widget-v">344</b>
      <Matrix glyph="rank" cols={29} rows={10} label="290 dots, one per hundred teams. His is the fourth." />
    </Widget>

    <Widget
      to="record"
      title="Open-source PRs merged"
      note={`${counts.inReview} more in review`}
    >
      <b className="widget-v">{counts.merged}</b>
      <span className="widget-prs" aria-hidden="true">
        {Array.from({ length: counts.merged + counts.inReview }, (_, i) => (
          <i key={i} className={i < counts.merged ? "is-merged" : ""} />
        ))}
      </span>
    </Widget>

    <Widget to="contact" title={profile.location} note={profile.timezone}>
      <Clock />
      <Matrix glyph="seconds" cols={15} rows={4} />
    </Widget>
  </div>
);

export default Widgets;
