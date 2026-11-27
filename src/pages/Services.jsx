import Icon from "../components/Icon";
import OfferRow from "../components/OfferRow";
import PageHead, { Switch } from "../components/PageHead";
import SectionTitle from "../components/SectionTitle";
import { servicesIndexMeta } from "../config/seo.js";
import { SERVICES, SERVICES_OVERVIEW } from "../data/services";
import { NOT_SURE, openEnquiry } from "../features/enquiry/store";
import usePageMeta from "../hooks/usePageMeta";

// /services : the six service divisions as a list you can scan with a thumb. All content comes from src/data/services.js.
export default function Services() {
  usePageMeta(servicesIndexMeta());
  return (
    <>
      <div className="wrap">
        <Switch current="services" />
        <PageHead title={SERVICES_OVERVIEW.h1} lead={SERVICES_OVERVIEW.lead} />
      </div>
      <section className="wrap sec sec--tight" aria-labelledby="six-h">
        <SectionTitle id="six-h" title="Six services" text="Open one to see what it covers and solves." />
        <ul className="rows rows--pic">
          {SERVICES.map((s) => (
            <OfferRow key={s.slug} item={s} base="/services" picture />
          ))}
        </ul>
      </section>
      <section className="wrap sec sec--tight">
        <div className="help">
          <Icon name="spark" size={22} />
          <div>
            <h2>Not sure which one fits?</h2>
            <p>Share the goal and we'll suggest the simplest route.</p>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => openEnquiry(NOT_SURE)}>
              Discuss your project
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
