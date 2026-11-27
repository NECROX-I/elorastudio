import { useEffect, useState } from "react";
import { goBack } from "../app/router";
import { useInstall } from "../app/pwa";
import { NAV, SITE, waLink } from "../config/site";
import { WORKS } from "../data/works";
import { openEnquiry } from "../features/enquiry/store";
import Icon from "./Icon";
import Link from "./Link";
import ShareButton from "./ShareButton";

// The bar at the top.
//  - Phones, main pages: brand on the left, WhatsApp on the right. It is clear over the hero and turns to frosted glass once you scroll.
//  - Phones, inner pages (a service, a project...): Back button and the section name, Share on the right.
//  - Tablets and desktops (960px+): brand, links, and a Start a project button.
export default function AppBar({ route }) {
  const [solid, setSolid] = useState(false);
  const { canPrompt, install } = useInstall();
  const inner = Boolean(route.back);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const links = NAV.filter((n) => !n.needsWork || WORKS.length > 0);

  return (
    <header className={`appbar${solid ? " is-solid" : ""}${inner ? " is-inner" : ""}`}>
      <div className="appbar__in">
        {inner && (
          <button type="button" className="icon-btn appbar__back" aria-label="Back" onClick={() => goBack(route.back)}>
            <Icon name="arrowLeft" />
          </button>
        )}
        {inner && <p className="appbar__title">{route.section}</p>}

        <Link href="/" className="brand" aria-label={`${SITE.name}, home`}>
          <img src="/logo-mark-t.webp" alt="" width="36" height="35" />
          <span>{SITE.shortName}</span>
        </Link>

        <nav className="appbar__nav" aria-label="Main">
          {links.map((n) => (
            <Link key={n.id} href={n.to} aria-current={route.nav === n.id ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="appbar__r">
          {canPrompt && (
            <button type="button" className="icon-btn" aria-label="Install the app" onClick={install}>
              <Icon name="download" size={20} />
            </button>
          )}
          {inner ? (
            <ShareButton />
          ) : (
            <a className="icon-btn appbar__wa" href={waLink(`Hi ${SITE.name}, I'd like to talk about a project.`)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
              <Icon name="whatsapp" size={21} />
            </a>
          )}
          <button type="button" className="btn btn--sm appbar__cta" onClick={() => openEnquiry(route.topic)}>
            Start a project
          </button>
        </div>
      </div>
    </header>
  );
}
