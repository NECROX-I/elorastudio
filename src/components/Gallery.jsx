import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import Link from "./Link";

// A project's pictures as a row you swipe through, one and a bit on screen at a time. Tap one to open it full screen
// (/work/<slug>/<n>). frame="browser" draws a small browser bar above each picture (for websites).
// With a mouse (desktop) there is no swiping, so two round arrows scroll the row; they hide when everything already fits.
export default function Gallery({ work, frame = "plain" }) {
  const shots = work.screenshots ?? [];
  const track = useRef(null);
  const [at, setAt] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: true });

  // Distance from one picture to the next, so one arrow press moves exactly one picture.
  const stepOf = (el) => {
    const a = el.children[0];
    const b = el.children[1];
    return a && b ? b.offsetLeft - a.offsetLeft : el.clientWidth;
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const on = () => {
      setAt(Math.min(shots.length - 1, Math.max(0, Math.round(el.scrollLeft / stepOf(el)))));
      setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
    };
    on();
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      el.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [shots.length]);

  const nudge = (dir) => {
    const el = track.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * stepOf(el), behavior: calm ? "auto" : "smooth" });
  };

  if (!shots.length) {
    return work.image ? (
      <div className="gal gal--one">
        <figure className={`gal__fr gal__fr--${frame}`}>
          <img src={work.image} alt={work.title} width="1200" height="800" decoding="async" />
        </figure>
      </div>
    ) : null;
  }

  const scrolls = !(edge.start && edge.end);

  return (
    <div className="gal">
      <ul className="gal__track" ref={track} tabIndex={0} role="region" aria-label={`${work.title} images`}>
        {shots.map((src, i) => (
          <li key={`${src}-${i}`}>
            <figure className={`gal__fr gal__fr--${frame}`}>
              <Link href={`/work/${work.slug}/${i + 1}`} aria-label={`View ${work.title} image ${i + 1} of ${shots.length} full screen`}>
                <img src={src} alt={`${work.title}, image ${i + 1}`} width="1200" height="800" loading={i < 2 ? "eager" : "lazy"} decoding="async" />
              </Link>
            </figure>
          </li>
        ))}
      </ul>
      {shots.length > 1 && (
        <p className="gal__n" aria-hidden="true">
          {at + 1} / {shots.length}
        </p>
      )}
      {scrolls && (
        <div className="gal__ui">
          <button type="button" className="gal__btn gal__btn--prev" aria-label="Previous pictures" disabled={edge.start} onClick={() => nudge(-1)}>
            <Icon name="chevronLeft" size={22} />
          </button>
          <button type="button" className="gal__btn gal__btn--next" aria-label="Next pictures" disabled={edge.end} onClick={() => nudge(1)}>
            <Icon name="chevronRight" size={22} />
          </button>
        </div>
      )}
    </div>
  );
}
