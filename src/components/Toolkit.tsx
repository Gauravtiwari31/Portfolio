import { toolkit } from "../data/site";
import SectionHead from "./SectionHead";
import "./styles/toolkit.css";

const Toolkit = () => {
  return (
    <section className="sec toolkit" id="toolkit">
      <div className="shell">
        <SectionHead title="Toolkit" note="What the projects above are built with." />

        <dl className="tools">
          {toolkit.map((g) => (
            <div key={g.title}>
              <dt>{g.title}</dt>
              <dd>
                {g.items.map((it) => (
                  <span key={it}>{it}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Toolkit;
