import { useCallback, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { StartCtx, Header, Footer, BottomBar, Sheet, ScrollManager, Progress, useReveal } from "./components.jsx";
import { Home, Services, ServiceDetail, Solutions, SolutionDetail, Work, WorkDetail, About, Contact, NotFound } from "./pages.jsx";

export default function App() {
  const [sheet, setSheet] = useState({ open: false, service: "" });
  // start() opens the Start a project sheet; start("Service title") opens it with that service chosen.
  const start = useCallback((service) => setSheet({ open: true, service: typeof service === "string" ? service : "" }), []);
  useReveal();
  const close = useCallback(() => setSheet((s) => ({ ...s, open: false })), []);
  return (
    <StartCtx.Provider value={start}>
      <Progress />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/solutions/:slug" element={<SolutionDetail />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<WorkDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BottomBar />
      <Sheet open={sheet.open} service={sheet.service} onClose={close} />
      <ScrollManager />
    </StartCtx.Provider>
  );
}
