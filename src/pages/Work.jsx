import { useState } from "react";
import Icon, { dataIcon } from "../components/Icon";
import PageHead from "../components/PageHead";
import WorkCard from "../components/WorkCard";
import { workMeta } from "../config/seo.js";
import { LAYOUTS, layoutOf } from "../data/layouts";
import { WORKS } from "../data/works";
import { openEnquiry } from "../features/enquiry/store";
import usePageMeta from "../hooks/usePageMeta";

// Client projects come first, then personal ones. Each card's category says which service it belongs to.
const ORDERED = [...WORKS].sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "client" ? -1 : 1));

// /work : every project, as a feed. Filter chips only appear when the portfolio spans more than one service.
export default function Work() {
  usePageMeta(workMeta());
  const [filter, setFilter] = useState("all");
  const present = Object.keys(LAYOUTS).filter((k) => WORKS.some((w) => layoutOf(w) === k));
  const shown = ORDERED.filter((w) => filter === "all" || layoutOf(w) === filter);

  return (
    <>
      <div className="wrap">
        <PageHead title="Our Work" lead="Open a project to see every page, screen and detail." leadShort="Tap a project to see it all." />
        {present.length > 1 && (
          <div className="filter" role="group" aria-label="Filter projects by service">
            {["all", ...present].map((k) => (
              <button key={k} type="button" className={`chip${filter === k ? " on" : ""}`} aria-pressed={filter === k} onClick={() => setFilter(k)}>
                {k !== "all" && <Icon name={dataIcon(LAYOUTS[k].icon)} size={16} />}
                {k === "all" ? "All" : LAYOUTS[k].label}
              </button>
            ))}
          </div>
        )}
        {shown.length > 0 ? (
          <ul className="works">
            {shown.map((w) => (
              <li key={w.id}>
                <WorkCard w={w} level={2} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="help">
            <Icon name="spark" size={22} />
            <div>
              <h2>Projects are on their way</h2>
              <p>Tell us what you need and yours could be the next one here.</p>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => openEnquiry()}>
                Start a project
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
