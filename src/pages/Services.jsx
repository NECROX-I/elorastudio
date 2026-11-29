import Icon from "../components/Icon";
import Media from "../components/Media";
import OfferRow from "../components/OfferRow";
import PageHead, { Switch } from "../components/PageHead";
import SectionTitle from "../components/SectionTitle";
import { servicesIndexMeta } from "../config/seo.js";
import { SERVICES, SERVICES_OVERVIEW } from "../data/services";
import { NOT_SURE, openEnquiry } from "../features/enquiry/store";
import useMedia from "../hooks/useMedia";
import usePageMeta from "../hooks/usePageMeta";

// /services : the six service divisions as a list you can scan with a thumb. All content comes from src/data/services.js.
export default function Services() {
  usePageMeta(servicesIndexMeta());
  const wide = useMedia("(min-width: 960px)"); // the picture is for the desktop header only; phones skip the download
  return (
    <>
      <div className="wrap ohead">
        <div>
          <Switch current="services" />
          <PageHead title={SERVICES_OVERVIEW.h1} lead={SERVICES_OVERVIEW.lead} leadShort={SERVICES_OVERVIEW.short} />
        </div>
        {wide && <Media className="ohead__img" src={SERVICES_OVERVIEW.image} alt={SERVICES_OVERVIEW.imageAlt} icon="Palette" priority width={1200} height={800} />}
      </div>
      <section className="wrap sec sec--tight" aria-labelledby="six-h">
        <SectionTitle id="six-h" title="Six services" text="Open one to see what it covers." />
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
