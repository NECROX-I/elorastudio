import Icon from "../components/Icon";
import Link from "../components/Link";
import { SITE } from "../config/site";
import usePageMeta from "../hooks/usePageMeta";

// Shown for any address that matches nothing, and for a service, solution or project that is not in the data files.
export default function NotFound({ what = "Page", backHref = "/", backLabel = "Back to home" }) {
  usePageMeta({
    title: `${what} not found — ${SITE.name}`,
    description: `This ${what.toLowerCase()} does not exist.`,
    path: window.location.pathname,
    noindex: true,
  });
  return (
    <section className="notice">
      <h1>{what} not found</h1>
      <p>This page doesn't exist, or it has moved. Head back to see everything that is available.</p>
      <Link href={backHref} className="btn">
        <Icon name="arrowLeft" size={18} /> {backLabel}
      </Link>
    </section>
  );
}
