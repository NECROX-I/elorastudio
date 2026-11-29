import { useState } from "react";
import Accordion from "../components/Accordion";
import Icon, { dataIcon } from "../components/Icon";
import InstallCard from "../components/InstallCard";
import SectionTitle from "../components/SectionTitle";
import Steps from "../components/Steps";
import { aboutMeta } from "../config/seo.js";
import { FEATURES, SITE } from "../config/site";
import { FAQ } from "../data/faq";
import { PROCESS } from "../data/process";
import { SERVICES } from "../data/services";
import { FOUNDERS, MEMBERS } from "../data/team";
import { WHY } from "../data/why";
import { openEnquiry } from "../features/enquiry/store";
import usePageMeta from "../hooks/usePageMeta";

// Founders first, then members.
const PEOPLE = [...FOUNDERS.map((p) => ({ ...p, kind: "Founder" })), ...MEMBERS.map((p) => ({ ...p, kind: "Member" }))];

// Accepts "/team/me.jpg", "team/me.jpg", "public/team/me.jpg" or a full https:// address, so a small slip in the path still works.
const src = (photo) => (/^(https?:)?\/\//.test(photo) ? photo : `/${photo.replace(/^\/+/, "").replace(/^public\//, "")}`);

// One person in an arch-shaped frame. With no photo (or if it fails to load) the frame shows the first letter of the name.
// Optional `focus` ("x% y%") keeps the face in view when the photo is cropped to the frame.
function Person({ person, first }) {
  const { name, role, photo, focus, kind } = person;
  const [bad, setBad] = useState(false);
  const url = photo && !bad ? src(photo) : null;
  return (
    <li className="tm__c">
      <div className="tm__ph arch">
        {url ? (
          <img src={url} alt="" width="400" height="500" style={{ objectPosition: focus || "50% 20%" }} loading={first ? "eager" : "lazy"} decoding="async" onError={() => setBad(true)} />
        ) : (
          <span className="tm__init" aria-hidden="true">
            {name.trim().charAt(0).toUpperCase()}
          </span>
        )}
      </div>
      <p className="tm__n">{name}</p>
      <p className="tm__r">{role || kind}</p>
    </li>
  );
}

// /about : the studio, the people, how a project runs, and the questions people ask.
export default function About() {
  usePageMeta(aboutMeta());
  const steps = PROCESS.filter((p) => !p.ongoing);
  const ongoing = PROCESS.find((p) => p.ongoing);
  // Counted from your own data, so these can never drift out of date.
  const facts = [
    { n: SERVICES.length, label: "services" },
    { n: 1, label: "point of contact" },
    { n: steps.length, label: "steps, brief to delivery" },
  ];
  const faq = FAQ.map((f) => ({ title: f.q, body: <p>{f.a}</p> }));

  return (
    <>
      <header className="phead phead--plain wrap about">
        <div className="about__txt">
          <h1>About ELORA</h1>
          <p className="lede">
            <span className="on-d">
              ELORA is a creative and digital solutions studio. Our name and look draw from the Ajanta and Ellora heritage: patient, detailed craftsmanship that was made to last.
            </span>
            <span className="on-m">One studio for design, web, marketing, data and AI. Our name and look draw on the patient craftsmanship of Ajanta and Ellora.</span>
          </p>
          <p className="on-d">
            We bring creative thinking and technical skill together, so your visuals, documents and website feel like one considered brand rather than separate jobs.
          </p>
          <ul className="facts-row" aria-label="The studio at a glance">
            {facts.map((f) => (
              <li key={f.label}>
                <b>{f.n}</b>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="about__pair">
          <figure className="about__arch arch">
            <img src="/hero-temple.webp" alt="A carved cave temple lit from an opening above, with a lone visitor standing on its steps." width="490" height="1024" style={{ objectPosition: "50% 58%" }} loading="lazy" decoding="async" />
          </figure>
          <figure className="about__arch arch">
            <img src="/hero-mural.webp" alt="A painted figure from an ancient cave mural, wearing layered jewellery." width="351" height="1024" loading="lazy" decoding="async" />
          </figure>
        </div>
      </header>

      {FEATURES.team && PEOPLE.length > 0 && (
        <section className="sec" id="team" aria-labelledby="team-h">
          <div className="wrap">
            <SectionTitle id="team-h" title="The team" text="ELORA is founder-led. The people you talk to are the people who design, build and deliver your project, so nothing gets lost in a handoff." />
          </div>
          <ul className="rail rail--team" aria-label="Founders and team members">
            {PEOPLE.map((p, i) => (
              <Person key={`${p.kind}-${p.name}`} person={p} first={i < 2} />
            ))}
          </ul>
        </section>
      )}

      <section className="sec wrap" aria-labelledby="why-h">
        <SectionTitle id="why-h" title="What working with ELORA looks like" />
        <ul className="why">
          {WHY.map((w) => (
            <li key={w.title}>
              <Icon name={dataIcon(w.icon)} size={22} />
              <div>
                <h3>{w.title}</h3>
                <p className="on-d">{w.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec wrap" id="process" aria-labelledby="proc-h">
        <SectionTitle id="proc-h" title="From first message to final file" text="Delivery isn't the end. Ongoing support continues after your project is complete." />
        <Steps steps={steps} />
        {ongoing && (
          <div className="ongoing">
            <Icon name="lifebuoy" size={24} />
            <div>
              <h3>{ongoing.title}</h3>
              <p className="on-d">{ongoing.text}</p>
              <ul>
                {ongoing.points.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {faq.length > 0 && (
        <section className="sec wrap" id="faq" aria-labelledby="faq-h">
          <SectionTitle id="faq-h" title="Questions, answered" />
          <Accordion items={faq} />
          <p className="faq__more">
            Something else? Write to{" "}
            <a href={`mailto:${SITE.email}`} className="link">
              {SITE.email}
            </a>
            .
          </p>
        </section>
      )}

      <div className="wrap sec">
        <InstallCard />
      </div>

      <section className="sec wrap">
        <div className="cta-card">
          <h2>Let's talk about your project</h2>
          <p>Share the goal and we'll suggest the simplest route.</p>
          <div className="stack">
            <button type="button" className="btn btn--ink" onClick={() => openEnquiry()}>
              Start a project
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
