import type { ReactNode } from "react";

type Props = {
  title: ReactNode;
  /** dot-matrix figure set beside the title */
  count?: number;
  note?: ReactNode;
};

const SectionHead = ({ title, count, note }: Props) => (
  <header className="sec-head">
    <div className="sec-title">
      <h2 data-split>{title}</h2>
      {count !== undefined && <span className="sec-count rv">{count}</span>}
    </div>
    {note && <p className="sec-note rv">{note}</p>}
  </header>
);

export default SectionHead;
