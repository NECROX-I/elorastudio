import Icon from "../components/Icon";
import OfferRow from "../components/OfferRow";
import PageHead, { Switch } from "../components/PageHead";
import SectionTitle from "../components/SectionTitle";
import { solutionsIndexMeta } from "../config/seo.js";
import { SOLUTIONS, SOLUTIONS_OVERVIEW } from "../data/solutions";
import { NOT_SURE, openEnquiry } from "../features/enquiry/store";
import usePageMeta from "../hooks/usePageMeta";

// /solutions : the five integrated solutions. All content comes from src/data/solutions.js.
export default function Solutions() {
  usePageMeta(solutionsIndexMeta());
  return (
    <>
      <div className="wrap">
        <Switch current="solutions" />
        <PageHead title={SOLUTIONS_OVERVIEW.h1} lead={SOLUTIONS_OVERVIEW.lead} />
      </div>
      <section className="wrap sec sec--tight" aria-labelledby="five-h">
        <SectionTitle id="five-h" title="Five solutions" text="Each one is configurable. We scope only the parts your project needs." />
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
