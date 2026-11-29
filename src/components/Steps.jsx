// A numbered sequence on a vertical line (the numbers mean something here: each step follows the one before).
// compact: on phones the steps become one row of numbered arches with only their names (see mobile-lite.css);
// from 960px it looks exactly like the normal list.
export default function Steps({ steps, compact = false }) {
  return (
    <ol className={`steps${compact ? " steps--row" : ""}`} style={compact ? { "--n": steps.length } : undefined}>
      {steps.map((p, i) => (
        <li key={p.title}>
          <b aria-hidden="true">{i + 1}</b>
          <h3>{p.title}</h3>
          {p.text && <p>{p.text}</p>}
          {p.tool && <span className="steps__tool">{p.tool}</span>}
        </li>
      ))}
    </ol>
  );
}
