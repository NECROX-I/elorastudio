export const LAYOUTS = {
  gallery: { label: "Design", icon: "Palette" },
  web: { label: "Web", icon: "Globe" },
  automation: { label: "AI & Automation", icon: "Bot" },
  data: { label: "Business & Data", icon: "BarChart3" },
  it: { label: "E-commerce & IT", icon: "MonitorCog" },
};

export const layoutOf = (w) => (LAYOUTS[w.layout] ? w.layout : "gallery");
