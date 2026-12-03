import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { WORKS, SERVICES, SOLUTIONS } from "./content.js";
import { AVAILABLE, VISION } from "./site.js";
import { feedbackFor } from "./data/feedback.js";
// import { FOUNDERS, MEMBERS } from "./data/team.js"; // the team is hidden for now (see About)
import { WHY } from "./data/why.js";
import { sameSlug } from "./lib/slug.js";
import { Ico, SERVICE_UI, SOLUTION_UI, pick } from "./theme.jsx";
import { Backdrop, ContactCards, EnquiryForm, Faq, MapCard, useStart, useTitle } from "./components.jsx";

/* ---------- shared pieces ---------- */
const Head = ({ title, lead, img }) => (
  <section className="wrap phead">
    <div>
      <h1>{title}</h1>
      <p className="muted lead">{lead}</p>
    </div>
    {img && <img src={img} alt="" width="1200" height="800" />}
  </section>
);

const Orn = () => <div className="orn" aria-hidden="true"><i /><span>✦</span><i /></div>;

const Cta = ({ title = "Have an idea? Let’s build it.", service }) => {
  const start = useStart();
  return (
    <section className="wrap sec">
      <div className="cta cbox" style={{ "--c": "#a57bff" }}>
        <Orn />
        <h2>{title}</h2>
        <p className="muted">Share a few details and the brief goes straight to the studio.</p>
        <div className="btns">
          <button className="btn solid" onClick={() => start(service)}>Start a project</button>
          <Link className="btn" to="/contact">Contact details</Link>
        </div>
      </div>
    </section>
  );
};

const Tile = ({ to, img, title, text, color, icon }) => (
  <Link to={to} className="tile cbox" style={{ "--c": color }}>
    <img src={img} alt="" loading="lazy" width="1200" height="800" />
    <span className="chip"><Ico name={icon} size={20} /></span>
    <h3>{title}</h3>
    <p className="muted">{text}</p>
  </Link>
);
const serviceTile = (s) => {
  const [c, i] = SERVICE_UI[s.slug] || [];
  return <Tile key={s.slug} to={`/services/${s.slug}`} img={`/images/services/${s.slug}.svg`} title={s.title} text={s.headline} color={c} icon={i} />;
};
const solutionTile = (s) => {
  const [c, i] = SOLUTION_UI[s.slug] || [];
  return <Tile key={s.slug} to={`/solutions/${s.slug}`} img={`/images/solutions/${s.slug}.svg`} title={s.title} text={s.text} color={c} icon={i} />;
};

const WorkCard = ({ w, i }) => (
  <Link to={`/work/${w.slug}`} className="card" style={{ "--c": pick(i + 2) }}>
    <img src={w.img} alt="" loading="lazy" style={{ objectPosition: w.pos }} />
    <span className="tag">{w.cat}</span>
    <h3>{w.title}</h3>
    <p className="muted">{w.short}</p>
  </Link>
);

const Next = ({ label, to, title }) => (
  <section className="wrap sec next">
    <small>{label}</small>
    <Link to={to}><h2>{title}</h2></Link>
  </section>
);

/* ---------- Home ---------- */
export function Home() {
  const start = useStart();
  useTitle("");
  return (
    <>
      <Backdrop />
      <section className="hero">
        <div className="hero-actions">
          {AVAILABLE && <span className="badge"><i />Taking new projects</span>}
          <div className="btns">
            <button className="btn solid" onClick={() => start()}>Start a project</button>
            <Link className="btn" to="/work">View our work</Link>
          </div>
          <button className="cue" aria-label="Scroll down" onClick={() => document.getElementById("intro")?.scrollIntoView({ behavior: "smooth" })}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
          </button>
        </div>
      </section>

      <div className="flow">
        <div className="ticker" aria-hidden="true">
          <div className="track">{Array.from({ length: 8 }, (_, i) => <span key={i}>Design ✦ Create ✦ Build ✦</span>)}</div>
        </div>
        <section id="intro" className="wrap sec intro">
          <Orn />
          <h1>Crafted with patience.<em>Built to last.</em></h1>
          <p className="muted lead">ELORA Studio is a creative and technology studio in Kolkata. Brand design, websites, marketing, data, AI automation and e-commerce, handled together by the people doing the work.</p>
        </section>

        <section className="wrap sec vision">
          <div className="pair">
            <img src="/hero-temple.webp" alt="" loading="lazy" className="arch" />
            <img src="/hero-mural.webp" alt="" loading="lazy" className="arch" />
          </div>
          <div>
            <h2>{VISION.title}</h2>
            <p className="muted">{VISION.text[0]}</p>
            <Link className="more" to="/about">About the studio</Link>
          </div>
        </section>

        <section className="wrap sec">
          <h2>Why work with us</h2>
          <div className="why">
            {WHY.map((w, i) => (
              <div key={w.title} className="cbox" style={{ "--c": pick(i + 1) }}>
                <span className="chip"><Ico name={w.icon} size={20} /></span>
                <h3>{w.title}</h3>
                <p className="muted">{w.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap sec">
          <h2>Questions</h2>
          <Faq />
        </section>
        <Cta />
      </div>
    </>
  );
}

/* ---------- Services ---------- */
export function Services() {
  useTitle("Services");
  return (
    <>
      <Head title="Services" lead="Six disciplines, one studio. Hire one, or let them work together." img="/images/services/overview.svg" />
      <div className="wrap sec0"><div className="tiles">{SERVICES.map(serviceTile)}</div></div>
      <Cta />
    </>
  );
}

export function ServiceDetail() {
  const { slug } = useParams();
  const i = SERVICES.findIndex((s) => sameSlug(s.slug, slug));
  const s = SERVICES[i];
  const start = useStart();
  useTitle(s?.title);
  if (!s) return <NotFound />;
  const [c, icon] = SERVICE_UI[s.slug] || [];
  const related = WORKS.filter((w) => w.cat === s.title);
  const next = SERVICES[(i + 1) % SERVICES.length];
  return (
    <>
      <article className="wrap detail wide" style={{ "--c": c }}>
        <Link to="/services" className="back">All services</Link>
        <div className="dhero">
          <img src={`/images/services/${s.slug}.svg`} alt={`${s.title} illustration`} width="1200" height="800" />
          <div>
            <span className="chip big"><Ico name={icon} size={28} /></span>
            <h1>{s.title}</h1>
            <p className="lead">{s.headline}</p>
            <div className="btns left"><button className="btn solid" onClick={() => start(s.title)}>Start a project</button></div>
          </div>
        </div>
        <h2>What’s included</h2>
        <ul className="incl">{s.caps.map((x) => <li key={x}>{x}</li>)}</ul>
      </article>
      {related.length > 0 && (
        <section className="wrap sec">
          <h2>Related work</h2>
          <div className="cards">{related.map((w, k) => <WorkCard key={w.slug} w={w} i={k} />)}</div>
        </section>
      )}
      <Next label="Next service" to={`/services/${next.slug}`} title={next.title} />
      <Cta service={s.title} />
    </>
  );
}

/* ---------- Solutions ---------- */
export function Solutions() {
  useTitle("Solutions");
  return (
    <>
      <Head title="Solutions" lead="Ready-made paths for common goals. Each one lists the steps from first call to handover." img="/images/solutions/overview.svg" />
      <div className="wrap sec0"><div className="tiles">{SOLUTIONS.map(solutionTile)}</div></div>
      <Cta title="Not sure which path fits? Tell us the goal." service="Not sure yet" />
    </>
  );
}

export function SolutionDetail() {
  const { slug } = useParams();
  const i = SOLUTIONS.findIndex((s) => sameSlug(s.slug, slug));
  const s = SOLUTIONS[i];
  const start = useStart();
  useTitle(s?.title);
  if (!s) return <NotFound />;
  const [c, icon] = SOLUTION_UI[s.slug] || [];
  const next = SOLUTIONS[(i + 1) % SOLUTIONS.length];
  return (
    <>
      <article className="wrap detail wide" style={{ "--c": c }}>
        <Link to="/solutions" className="back">All solutions</Link>
        <div className="dhero">
          <img src={`/images/solutions/${s.slug}.svg`} alt={`${s.title} illustration`} width="1200" height="800" />
          <div>
            <span className="chip big"><Ico name={icon} size={28} /></span>
            <h1>{s.title}</h1>
            <p className="lead">{s.text}</p>
            <div className="btns left"><button className="btn solid" onClick={() => start("Not sure yet")}>Start this path</button></div>
          </div>
        </div>
        <h2>How it works</h2>
        <ol className="steps">{s.steps.map((t) => <li key={t}>{t}</li>)}</ol>
      </article>
      <Next label="Next solution" to={`/solutions/${next.slug}`} title={next.title} />
      <Cta title="Not sure which path fits? Tell us the goal." service="Not sure yet" />
    </>
  );
}

/* ---------- Work ---------- */
export function Work() {
  const [cat, setCat] = useState("All");
  const cats = ["All", ...new Set(WORKS.map((w) => w.cat))];
  useTitle("Work");
  return (
    <>
      <Head title="Work" lead="Websites, campaigns and designs delivered for real businesses." />
      <div className="wrap sec0">
        <div className="fchips" role="group" aria-label="Filter by category">
          {cats.map((c) => (
            <button key={c} className={`fchip${c === cat ? " on" : ""}`} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <div className="cards">
          {WORKS.map((w, i) => (cat === "All" || w.cat === cat) && <WorkCard key={w.slug} w={w} i={i} />)}
        </div>
      </div>
      <Cta />
    </>
  );
}

export function WorkDetail() {
  const { slug } = useParams();
  const i = WORKS.findIndex((w) => sameSlug(w.slug, slug));
  const w = WORKS[i];
  useTitle(w?.title);
  if (!w) return <NotFound />;
  const next = WORKS[(i + 1) % WORKS.length];
  const feedback = feedbackFor(w.slug);
  return (
    <>
      <article className="wrap detail" style={{ "--c": pick(i + 2) }}>
        <Link to="/work" className="back">Back to work</Link>
        <span className="tag">{w.cat}</span>
        <h1>{w.title}</h1>
        <p className="lead">{w.text}</p>
        {w.out && <p className="muted">{w.out}</p>}
        {w.tech && <ul className="chips">{w.tech.map((t) => <li key={t}>{t}</li>)}</ul>}
        <div className="btns left">
          {w.live && <a className="btn solid" href={w.live} target="_blank" rel="noopener noreferrer">Visit live site</a>}
          {w.repo && <a className="btn" href={w.repo} target="_blank" rel="noopener noreferrer">View code</a>}
        </div>
        <img className="cover" src={w.img} alt={w.title} style={{ objectPosition: w.pos }} />
        <div className="shots">
          {w.shots.filter((s) => s !== w.img).map((s) => <img key={s} src={s} alt={`${w.title} preview`} loading="lazy" />)}
        </div>
      </article>
      {feedback.length > 0 && (
        <section className="wrap sec" style={{ "--c": pick(i + 2) }}>
          <h2>Client feedback</h2>
          <div className="quotes">
            {feedback.map((f) => (
              <blockquote key={f.name + f.quote}>
                <p>{f.quote}</p>
                <footer><b>{f.name}</b><span className="muted">{f.role}</span></footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}
      <Next label="Next project" to={`/work/${next.slug}`} title={next.title} />
      <Cta />
    </>
  );
}

/* ---------- About ---------- */
/* TEAM (hidden for now). To show it again: uncomment the team import at the top, this Photo component,
   the `groups` line in About, and the team section in the About markup.

function Photo({ p }) {
  const [bad, setBad] = useState(false);
  if (!p.photo || bad) return <div className="ph letter"><span>{p.name.trim()[0]}</span></div>;
  const fill = p.fit === "fill";
  return (
    <div className="ph">
      {!fill && <img className="bgimg" src={p.photo} alt="" aria-hidden="true" onError={() => setBad(true)} />}
      <img className={fill ? "fill" : "full"} src={p.photo} alt={p.name} style={fill ? { objectPosition: p.focus || "50% 22%" } : undefined} onError={() => setBad(true)} />
    </div>
  );
}
*/

const HOW = [
  ["Tell us the goal", "Share your goal, your audience and your deadline through the form or by email."],
  ["Agree the scope", "Scope, timeline and price are agreed in writing before any work starts."],
  ["Receive and refine", "Final files and a handover, with everything explained. We stay available for fixes, updates and guidance."],
];

export function About() {
  useTitle("About");
  // const groups = [["Founders", FOUNDERS, "Founder"], ["Members", MEMBERS, "Member"]].filter((g) => g[1].length);
  return (
    <>
      <section className="wrap ahead">
        <div className="abmark"><img src="/logo-mark-t.webp" alt="" width="76" height="76" /></div>
        <div>
          <h1>About ELORA Studio</h1>
          <p className="muted lead">A creative and technology studio in Kolkata where brand, web, marketing, data and automation are designed together.</p>
        </div>
      </section>

      <section className="wrap sec">
        <h2>{VISION.title}</h2>
        {VISION.text.map((t) => <p key={t} className="muted lead">{t}</p>)}
        <ul className="points">{VISION.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </section>

      <section className="wrap sec">
        <h2>How we work</h2>
        <ol className="how">
          {HOW.map(([t, d], i) => (
            <li key={t} className="cbox" style={{ "--c": pick(i + 3) }}>
              <h3>{t}</h3>
              <p className="muted">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* TEAM (hidden for now). Restore the commented code above, then put this block back here:
      {groups.length > 0 && (
        <section id="team" className="wrap sec">
          <h2>The team</h2>
          {groups.map(([label, list, fallback], g) => (
            <div key={label}>
              {groups.length > 1 && <h3 className="grp">{label}</h3>}
              <div className="team">
                {list.map((p, k) => (
                  <figure key={p.name} className="person cbox" style={{ "--c": pick(k + g * 3 + 3) }}>
                    <Photo p={p} />
                    <figcaption><b>{p.name}</b><span className="muted">{p.role || fallback}</span></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
      */}

      <section className="wrap sec">
        <h2>Where we work</h2>
        <p className="muted lead">Based in Kolkata. We take on remote projects and work with clients by email.</p>
        <MapCard />
      </section>
      <Cta />
    </>
  );
}

/* ---------- Contact ---------- */
export function Contact() {
  useTitle("Contact");
  return (
    <>
      <section className="wrap phead">
        <div>
          <h1>Let’s talk about your project</h1>
          <p className="muted lead">Pick the quickest way to reach the studio, or send the brief below.</p>
        </div>
      </section>
      <div className="wrap sec0"><ContactCards /></div>
      <section className="wrap sec contact">
        <div className="formbox cbox">
          <h2>Send a brief</h2>
          <p className="muted">Tell us your goal, audience and deadline. The brief goes straight to the studio inbox.</p>
          <EnquiryForm source="page" />
        </div>
        <MapCard />
      </section>
      <section className="wrap sec">
        <h2>Questions</h2>
        <Faq />
      </section>
    </>
  );
}

export function NotFound() {
  useTitle("Page not found");
  return (
    <section className="wrap phead">
      <h1>Page not found</h1>
      <p className="muted lead">That page does not exist or has moved.</p>
      <Link className="btn solid" to="/">Back to home</Link>
    </section>
  );
}
