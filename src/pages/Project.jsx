import Checks from "../components/Checks";
import Gallery from "../components/Gallery";
import Icon from "../components/Icon";
import Link from "../components/Link";
import Steps from "../components/Steps";
import { projectMeta } from "../config/seo.js";
import { feedbackFor } from "../data/feedback";
import { LAYOUTS, layoutOf } from "../data/layouts";
import { getWork, WORKS } from "../data/works";
import usePageMeta from "../hooks/usePageMeta";
import NotFound from "./NotFound";

// /work/<slug> : one project. One page that adapts to the project's data: every block hides itself when its data is missing,
// so a poster, a website, an automation or a spreadsheet all fit (see the field list at the top of src/data/works.js).
export default function Project({ slug }) {
  const work = getWork(slug);
  return work ? <Body work={work} /> : <NotFound what="Project" backHref="/work" backLabel="Back to Work" />;
}

function Body({ work }) {
  usePageMeta(projectMeta(work));
  const layout = layoutOf(work);
  const features = work.features ?? [];
  const tech = work.technologies ?? [];
  const quotes = feedbackFor(work.slug);
  const at = WORKS.findIndex((w) => w.id === work.id);
  const next = WORKS.length > 1 ? WORKS[(at + 1) % WORKS.length] : null;
  const prev = WORKS.length > 2 ? WORKS[(at - 1 + WORKS.length) % WORKS.length] : null;
  const facts = [
    ["Category", work.category],
    ["Service", LAYOUTS[layout].label],
    ["Type", work.type],
    ["Client", work.client],
    ["Delivered", work.delivered],
    ["Status", work.status],
  ].filter(([, v]) => v);

  return (
    <>
      <Gallery work={work} frame={layout === "web" ? "browser" : "plain"} />

      <div className="wrap pj">
        <header className="pj__head">
          <h1>{work.title}</h1>
          {(work.liveUrl || work.repoUrl) && (
            <div className="stack">
              {work.liveUrl && (
                <a className="btn" href={work.liveUrl} target="_blank" rel="noopener noreferrer">
                  Visit live site <Icon name="external" size={17} />
                </a>
              )}
              {work.repoUrl && (
                <a className="btn btn--ghost" href={work.repoUrl} target="_blank" rel="noopener noreferrer">
                  View code
                </a>
              )}
            </div>
          )}
        </header>

        {work.metrics?.length > 0 && (
          <dl className="metrics">
            {work.metrics.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <section className="pj__sec">
          <h2>Overview</h2>
          <p>{work.overview}</p>
        </section>

        {work.problem && (
          <section className="pj__sec">
            <h2>The problem</h2>
            <p>{work.problem}</p>
          </section>
        )}

        {work.steps?.length > 0 && (
          <section className="pj__sec">
            <h2>{layout === "automation" ? "How the workflow runs" : "What we did"}</h2>
            <Steps steps={work.steps} />
          </section>
        )}

        {work.outcome && (
          <section className="pj__sec">
            <h2>The outcome</h2>
            <p>{work.outcome}</p>
          </section>
        )}

        {features.length > 0 && (
          <section className="pj__sec">
            <h2>What's included</h2>
            <Checks items={features} />
          </section>
        )}

        {work.modules?.length > 0 && (
          <section className="pj__sec">
            <h2>What's inside</h2>
            <div className="mods">
              {work.modules.map((m) => (
                <article key={m.title}>
                  <h3>{m.title}</h3>
                  {m.text && <p>{m.text}</p>}
                </article>
              ))}
            </div>
          </section>
        )}

        {tech.length > 0 && (
          <section className="pj__sec">
            <h2>Built with</h2>
            <ul className="tags">
              {tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="pj__sec" aria-label="Project details">
          <dl className="facts">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {quotes.length > 0 && (
          <section className="pj__sec">
            <h2>Client feedback</h2>
            {quotes.map((q) => (
              <figure className="quote" key={q.quote}>
                <blockquote>{q.quote}</blockquote>
                <figcaption>
                  {q.name}
                  {q.role && <small>{q.role}</small>}
                </figcaption>
              </figure>
            ))}
          </section>
        )}

        {next && (
          <nav className="pn" aria-label="More projects">
            {prev ? (
              <Link href={`/work/${prev.slug}`} className="pn__a">
                <small>
                  <Icon name="arrowLeft" size={15} /> Previous
                </small>
                <strong>{prev.title}</strong>
              </Link>
            ) : (
              <span />
            )}
            <Link href={`/work/${next.slug}`} className="pn__a pn__a--next">
              <small>
                Next <Icon name="arrowRight" size={15} />
              </small>
              <strong>{next.title}</strong>
            </Link>
          </nav>
        )}
      </div>
    </>
  );
}
