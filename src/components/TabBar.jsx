import { useEffect, useState } from "react";
import { TABS } from "../config/site";
import { WORKS } from "../data/works";
import { openEnquiry } from "../features/enquiry/store";
import { tap } from "../lib/share";
import Icon from "./Icon";
import Link from "./Link";

// The bar at the bottom of a phone, under the thumb. Four places and one raised gold arch in the middle that opens
// the project sheet. On a service or solution page that button already knows which one you were reading.
// Tapping the tab you are on scrolls to the top, like a native app. Hidden on desktops (the top bar has the links).
export default function TabBar({ route }) {
  const [typing, setTyping] = useState(false);
  const tabs = TABS.filter((t) => !t.needsWork || WORKS.length > 0);

  // While a text field is focused the on-screen keyboard is open: slide the bar away so it never covers the field.
  useEffect(() => {
    const isField = (e) => e.target instanceof Element && e.target.matches("input, textarea, select");
    const on = (e) => isField(e) && setTyping(true);
    const off = (e) => isField(e) && setTyping(false);
    document.addEventListener("focusin", on);
    document.addEventListener("focusout", off);
    return () => {
      document.removeEventListener("focusin", on);
      document.removeEventListener("focusout", off);
    };
  }, []);

  return (
    <nav className={`tabs${typing ? " tabs--hide" : ""}`} aria-label="Quick navigation" style={{ "--n": tabs.length }}>
      {tabs.map((t) =>
        t.action === "start" ? (
          <button
            key={t.id}
            type="button"
            className="tabs__go"
            aria-label={t.label}
            onClick={() => {
              tap();
              openEnquiry(route.topic);
            }}
          >
            <span className="tabs__arch">
              <Icon name={t.icon} size={24} />
            </span>
            <span className="tabs__lbl">{t.short}</span>
          </button>
        ) : (
          <Link
            key={t.id}
            href={t.to}
            tab
            aria-current={route.tab === t.id ? "page" : undefined}
            onClick={(e) => {
              tap();
              if (route.path === t.to) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            <Icon name={t.icon} size={23} />
            <span>{t.label}</span>
          </Link>
        ),
      )}
    </nav>
  );
}
