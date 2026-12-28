import type { Link } from "../data/site";
import Arrow from "./Arrow";

/** External project links; `of` names the project for screen readers. */
const Links = ({ links, of, className = "" }: { links: Link[]; of: string; className?: string }) => (
  <span className={`links ${className}`}>
    {links.map((l) => (
      <a key={l.href} href={l.href} target="_blank" rel="noreferrer" aria-label={`${of}: ${l.label}`}>
        {l.label}
        <Arrow />
      </a>
    ))}
  </span>
);

export default Links;
