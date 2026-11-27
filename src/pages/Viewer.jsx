import { useEffect, useRef } from "react";
import Icon from "../components/Icon";
import Link from "../components/Link";
import { goBack, navigate } from "../app/router";
import { SITE } from "../config/site";
import { getWork } from "../data/works";
import usePageMeta from "../hooks/usePageMeta";
import NotFound from "./NotFound";

// Which way the last swipe went, so the new picture can slide in from the right side.
let lastDir = 0;

// /work/<slug>/<n> : one picture, full screen. Swipe or use the arrows to browse (this replaces the page rather than stacking
// history, so one Back always returns to the project). Pinch to zoom is the browser's own.
export default function Viewer({ slug, n }) {
  const work = getWork(slug);
  const total = work?.screenshots?.length ?? 0;
  const index = Number(n);
  const ok = !!work && Number.isInteger(index) && index >= 1 && index <= total;
  return ok ? <Stage work={work} index={index} total={total} /> : <NotFound what="Image" backHref={work ? `/work/${work.slug}` : "/work"} backLabel={work ? `Back to ${work.title}` : "Back to Work"} />;
}

function Stage({ work, index, total }) {
  const shots = work.screenshots;
  const base = `/work/${work.slug}`;
  const prev = total > 1 ? `${base}/${index === 1 ? total : index - 1}` : null;
  const next = total > 1 ? `${base}/${index === total ? 1 : index + 1}` : null;
  const x0 = useRef(null);
  const thumbs = useRef(null);

  // One picture of a project: kept out of search results (the project page is the one to find).
  usePageMeta({
    path: `${base}/${index}`,
    title: `${work.title} — image ${index} of ${total} — ${SITE.name}`,
    description: `${work.title}, image ${index} of ${total}.`,
    noindex: true,
  });

  const go = (to, dir) => {
    lastDir = dir;
    navigate(to, { replace: true });
  };

  // Keep the current thumbnail in view (scrolls only the strip, never the page).
  useEffect(() => {
    const strip = thumbs.current;
    const cur = strip?.querySelector(".on");
    if (strip && cur) strip.scrollTo({ left: cur.offsetLeft - (strip.clientWidth - cur.offsetWidth) / 2, behavior: "smooth" });
  }, [index]);

  // Keyboard: left and right arrows to browse, Escape to close.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft" && prev) go(prev, -1);
      else if (e.key === "ArrowRight" && next) go(next, 1);
      else if (e.key === "Escape") goBack(base);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, base]);

  // Swipe left or right to browse. Ignored while pinching or when zoomed in, so zooming into a poster never flips the picture.
  const onTouchStart = (e) => {
    const zoomed = (window.visualViewport?.scale ?? 1) > 1.02;
    x0.current = e.touches.length === 1 && !zoomed ? e.touches[0].clientX : null;
  };
  const onTouchEnd = (e) => {
    if (x0.current === null) return;
    const dx = e.changedTouches[0].clientX - x0.current;
    x0.current = null;
    if (Math.abs(dx) < 50) return;
    if (dx < 0 && next) go(next, 1);
    if (dx > 0 && prev) go(prev, -1);
  };

  return (
    <section className="vw" aria-label={`${work.title}, image ${index} of ${total}`}>
      <header className="vw__top">
        <button type="button" className="icon-btn" aria-label={`Close and go back to ${work.title}`} onClick={() => goBack(base)}>
          <Icon name="x" size={22} />
        </button>
        <h1 className="vw__cnt">
          {work.title}
          <small>
            {index} of {total}
          </small>
        </h1>
      </header>

      <div className="vw__stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <img key={shots[index - 1]} data-dir={lastDir} src={shots[index - 1]} alt={`${work.title}, image ${index} of ${total}`} decoding="async" />
      </div>

      {total > 1 && (
        <div className="vw__foot">
          <button type="button" className="icon-btn" aria-label="Previous image" onClick={() => go(prev, -1)}>
            <Icon name="chevronLeft" size={22} />
          </button>
          <nav className="vw__thumbs" aria-label="All images" ref={thumbs}>
            {shots.map((src, i) => (
              <Link key={`${src}-${i}`} href={`${base}/${i + 1}`} replace className={i + 1 === index ? "on" : ""} aria-label={`Image ${i + 1} of ${total}`} aria-current={i + 1 === index ? "true" : undefined}>
                <img src={src} alt="" loading="lazy" decoding="async" />
              </Link>
            ))}
          </nav>
          <button type="button" className="icon-btn" aria-label="Next image" onClick={() => go(next, 1)}>
            <Icon name="chevronRight" size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
