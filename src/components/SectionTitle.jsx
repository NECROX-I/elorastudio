import Link from "./Link";

// A section heading with an optional one-line intro and an optional "See all" link on the right.
export default function SectionTitle({ title, text, to, toLabel = "See all", id, level = 2 }) {
  const H = `h${level}`;
  return (
    <header className="sect-h">
      <div>
        <H id={id}>{title}</H>
        {text && <p>{text}</p>}
      </div>
      {to && (
        <Link href={to} className="sect-h__all">
          {toLabel}
        </Link>
      )}
    </header>
  );
}
