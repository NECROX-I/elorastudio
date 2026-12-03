import { Palette, Code, Megaphone, BarChart3, Bot, ShoppingCart, Layers, MessageSquare, Eye, ClipboardCheck, Rocket, TrendingUp, Workflow, Store, Gem, Mail, MessageCircle, Linkedin, Github, MapPin } from "lucide-react";

// Icon names used in the data files (WHY.icon) and below.
const ICONS = { Palette, Code, Megaphone, BarChart3, Bot, ShoppingCart, Layers, MessageSquare, Eye, ClipboardCheck, Rocket, TrendingUp, Workflow, Store, Gem, Mail, MessageCircle, Linkedin, Github, MapPin };
export const Ico = ({ name, ...rest }) => {
  const I = ICONS[name] || Layers;
  return <I aria-hidden="true" {...rest} />;
};

// One accent colour per item, so every service, solution and project has its own colour.
export const PALETTE = ["#ec6b8e", "#4fa8ff", "#ff9a4d", "#2fd3c0", "#a57bff", "#e8b04a", "#5bd68a"];
export const pick = (i) => PALETTE[i % PALETTE.length];

// [colour, icon] by slug. A new service or solution falls back to gold and the Layers icon.
export const SERVICE_UI = {
  "creative-brand-design": ["#ec6b8e", "Palette"],
  "web-ui-ux-development": ["#4fa8ff", "Code"],
  "digital-marketing-content": ["#ff9a4d", "Megaphone"],
  "business-data-solutions": ["#2fd3c0", "BarChart3"],
  "ai-automation": ["#a57bff", "Bot"],
  "ecommerce-it-support": ["#e8b04a", "ShoppingCart"],
};
export const SOLUTION_UI = {
  "startup-launch": ["#2fd3c0", "Rocket"],
  "business-growth": ["#ff9a4d", "TrendingUp"],
  "digital-transformation": ["#4fa8ff", "Workflow"],
  "ecommerce": ["#e8b04a", "Store"],
  "brand-development": ["#ec6b8e", "Gem"],
};
