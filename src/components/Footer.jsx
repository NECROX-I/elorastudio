import { SITE } from "../config/site";
import Link from "./Link";

// A quiet last line on the main pages.
export default function Footer() {
  return (
    <footer className="foot">
      <img src="/logo-mark-t.webp" alt="" width="44" height="43" loading="lazy" />
      <p className="foot__name">{SITE.name}</p>
      <p>{SITE.tagline}</p>
      <p>{SITE.location}</p>
      <p>
        <Link href="/privacy">Privacy</Link>
      </p>
      <p className="foot__c">© {new Date().getFullYear()} {SITE.name}</p>
    </footer>
  );
}
