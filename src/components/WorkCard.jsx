import { useEffect, useRef, useState } from "react";
import { LAYOUTS, layoutOf } from "../data/layouts";
import Icon, { dataIcon } from "./Icon";
import Link from "./Link";

// One project: its cover on a dark mat (a tall poster is shown whole, never cropped), the category, the title, one line.
export default function WorkCard({ w, level = 3 }) {
  const H = `h${level}`;
  const layout = layoutOf(w);
  const img = useRef(null);
  const [tall, setTall] = useState(false);
  const measure = () => {
    const el = img.current;
    if (el?.naturalWidth) setTall(el.naturalHeight > el.naturalWidth);
  };
  useEffect(measure, []);

  return (
    <article className="work">
      <Link href={`/work/${w.slug}`} className="work__a">
        <div className={`work__mat${tall ? " tall" : ""}`}>
          {w.image ? (
            <img ref={img} src={w.image} alt="" width="800" height="500" loading="lazy" decoding="async" onLoad={measure} />
          ) : (
            <span className="work__ph">
              <Icon name={dataIcon(LAYOUTS[layout].icon)} size={28} />
              {w.status || "Coming soon"}
            </span>
          )}
        </div>
        <p className="work__cat">
          <Icon name={dataIcon(LAYOUTS[layout].icon)} size={16} /> {w.category}
        </p>
        <H>{w.title}</H>
        {w.shortDescription && <p className="work__d">{w.shortDescription}</p>}
      </Link>
    </article>
  );
}
