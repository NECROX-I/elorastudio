import Accordion from "../components/Accordion";
import Checks from "../components/Checks";
import Media from "../components/Media";
import OfferRow from "../components/OfferRow";
import SectionTitle from "../components/SectionTitle";
import ServiceCard from "../components/ServiceCard";
import Steps from "../components/Steps";
import { serviceMeta } from "../config/seo.js";
import { PROCESS } from "../data/process";
import { getService } from "../data/services";
import { solutionsUsing } from "../data/solutions";
import { openEnquiry } from "../features/enquiry/store";
import useMedia from "../hooks/useMedia";
import usePageMeta from "../hooks/usePageMeta";
import NotFound from "./NotFound";

// /services/<slug> : one service. Everything shown comes from src/data/services.js.
export default function ServiceDetail({ slug }) {
  const service = getService(slug);
  return service ? <Body s={service} /> : <NotFound what="Service" backHref="/services" backLabel="Back to Services" />;
}

function Body({ s }) {
  usePageMeta(serviceMeta(s));
  const wide = useMedia("(min-width: 960px)"); // phones get the short version of each section
  const steps = PROCESS.filter((p) => !p.ongoing);
  const related = s.related.map(getService).filter(Boolean);
  const solutions = solutionsUsing(s.slug).slice(0, 3);
  const caps = s.capabilities.map((c) => ({ title: c.title, body: <p>{c.text}</p> }));

  return (
    <>
      <header className="phead">
        <Media arch priority className="phead__img" src={s.image} alt={s.imageAlt} icon={s.icon} width={1200} height={800} />
        <div className="phead__txt">
          <h1>{s.title}</h1>
          <p className="phead__sub">{s.headline}</p>
          <p className="lead on-d">{s.intro}</p>
          <button type="button" className="btn" onClick={() => openEnquiry(s.title)}>
            Discuss your project
          </button>
        </div>
      </header>

      <section className="wrap sec sec--tight" aria-labelledby="cap-h">
        <SectionTitle id="cap-h" title="What we provide" text={wide ? "Choose what your project needs." : undefined} />
        {wide ? (
          <Accordion items={caps} initial={0} />
        ) : (
          <ul className="tags">
            {s.capabilities.map((c) => (
              <li key={c.title}>{c.title}</li>
            ))}
          </ul>
        )}
      </section>

      <section className="wrap sec sec--tight" aria-labelledby="prob-h">
        <SectionTitle id="prob-h" title="Problems we help solve" />
        <Checks items={s.problems} />
      </section>

      <section className="wrap sec sec--tight" aria-labelledby="how-h">
        <SectionTitle
          id="how-h"
          title="How we deliver"
          text={wide ? "Every project follows the same five steps, with support continuing after delivery." : "Same five steps every time."}
          to="/about#process"
          toLabel="Full process"
        />
        <Steps steps={steps} compact />
      </section>

      <section className="sec sec--tight" aria-labelledby="rel-h">
        <div className="wrap">
          <SectionTitle id="rel-h" title="Related services" />
        </div>
        {wide ? (
          <ul className="rail" aria-label="Related services">
            {related.map((r) => (
              <ServiceCard key={r.slug} item={r} />
            ))}
          </ul>
        ) : (
          <ul className="wrap rows" aria-label="Related services">
            {related.map((r) => (
              <OfferRow key={r.slug} item={r} base="/services" />
            ))}
          </ul>
        )}
        {solutions.length > 0 && (
          <div className="wrap sub">
            <h3 className="sub__h">Solutions that include {s.title}</h3>
            <ul className="rows">
              {solutions.map((x) => (
                <OfferRow key={x.slug} item={x} base="/solutions" />
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
