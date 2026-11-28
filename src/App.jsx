import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { applyUpdate, onUpdate } from "./app/pwa";
import { resolve } from "./app/routes";
import { useLocation } from "./app/router";
import AppBar from "./components/AppBar";
import ErrorBoundary from "./components/ErrorBoundary";
import Footer from "./components/Footer";
import Icon from "./components/Icon";
import Link from "./components/Link";
import Skeleton from "./components/Skeleton";
import TabBar from "./components/TabBar";
import { ToastProvider, useToast } from "./components/Toast";
import EnquirySheet from "./features/enquiry/EnquirySheet";
import DesktopRail from "./ui/DesktopRail";
import useDevice from "./ui/useDevice";

// Two UIs, one app. Below 960px: top bar + floating dock (phone UI). From 960px: a fixed side rail (desktop UI).
// Pages, data, router, the enquiry sheet and the offline app are shared; src/styles/ui-*.css style each UI through
// the data-ui attribute set on <html>.
function Shell() {
  const { path } = useLocation();
  const route = useMemo(() => resolve(path), [path]);
  const { Page } = route;
  const ui = useDevice();
  const main = useRef(null);
  const first = useRef(true);
  const toast = useToast();

  useLayoutEffect(() => {
    document.documentElement.dataset.ui = ui;
  }, [ui]);

  // A new version of the site is ready: offer a Refresh button rather than swapping the page under the visitor.
  useEffect(() => onUpdate(() => toast("A new version is ready", { label: "Refresh", action: applyUpdate })), [toast]);

  // After a page change, move focus to the page so screen readers announce it and the Tab key starts from the top.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    main.current?.focus({ preventScroll: true });
  }, [path]);

  const bars = !route.immersive;
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {bars && (ui === "desktop" ? <DesktopRail route={route} /> : <AppBar route={route} />)}
      <main id="main" ref={main} tabIndex={-1} key={path} className={`page page--${route.name}`}>
        {ui === "desktop" && route.back && route.backLabel && (
          <div className="wrap crumb">
            <Link href={route.back}>
              <Icon name="arrowLeft" size={16} /> {route.backLabel}
            </Link>
          </div>
        )}
        <ErrorBoundary>
          <Suspense fallback={<Skeleton />}>
            <Page {...route.params} />
          </Suspense>
        </ErrorBoundary>
        {route.footer && <Footer />}
      </main>
      {bars && ui === "mobile" && <TabBar route={route} />}
      <EnquirySheet />
    </>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <Shell />
    </ToastProvider>
  );
}
