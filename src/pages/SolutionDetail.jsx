import Checks from "../components/Checks";
import Icon from "../components/Icon";
import Link from "../components/Link";
import Media from "../components/Media";
import SectionTitle from "../components/SectionTitle";
import ServiceCard from "../components/ServiceCard";
import Steps from "../components/Steps";
import { solutionMeta } from "../config/seo.js";
import { getService } from "../data/services";
import { getSolution } from "../data/solutions";
import { openEnquiry } from "../features/enquiry/store";
import usePageMeta from "../hooks/usePageMeta";
import NotFound from "./NotFound";

// /solutions/<slug> : one integrated solution. Everything shown comes from src/data/solutions.js.
export default function SolutionDetail({ slug }) {
  const solution = getSolution(slug);
  return solution ? <Body s={solution} /> : <NotFound what="Solution" backHref="/solutions" backLabel="Back to Solutions" />;
}

function Body({ s }) {
  usePageMeta(solutionMeta(s));
  const related = s.related.map(getSolution).filter(Boolean);

  return (
    <>
      <header className="phead">
        <Media arch priority className="phead__img" src={s.image} alt={s.imageAlt} icon={s.icon} width={1200} height={800} />
        <div className="phead__txt">
          <h1>{s.title}</h1>
          <p className="phead__sub">{s.headline}</p>
          <p className="lead">{s.text}</p>
          <button type="button" className="btn" onClick={() => openEnquiry(s.title)}>
            Discuss your project
          </button>
        </div>
      </header>

      <section className="wrap sec sec--tight" aria-labelledby="prob-h">
        <SectionTitle id="prob-h" title="Problems this solves" />
        <Checks items={s.problems} />
      </section>

      <section className="wrap sec sec--tight" aria-labelledby="app-h">
        <SectionTitle id="app-h" title="Our approach" />
        <p className="lede">{s.approach}</p>
        <p className="note-box">Solutions are configurable. We scope only the components your project needs, so not every client receives every item listed on this page.</p>
      </section>

      <section className="wrap sec sec--tight" aria-labelledby="inc-h">
        <SectionTitle id="inc-h" title="What's included" text="Components we can combine. Each one is delivered by a service." />
        <ul className="rows">
          {s.deliverables.map((d) => {
            const svc = getService(d.service);
            const inner = (
              <>
                <span className="orow__t">
                  <strong>{d.title}</strong>
                  {svc && <small>{svc.title}</small>}
                </span>
                {svc && <Icon name="chevronRight" size={20} className="orow__go" />}
              </>
            );
            return (
              <li key={d.title}>
                {svc ? (
                  <Link href={`/services/${svc.slug}`} className="orow orow--flat">
                    {inner}
                  </Link>
                ) : (
                  <div className="orow orow--flat">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="wrap sec sec--tight" aria-labelledby="flow-h">
        <SectionTitle id="flow-h" title="Project workflow" text="Five stages from first conversation to handover. Stages can be adjusted to your timeline." />
        <Steps steps={s.workflow} />
      </section>

      {s.addons?.length > 0 && (
        <section className="wrap sec sec--tight" aria-labelledby="add-h">
          <SectionTitle id="add-h" title="Optional add-ons" text="Extras you can add, or leave out." />
          <ul className="tags">
            {s.addons.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="sec sec--tight" aria-labelledby="rel-h">
          <div className="wrap">
            <SectionTitle id="rel-h" title="Related solutions" />
          </div>
          <ul className="rail" aria-label="Related solutions">
            {related.map((r) => (
              <ServiceCard key={r.slug} item={r} base="/solutions" />
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
