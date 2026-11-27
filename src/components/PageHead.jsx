import Link from "./Link";

const NOTES = {
  services: "What we can do. Hire one specialist service for a single job or an ongoing need.",
  solutions: "What you achieve. Several services combined around one business outcome.",
};

// The top of the Services and Solutions pages: the two-way switch, the page title and its introduction.
export function Switch({ current }) {
  return (
    <div className="seg-wrap">
      <nav className="seg" aria-label="Browse by">
        <Link href="/services" tab aria-current={current === "services" ? "page" : undefined}>
          Services
        </Link>
        <Link href="/solutions" tab aria-current={current === "solutions" ? "page" : undefined}>
          Solutions
        </Link>
      </nav>
      <p className="seg__note">{NOTES[current]}</p>
    </div>
  );
}

export default function PageHead({ title, lead, children }) {
  return (
    <header className="phead phead--plain">
      {children}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
}
