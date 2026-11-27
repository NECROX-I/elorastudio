import { useId, useState } from "react";

// One accessible accordion (FAQ, service capabilities). items: [{ title, body }]
// Only one panel is open at a time. Up / Down / Home / End move between the headings. `initial` opens one at the start.
export default function Accordion({ items, className = "", initial = -1 }) {
  const uid = useId();
  const [cur, setCur] = useState(initial);
  const toggle = (i) => setCur(cur === i ? -1 : i);
  const onKey = (e) => {
    const go = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    const n = items.length;
    let to = -1;
    if (go) to = (Number(e.currentTarget.dataset.i) + go + n) % n;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = n - 1;
    if (to < 0) return;
    e.preventDefault();
    document.getElementById(`${uid}-h${to}`)?.focus();
  };
  return (
    <div className={`acc ${className}`}>
      {items.map((it, i) => {
        const on = cur === i;
        return (
          <div className={`acc__item${on ? " on" : ""}`} key={it.title}>
            <h3 className="acc__h">
              <button
                type="button"
                id={`${uid}-h${i}`}
                data-i={i}
                aria-expanded={on}
                aria-controls={`${uid}-p${i}`}
                onClick={() => toggle(i)}
                onKeyDown={onKey}
              >
                <span className="acc__t">{it.title}</span>
                <i className="acc__ico" aria-hidden="true" />
              </button>
            </h3>
            <div className="acc__p" id={`${uid}-p${i}`} role="region" aria-labelledby={`${uid}-h${i}`}>
              <div className="acc__in">{it.body}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
