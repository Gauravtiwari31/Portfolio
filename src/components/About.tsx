import { principles, stats } from "../data/site";
import Matrix from "./Matrix";
import "./styles/about.css";

const About = () => {
  return (
    <section className="sec sec--paper about" id="about">
      <div className="shell">
        <h2 className="about-statement" data-split>
          Electronics by degree, backend by choice. I build systems that{" "}
          <em className="hl">have to be right.</em>
        </h2>

        <div className="about-grid">
          <div className="about-copy rv">
            <p>
              I'm a third-year Electronics Engineering student at <b>RGIPT</b> with an online
              Computer Science minor from <b>IIT Mandi</b>. I work in Python (FastAPI) and
              TypeScript (Node.js, Next.js), on PostgreSQL and MongoDB.
            </p>
            <p>
              Right now I'm an open source intern at <b>Open Science Labs</b>. Before that I was a
              React Native intern at <b>NexBrix</b>, where I also built a paid full-stack product.
            </p>
          </div>

          <ul className="about-stats">
            {stats.map((s, i) => (
              <li key={s.label} className="rv" data-rv-delay={i * 0.06}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="principles">
          {principles.map((p, i) => (
            <li key={p.title} className="principle rv" data-rv-delay={i * 0.06}>
              <div className="principle-panel">
                <Matrix glyph={p.glyph} cols={36} rows={27} />
              </div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <a href={p.href} target="_blank" rel="noreferrer">
                From {p.project}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
