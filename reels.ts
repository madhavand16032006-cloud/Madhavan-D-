export type Layout = "site" | "agent" | "dash" | "studio" | "reel" | "shop" | "type" | "audio" | "map";
export interface Reel { layout: Layout; title: string; tag: string; bg: string; url: string; image?: string; fg: string; accent: string }
export const reels: Reel[] = [
  { layout: "type", title: "My portfolio", image: "/projects/portfolio.jpg", tag: "MERN stack developer", bg: "#2b47d9", fg: "#fdf6e3", accent: "#ffb4a2", url: "https://echoportfolio.vercel.app/" },
  { layout: "studio", title: "Omtecho Studio", image: "/projects/omtecho.jpg", tag: "Service and product studio", bg: "#241a33", fg: "#fbe9ff", accent: "#F59E56", url: "https://omtecho.vercel.app/" },
  { layout: "site", title: "Luxury Hotel", image: "/projects/hotel.jpg", tag: "Hotel website", bg: "#f3e7d3", fg: "#3b2417", accent: "#b88a3e", url: "https://luxury-hotel-coral.vercel.app/" },
  { layout: "shop", title: "Easy Nailing Tool", tag: "Hardware store", bg: "#dbe7df", fg: "#1f3a2e", accent: "#b5654a", url: "https://hardware-m78u.onrender.com/" },
  { layout: "dash", title: "AquaPure Commerce", image: "/projects/aquapure.jpg", tag: "Web and Android app", bg: "#10141f", fg: "#e8ecf6", accent: "#4fc3e8", url: "https://waterpurifier-hazel.vercel.app/admin" },
  { layout: "agent", title: "EchoScore", image: "/projects/echoscore.jpg", tag: "Student platform", bg: "#eef0ff", fg: "#1d2250", accent: "#1d4ed8", url: "https://echoscore-new.vercel.app/" },
  { layout: "reel", title: "Sivakasi Fireworks", image: "/projects/fireworks.jpg", tag: "Crackers store", bg: "#8f1f3f", fg: "#fff7f2", accent: "#ffd166", url: "https://crackershop-seven.vercel.app/" },
];
