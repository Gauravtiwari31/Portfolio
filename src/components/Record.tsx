import { achievements, counts, hackathons, openSource } from "../data/site";
import Arrow from "./Arrow";
import SectionHead from "./SectionHead";
import "./styles/record.css";

const Record = () => {
  return (
    <section className="sec record" id="record">
      <div className="shell">
        <SectionHead
          title="On the record"
          note="Code that other maintainers merged, competitions with a leaderboard, and ratings you can look up."
        />

        <div className="record-grid">
          <div className="tile oss rv">
            <div className="tile-head">
              <h3>Open source</h3>
              <span>
                {counts.merged} merged, {counts.inReview} in review
              </span>
            </div>

            <ul>
              {openSource.map((c) => (
                <li key={c.repo}>
                  <div className="oss-top">
                    <a href={c.href} target="_blank" rel="noreferrer">
                      {c.repo}
                    </a>
                    <span className={`oss-status is-${c.status}`}>
                      {c.status === "merged" ? "Merged" : "In review"}
                    </span>
                  </div>
                  <p>{c.summary}</p>
                  <div className="oss-prs">
                    {c.prs.map((pr) => (
                      <a key={pr} href={`${c.href}/pull/${pr}`} target="_blank" rel="noreferrer">
                        #{pr}
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="ratings">
            {achievements.map((a, i) => {
              const body = (
                <>
                  <span className="rating-title">
                    {a.title}
                    {a.href && <Arrow />}
                  </span>
                  <b>{a.value}</b>
                  <p>{a.body}</p>
                </>
              );
              return a.href ? (
                <a
                  key={a.title}
                  className="tile rating rv"
                  data-rv-delay={i * 0.06}
                  href={a.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {body}
                </a>
              ) : (
                <div key={a.title} className="tile rating rv" data-rv-delay={i * 0.06}>
                  {body}
                </div>
              );
            })}
          </div>
        </div>

        <div className="hack-head">
          <h3>Hackathons and competitions</h3>
          <span>
            {hackathons.length} entries, {counts.teamsLed} as team lead
          </span>
        </div>
        <ul className="hack">
          {hackathons.map((h) => (
            <li key={h.event} className={h.placed ? "is-placed" : ""}>
              <strong>{h.event}</strong>
              <span className="hack-result">{h.result}</span>
              <span className="hack-entry">{h.entry}</span>
              <span className="hack-lead">{h.lead ? "Team lead" : ""}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Record;
