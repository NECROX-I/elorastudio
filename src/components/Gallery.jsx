import { useEffect, useRef, useState } from "react";
import Link from "./Link";

// A project's pictures as a row you swipe through, one and a bit on screen at a time. Tap one to open it full screen
// (/work/<slug>/<n>). frame="browser" draws a small browser bar above each picture (for websites).
export default function Gallery({ work, frame = "plain" }) {
  const shots = work.screenshots ?? [];
  const track = useRef(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const on = () => {
      const a = el.children[0];
      const b = el.children[1];
      const step = a && b ? b.offsetLeft - a.offsetLeft : el.clientWidth;
      setAt(Math.min(shots.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, [shots.length]);

  if (!shots.length) {
    return work.image ? (
      <div className="gal gal--one">
        <figure className={`gal__fr gal__fr--${frame}`}>
          <img src={work.image} alt={work.title} width="1200" height="800" decoding="async" />
        </figure>
      </div>
    ) : null;
  }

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
    </div>
  );
}
