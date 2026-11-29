import Link from "./Link";

const NOTES = {
  services: "What we do. Hire one service or several.",
  solutions: "What you get. Services combined around one goal.",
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

// leadShort (optional): a one-line version of the lead, shown instead of it on phones.
export default function PageHead({ title, lead, leadShort, children }) {
  return (
    <header className="phead phead--plain">
      {children}
      <h1>{title}</h1>
      {lead && (
        <p className="lead">
          {leadShort ? (
            <>
              <span className="on-d">{lead}</span>
              <span className="on-m">{leadShort}</span>
            </>
          ) : (
            lead
          )}
        </p>
      )}
    </header>
  );
}
