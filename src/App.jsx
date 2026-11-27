import { Suspense, useEffect, useMemo, useRef } from "react";
import { applyUpdate, onUpdate } from "./app/pwa";
import { resolve } from "./app/routes";
import { useLocation } from "./app/router";
import AppBar from "./components/AppBar";
import ErrorBoundary from "./components/ErrorBoundary";
import Footer from "./components/Footer";
import Skeleton from "./components/Skeleton";
import TabBar from "./components/TabBar";
import { ToastProvider, useToast } from "./components/Toast";
import EnquirySheet from "./features/enquiry/EnquirySheet";

// The app shell: a bar at the top, a bar at the bottom, the current page in between, and the "Start a project" sheet
// above everything. Pages come from src/app/routes.jsx.
function Shell() {
  const { path } = useLocation();
  const route = useMemo(() => resolve(path), [path]);
  const { Page } = route;
  const main = useRef(null);
  const first = useRef(true);
  const toast = useToast();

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

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {!route.immersive && <AppBar route={route} />}
      <main id="main" ref={main} tabIndex={-1} key={path} className={`page page--${route.name}`}>
        <ErrorBoundary>
          <Suspense fallback={<Skeleton />}>
            <Page {...route.params} />
          </Suspense>
        </ErrorBoundary>
        {route.footer && <Footer />}
      </main>
      {!route.immersive && <TabBar route={route} />}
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
