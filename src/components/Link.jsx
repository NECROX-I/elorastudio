import { navigate, prefetch } from "../app/router";

// An internal link. It is a normal <a href> (right-click, long-press, new tab and search engines all work) that
// switches pages without reloading on a plain tap, and starts loading the next page's code the moment a finger or
// pointer touches it. tab: use the quiet cross-fade between tabs instead of the forward slide.
export default function Link({ href, onClick, replace, tab, children, ...rest }) {
  const go = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(href, { replace, dir: tab ? "tab" : undefined });
  };
  const warm = () => prefetch(href);
  return (
    <a href={href} onClick={go} onPointerEnter={warm} onTouchStart={warm} onFocus={warm} {...rest}>
      {children}
    </a>
  );
}
