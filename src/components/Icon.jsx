// Every icon the app uses, drawn here as inline SVG (24 x 24, current text colour). Nothing is imported from an
// icon library, so there is nothing to break on an update and nothing extra to download.
const P = (d) => <path d={d} />;
const ICONS = {
  home: <>{P("M3 11.5 12 4l9 7.5")}{P("M5.5 10v9.5h13V10")}{P("M10 19.5v-5h4v5")}</>,
  grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.6" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.6" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.6" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.6" /></>,
  // The four-point star from the ELORA mark.
  spark: P("M12 2.5C12.8 8 16 11.2 21.5 12 16 12.8 12.8 16 12 21.5 11.2 16 8 12.8 2.5 12 8 11.2 11.2 8 12 2.5Z"),
  images: <><rect x="3" y="4.5" width="18" height="15" rx="2.2" /><circle cx="9" cy="10" r="1.6" />{P("m21 16-5-5-8.5 8.5")}</>,
  // A doorway: the shape of the ELORA mark.
  arch: <>{P("M5 21V11a7 7 0 0 1 14 0v10")}{P("M3 21h18")}{P("M9.5 21v-5a2.5 2.5 0 0 1 5 0v5")}</>,
  arrowRight: P("M5 12h14m-6-6 6 6-6 6"),
  arrowLeft: P("M19 12H5m6-6-6 6 6 6"),
  arrowUp: P("M12 19V5m-6 6 6-6 6 6"),
  chevronRight: P("m9 6 6 6-6 6"),
  chevronLeft: P("m15 6-6 6 6 6"),
  chevronDown: P("m6 9 6 6 6-6"),
  plus: P("M12 5v14M5 12h14"),
  x: P("M18 6 6 18M6 6l12 12"),
  check: P("M20 6 9 17l-5-5"),
  share: <>{P("M12 3v12")}{P("m7 8 5-5 5 5")}{P("M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7")}</>,
  download: <>{P("M12 3v12")}{P("m7 10 5 5 5-5")}{P("M5 21h14")}</>,
  external: <>{P("M15 3h6v6")}{P("M10 14 21 3")}{P("M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6")}</>,
  copy: <><rect x="9" y="9" width="13" height="13" rx="2" />{P("M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1")}</>,
  whatsapp: P("M7.9 20A9 9 0 1 0 4 16.1L2 22Z"),
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" />{P("m3 7 9 6 9-6")}</>,
  linkedin: <>{P("M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z")}<rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
  clock: <><circle cx="12" cy="12" r="9" />{P("M12 7v5l3 2")}</>,
  pin: <>{P("M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z")}<circle cx="12" cy="10" r="3" /></>,
  phone: <><rect x="7" y="2" width="10" height="20" rx="2.4" />{P("M12 18h.01")}</>,
  user: <>{P("M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2")}<circle cx="12" cy="7" r="4" /></>,
  badge: <>{P("M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76z")}{P("m9 12 2 2 4-4")}</>,
  fileCheck: <>{P("M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z")}{P("M14 2v4a2 2 0 0 0 2 2h4")}{P("m9 15 2 2 4-4")}</>,
  lifebuoy: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" />{P("m4.93 4.93 4.24 4.24")}{P("m14.83 9.17 4.24-4.24")}{P("m14.83 14.83 4.24 4.24")}{P("m9.17 14.83-4.24 4.24")}</>,
  // Service and solution icons (names come from src/data/*.js, see dataIcon below)
  palette: <><circle cx="13.5" cy="6.5" r=".6" /><circle cx="17.5" cy="10.5" r=".6" /><circle cx="8.5" cy="7.5" r=".6" /><circle cx="6.5" cy="12.5" r=".6" />{P("M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.12a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z")}</>,
  globe: <><circle cx="12" cy="12" r="10" />{P("M2 12h20")}{P("M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z")}</>,
  megaphone: <>{P("m3 11 18-5v12L3 14v-3z")}{P("M11.6 16.8a3 3 0 1 1-5.8-1.6")}</>,
  briefcase: <><rect x="2" y="7" width="20" height="14" rx="2" />{P("M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16")}</>,
  bot: <>{P("M12 8V4H8")}<rect x="4" y="8" width="16" height="12" rx="2" />{P("M2 14h2")}{P("M20 14h2")}{P("M15 13v2")}{P("M9 13v2")}</>,
  monitor: <><rect x="2" y="3" width="20" height="14" rx="2" />{P("M8 21h8")}{P("M12 17v4")}</>,
  rocket: <>{P("M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z")}{P("m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z")}{P("M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0")}{P("M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5")}</>,
  trending: <>{P("m22 7-8.5 8.5-5-5L2 17")}{P("M16 7h6v6")}</>,
  workflow: <><rect x="3" y="3" width="8" height="8" rx="2" />{P("M7 11v4a2 2 0 0 0 2 2h4")}<rect x="13" y="13" width="8" height="8" rx="2" /></>,
  bag: <>{P("M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z")}{P("M3 6h18")}{P("M16 10a4 4 0 0 1-8 0")}</>,
  gem: <>{P("M6 3h12l4 6-10 13L2 9z")}{P("M11 3 8 9l4 13 4-13-3-6")}{P("M2 9h20")}</>,
  chart: <>{P("M3 3v18h18")}{P("M18 17V9")}{P("M13 17V5")}{P("M8 17v-3")}</>,
  layers: <>{P("m12 3.5 8.5 4.5-8.5 4.5L3.5 8z")}{P("m3.5 12.2 8.5 4.5 8.5-4.5")}{P("m3.5 16.2 8.5 4.5 8.5-4.5")}</>,
  message: P("M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"),
  eye: <>{P("M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z")}<circle cx="12" cy="12" r="3" /></>,
  clipboard: <><rect x="8" y="2" width="8" height="4" rx="1" />{P("M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2")}{P("m9 14 2 2 4-4")}</>,
};

// The icon names written in src/data/*.js (Lucide-style names) -> the names above.
const DATA_ICONS = {
  Palette: "palette", Globe: "globe", Megaphone: "megaphone", BriefcaseBusiness: "briefcase", Bot: "bot",
  MonitorCog: "monitor", Rocket: "rocket", TrendingUp: "trending", Workflow: "workflow", ShoppingBag: "bag",
  Gem: "gem", BarChart3: "chart", Layers: "layers", MessageSquare: "message", Eye: "eye", ClipboardCheck: "clipboard",
};
export const dataIcon = (name) => DATA_ICONS[name] ?? "spark";

export default function Icon({ name, size = 22, className, ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {ICONS[name] ?? ICONS.spark}
    </svg>
  );
}
