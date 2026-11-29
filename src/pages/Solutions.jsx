import Icon from "../components/Icon";
import Media from "../components/Media";
import OfferRow from "../components/OfferRow";
import PageHead, { Switch } from "../components/PageHead";
import SectionTitle from "../components/SectionTitle";
import { solutionsIndexMeta } from "../config/seo.js";
import { SOLUTIONS, SOLUTIONS_OVERVIEW } from "../data/solutions";
import { NOT_SURE, openEnquiry } from "../features/enquiry/store";
import useMedia from "../hooks/useMedia";
import usePageMeta from "../hooks/usePageMeta";

// /solutions : the five integrated solutions. All content comes from src/data/solutions.js.
export default function Solutions() {
  usePageMeta(solutionsIndexMeta());
  const wide = useMedia("(min-width: 960px)"); // the picture is for the desktop header only; phones skip the download
  return (
    <>
      <div className="wrap ohead">
        <div>
          <Switch current="solutions" />
          <PageHead title={SOLUTIONS_OVERVIEW.h1} lead={SOLUTIONS_OVERVIEW.lead} leadShort={SOLUTIONS_OVERVIEW.short} />
        </div>
        {wide && <Media className="ohead__img" src={SOLUTIONS_OVERVIEW.image} alt={SOLUTIONS_OVERVIEW.imageAlt} icon="Layers" priority width={1200} height={800} />}
      </div>
      <section className="wrap sec sec--tight" aria-labelledby="five-h">
        <SectionTitle id="five-h" title="Five solutions" text="Open one to see what it includes." />
        <ul className="rows rows--pic">
          {SOLUTIONS.map((s) => (
            <OfferRow key={s.slug} item={s} base="/solutions" picture />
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
