// Every word on the page lives here. Edit this file, not the markup.

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");

export const profile = {
  name: "Lohith Kumar Neerukonda",
  role: "Software engineer",
  employer: "Marvel Technologies",
  email: "lohithkumarneerukonda@gmail.com",
  description:
    "Software engineer at Marvel Technologies, building grower payments for Mastronardi Produce and studying how AI coding agents work with existing code.",
  updated: "2026-12-16",
};

export const intro = [
  "At Marvel Technologies I'm building Grower Pay, which runs the weekly grower payments for Mastronardi Produce. Before that I worked on demand forecasting, property listings, EV charging and bank risk checks.",
  "Outside work I study AI coding agents: whether they reuse the code a project already has, and how much a single benchmark run can tell you.",
  "I like to check things before I trust them. In Grower Pay, a week can't be submitted until every error has a decision. For my agent study, I wrote the pass rules before the first run. It found no significant gain, and that's what the paper says.",
];

export const work = [
  {
    name: "Marvel Technologies",
    line: "Grower Pay, demand forecasting, an HR product",
    years: "2025 to now",
    more: "I joined as a Java developer, moved to AI engineering, and became a full stack engineer in May 2026. I built the Grower Pay proof of concept, then its weekly workflow, intake, settlement and chargeback features. Before that I wrote most of the replenishment logic on a forecasting platform.",
  },
  {
    name: "Anywhere Real Estate",
    line: "Listing descriptions drafted from photos, reviewed by a person",
    years: "2024 to 2025",
    more: "A Spring Boot service that tags listing photos with a model on Amazon Bedrock and drafts the description. I tested a larger and a smaller model on real photos and chose the smaller one for cost and speed. Processing images in parallel raised throughput by about 30%.",
  },
  {
    name: "Greenlots (Shell)",
    line: "EV charging notifications, from over a second to about 200\u00a0ms",
    years: "2024",
    more: "Timing logs showed two lookups running one after the other, so I ran them in parallel. I also helped replace a retry scheduler that was firing duplicates.",
  },
  {
    name: "Infosys",
    line: "Risk scoring for Deutsche Bank",
    years: "2022",
    more: "A service that scores how far a device can be trusted for high-risk activity, using mobile-provider and bank records. Its rules reload every four hours, so they change without a redeploy.",
  },
];

export const research = [
  {
    name: "Do coding agents reuse existing code?",
    href: "https://github.com/squid-beast/reuse-aware-agent",
    line: "30 SWE-bench Verified tasks. Working paper, code and saved runs.",
    years: "2026",
  },
  {
    name: "Mobile Self Encryptor Using AES",
    href: "https://ijrar.org/viewfull.php?&p_id=IJRAR22B2235",
    line: "IJRAR, vol. 9, no. 2",
    years: "2022",
  },
];

export const projects = [
  { name: "Swamp", href: "https://swampy.app", line: "turns a spreadsheet into a shared database" },
  { name: "Friday", href: "https://github.com/squid-beast/friday", line: "is a voice assistant for macOS that asks before it acts" },
  { name: "Receivly", href: "https://github.com/squid-beast/Receivly", line: "sends invoices and payment reminders" },
  {
    name: "Contract Validator",
    href: "https://github.com/squid-beast/Contract-Validator-AI",
    line: "reviews contracts and shows the clause behind each finding",
  },
];

export const education = [
  { name: "MS, Information Systems and Technologies", line: "University of North Texas", years: "2024" },
  {
    name: "BTech, Information Technology",
    line: "Anil Neerukonda Institute of Technology and Sciences",
    years: "2022",
  },
  { name: "Azure Developer Associate", line: "Microsoft certification", years: "2025" },
];

export const links = [
  { name: "GitHub", href: "https://github.com/squid-beast" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/lknnerukonda/" },
  { name: "ORCID", href: "https://orcid.org/0009-0007-0217-7036" },
];
