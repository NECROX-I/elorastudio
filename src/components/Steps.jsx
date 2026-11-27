// A numbered sequence on a vertical line (the numbers mean something here: each step follows the one before).
export default function Steps({ steps }) {
  return (
    <ol className="steps">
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
