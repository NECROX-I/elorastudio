import Icon from "./Icon";

// A plain list where each line has a tick: problems we solve, what's included.
export default function Checks({ items }) {
  return items?.length ? (
    <ul className="checks">
      {items.map((t) => (
        <li key={t}>
          <Icon name="check" size={18} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  ) : null;
}
