import { useEffect, useState } from "react";
import { goBack } from "../app/router";
import { useInstall } from "../app/pwa";
import { SITE, waLink } from "../config/site";
import Icon from "./Icon";
import Link from "./Link";
import ShareButton from "./ShareButton";

// The bar at the top.
//  - Phones, main pages: brand on the left, WhatsApp on the right. It is clear over the hero and turns to frosted glass once you scroll.
//  - Phones, inner pages (a service, a project...): Back button and the section name, Share on the right.
// From 960px the desktop side rail (src/ui/DesktopRail.jsx) is shown instead of this bar. See App.jsx.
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
        </div>
      </div>
    </header>
  );
}
