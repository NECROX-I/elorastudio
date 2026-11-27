import Icon from "../components/Icon";
import Link from "../components/Link";
import { NAV, SITE, waLink } from "../config/site";
import { WORKS } from "../data/works";
import { openEnquiry } from "../features/enquiry/store";

// The desktop UI's navigation: a fixed side rail with numbered links, availability, and the Start button always in reach.
export default function DesktopRail({ route }) {
  const links = NAV.filter((n) => !n.needsWork || WORKS.length > 0);
  return (
    <aside className="dr" aria-label="Site">
      <Link href="/" className="dr__brand" aria-label={`${SITE.name}, home`}>
        <img src="/logo-mark-t.webp" alt="" width="42" height="41" />
        <span>
          <b>{SITE.shortName}</b>
          <small>{SITE.tagline}</small>
        </span>
      </Link>
      <nav className="dr__links" aria-label="Main">
        {links.map((n, i) => (
          <Link key={n.id} href={n.to} tab aria-current={route.nav === n.id ? "page" : undefined}>
            <i>{String(i + 1).padStart(2, "0")}</i>
            {n.label}
          </Link>
        ))}
      </nav>
      <div className="dr__foot">
        <p className="dr__status">
          <span className="dot" aria-hidden="true" />
          {SITE.availability}
        </p>
        <button type="button" className="btn" onClick={() => openEnquiry(route.topic)}>
          Start a project <Icon name="arrowRight" size={18} />
        </button>
        <a href={waLink(`Hi ${SITE.name}, I'd like to talk about a project.`)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={18} /> WhatsApp
        </a>
        <a href={`mailto:${SITE.email}`}>
          <Icon name="mail" size={18} /> {SITE.email}
        </a>
      </div>
    </aside>
  );
}
