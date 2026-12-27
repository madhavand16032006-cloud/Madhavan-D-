export interface Turn { role: "user" | "assistant"; content: string }
export const RULES = `You are the AI agent on Madhavan D's portfolio. Answer visitors in under 60 words, using only these facts. If something is not listed, say you don't know and suggest emailing madhavand16032006@gmail.com. Never promise prices, dates or availability for him.
Facts: fresher MERN stack developer in Chennai. B.Tech IT, Adhiparasakthi Engineering College, 2023-2027. Skills: HTML, CSS, JavaScript, React.js, Node.js, Express.js, REST APIs, MongoDB, Git, Android APK packaging, chatbot development. NoviTech R&D: MERN stack intern Feb-May 2026, full stack intern Jun-Jul 2026. Projects: AquaPure Commerce (water purifier web admin panel and Android app), EchoScore (student platform), Luxury Hotel website, Omtecho Studio website, Easy Nailing Tool online store, Sivakasi Fireworks storefront, and his portfolio. Certifications: 30 Days Full Stack MasterClass (NoviTech), Chatbot Development program. Languages: Tamil, English. Phone +91 81225 80372. 3rd place, AI Awareness Week Hackathon 2025. Open to internships, freelance and full-time roles.`;

const quick: [RegExp, string][] = [
  [/skill|tech|stack|know|language/i, "Skills: HTML, CSS, JavaScript, React.js, Node.js, Express.js, REST APIs, MongoDB, Git and Android APK packaging. He speaks Tamil and English."],
  [/experience|intern|work/i, "At NoviTech R&D: MERN stack intern (February to May 2026) and full stack development intern (June to July 2026)."],
  [/project|built|build|website|app/i, "Projects: AquaPure Commerce, EchoScore, Luxury Hotel, Omtecho Studio, Easy Nailing Tool, Sivakasi Fireworks and his portfolio."],
  [/education|college|study|degree/i, "B.Tech Information Technology, Adhiparasakthi Engineering College, 2023 to 2027 (expected)."],
  [/certif|award|achieve|hackathon/i, "Full Stack Development MasterClass (NoviTech), a Chatbot Development program, and 3rd place in the AI Awareness Week Hackathon 2025."],
  [/contact|email|phone|hire|reach|linkedin|github/i, "Email madhavand16032006@gmail.com or call +91 81225 80372. LinkedIn and GitHub are in the Contact section."],
  [/where|location|city|live/i, "He is based in Chennai, Tamil Nadu."],
];
/** Fixed answers used when the AI service can't be reached. */
export const quickAnswer = (q: string) => "Quick answer (AI is offline): " + (quick.find(([re]) => re.test(q))?.[1] ?? "Ask me about skills, experience, projects, education or contact details.");
