// Every word on the site lives here. Edit this file, not the pages.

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

export const links = [
  { name: "GitHub", href: "https://github.com/squid-beast" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/lknnerukonda/" },
  { name: "ORCID", href: "https://orcid.org/0009-0007-0217-7036" },
];

export const pages = [
  {
    name: "Work",
    path: "/work",
    description: "Seven software roles since 2022, in payments, forecasting, HR, real estate, EV charging and banking.",
  },
  {
    name: "Projects",
    path: "/projects",
    description: "Six projects, with how each one is built and links to the live site or the code.",
  },
  {
    name: "Research",
    path: "/research",
    description: "A study of whether AI coding agents reuse existing code, and a 2022 paper on AES encryption.",
  },
  { name: "Skills", path: "/skills", description: "Languages, tools and platforms, and where I used them." },
  { name: "About", path: "/about", description: "How I work, education, certification and contact." },
] as const;

export const intro =
  "At Marvel Technologies I'm building Grower Pay, which runs the weekly grower payments for Mastronardi Produce. Outside work I study whether AI coding agents reuse the code a project already has. I like to check things before I trust them.";

export const employers = [
  {
    id: "marvel",
    name: "Marvel Technologies",
    years: "2025 to now",
    line: "Grower Pay, demand forecasting, an HR product",
    roles: [
      {
        title: "Full Stack Engineer",
        span: "May 2026 to now",
        text: [
          "Grower Pay runs the weekly payment cycle for Mastronardi Produce's growers in Mexico, Central America, the US and Canada: intake, pricing, settlement, finance approval and accounts payable posting. It takes the place of ERP exports, Excel workbooks and SQL loads run by hand. I built the proof of concept after the client kickoff, and the scope the business approved became the build plan.",
          "I built the workflow engine. A week moves through five stages by submit and approve, a second person has to approve, and returning or reopening a week needs a written reason. Each region and week has one owner, people are notified when it moves, and a submitted week is locked.",
          "Weekly Intake is a background job that can pick up where it stopped. It reads growers and receipt lines from ERP data, flags new and changed records, and runs the regional rules. A week can't be submitted until every error is decided and every warning acknowledged. Rules that can't run are listed with the reason instead of counting as passed.",
          "I also built settlement and chargebacks, all eight pricing modules on one reusable pattern, currency and calendar imports that preview each row, permission-based menus, and the user, role, region and session APIs. I helped build the CI pipeline that publishes the API image on each merge.",
        ],
        tools: ["Clean Architecture", "CQRS", "REST APIs", "CI pipelines"],
      },
      {
        title: "AI Engineer",
        span: "Aug 2025 to Apr 2026",
        text: [
          "Our team's platform models a distribution business from demand forecast through purchasing, allocation, shipping, invoicing and payments to the financial reports, with baseline and what-if runs.",
          "I wrote most of the replenishment logic: safety stock based on how much demand and lead times vary, reorder checks that count stock already on its way, and lead-time buffer days. With a teammate I built priority-based allocation, including grouped orders, partial fulfillment and shortfall tracking.",
          "I added switches for the outside economic inputs to the Prophet forecasts, built what-if replay and summaries, and fixed the CmdStan setup so forecasting ran on Azure.",
          "I also built backend features and React screens for receipts, stock positions, a movement audit trail, journal entries, invoices, cancellations, shipments, payment processors, purchase orders, working-capital history, and balance-sheet and income-statement snapshots. My tests cover uploads, endpoint authorization, what-if monthly totals, report snapshots and the reorder rules.",
        ],
        tools: ["Prophet", "CmdStan", "React", "Microsoft Azure"],
      },
      {
        title: "Java Developer",
        span: "Feb to Jul 2025",
        text: [
          "I built features for employee profiles, timesheets, time off, expenses and leave in EmployEZ, an HR product for web and mobile, while it moved from a monolith to microservices.",
          "I agreed the API contracts with the mobile and frontend teams, protected endpoints with the existing authentication, and kept each client's data separate on a shared database.",
        ],
        tools: ["Java", "Spring Boot", "Spring Security", "JWT", "MySQL"],
      },
    ],
  },
  {
    id: "anywhere",
    name: "Anywhere Real Estate",
    years: "2024 to 2025",
    line: "Listing descriptions drafted from photos, reviewed by a person",
    roles: [
      {
        title: "Software Engineer",
        span: "Aug 2024 to Jan 2025",
        text: [
          "I built a service that tags 5 to 10 listing photos with a model on Amazon Bedrock, then drafts the property description from the tags and the listing facts. A coordinator reviews, edits or regenerates every draft.",
          "I wrote short prompts with strict JSON output. I compared a larger and a smaller model on real photos and chose the smaller one for cost and speed. The tags are stored, so later descriptions skip the model.",
          "I prototyped batch and parallel image processing, load-tested both, and shipped the parallel design. Throughput went up by about 30%.",
        ],
        tools: ["Java 17", "Spring Boot", "Amazon Bedrock", "Amazon S3", "JMeter", "Grafana"],
      },
    ],
  },
  {
    id: "greenlots",
    name: "Greenlots (Shell)",
    years: "2024",
    line: "EV charging notifications, from about a second to about 200 ms",
    roles: [
      {
        title: "Software Engineer",
        span: "Jan to May 2024",
        text: [
          "I worked on the central notification processor for EV charging. It takes requests from a queue, fills in a template, and sends the message by email, text or push.",
          "Timing logs showed the preference and template lookups running one after the other. I ran them in parallel, and each message went from about 1 to 1.5 seconds to about 200 ms.",
          "I helped replace a retry scheduler that fired duplicates with clustered Quartz jobs, which run every 5 minutes and try up to 3 times. I wrote JUnit and Mockito tests.",
        ],
        tools: ["Spring", "Amazon SQS", "Quartz", "Mustache", "SendGrid", "Twilio", "Firebase", "JUnit", "Mockito"],
      },
    ],
  },
  {
    id: "infosys",
    name: "Infosys",
    years: "2022",
    line: "Risk scoring for Deutsche Bank",
    roles: [
      {
        title: "Systems Engineer",
        span: "Jun to Dec 2022",
        text: [
          "I built the REST API for a service that scores how far a device can be trusted during high-risk Deutsche Bank activity. It checks the device against mobile-provider and bank records in parallel, scores it with Drools rules, and publishes the score to Kafka.",
          "I made the rules reload every 4 hours, so they change without a redeploy. I also added caching and assisted a senior engineer with a Hystrix circuit breaker.",
        ],
        tools: ["Java", "Drools", "Apache Kafka", "Hystrix", "REST APIs"],
      },
      {
        title: "Systems Engineer Intern",
        span: "Jan to May 2022",
        text: [
          "I built assigned parts of a customer risk-scoring API under a senior engineer's guidance. It looks at IP address, browser, login history and transaction type, and answers ACCEPT, CHALLENGE or BLOCK. I wrote JUnit tests and ran JMeter tests.",
        ],
        tools: ["Java", "REST APIs", "JUnit", "JMeter"],
      },
    ],
  },
];

export const projects = [
  {
    id: "swamp",
    name: "Swamp",
    featured: true,
    line: "turns a spreadsheet into a shared database",
    text: "Import a CSV, Excel or JSON file and work on it as a database with your team. You can link records, write formulas, control who sees what, and use webhooks to tell other tools when something changes.",
    tools: ["Next.js", "TypeScript", "Supabase"],
    links: [
      { name: "Live site", href: "https://www.swampy.app/" },
      { name: "Code", href: "https://github.com/squid-beast/swamp" },
    ],
  },
  {
    id: "friday",
    name: "Friday",
    featured: true,
    line: "is a voice assistant for macOS that asks before it acts",
    text: "Friday runs on the Mac and keeps its own memory. It can switch between model providers, and you can stop it without an internet connection. Anything that changes something needs your approval first.",
    tools: ["Python", "LangGraph", "LiveKit", "SvelteKit"],
    links: [{ name: "Code", href: "https://github.com/squid-beast/friday" }],
  },
  {
    id: "receivly",
    name: "Receivly",
    featured: true,
    line: "sends invoices and payment reminders",
    text: "Invoicing for small businesses. It sends the invoice, reminds the customer automatically, and tracks what is still owed.",
    tools: ["Java", "Spring Boot", "React", "TypeScript"],
    links: [
      { name: "Live site", href: "https://www.getreceivly.com/" },
      { name: "Code", href: "https://github.com/squid-beast/Receivly" },
    ],
  },
  {
    id: "contract-validator",
    name: "Contract Validator",
    featured: false,
    line: "reads contracts with a model and checks them with fixed rules",
    text: "Built at Marvel for supplier contracts. A model pulls out the terms, then fixed rules check them. Each finding points to the clause behind it, so a reviewer can look for themselves.",
    tools: ["Python", "FastAPI", "React", "PostgreSQL"],
    links: [{ name: "Code", href: "https://github.com/squid-beast/Contract-Validator-AI" }],
  },
  {
    id: "expensum",
    name: "Expensum",
    featured: false,
    line: "tracks shared household spending",
    text: "A budgeting app for one person or a whole household. Expenses update in real time, people can comment on them, and spending trends show where the money goes.",
    tools: ["Java", "Spring Boot", "React", "TypeScript"],
    links: [
      { name: "Live site", href: "https://expensum-app.com/" },
      { name: "Code", href: "https://github.com/squid-beast/Expensum" },
    ],
  },
  {
    id: "paypilotlabs",
    name: "PayPilotLabs",
    featured: false,
    line: "is a design for client work, from first contact to invoice",
    text: "Product and interface design for a platform that covers CRM, projects, contracts and invoicing.",
    tools: ["Product design", "UI and UX design"],
    links: [{ name: "Live site", href: "https://paypilotlabs.com/" }],
  },
];

export const study = {
  name: "Do coding agents reuse existing code?",
  line: "30 tasks, no significant gain found",
  year: "2026",
  status: "Independent working paper, not peer reviewed",
  sections: [
    {
      title: "Question",
      text: "Large codebases already hold many of the functions a fix needs. If you show a coding agent some of them, does it reuse them instead of writing new code?",
    },
    {
      title: "Method",
      text: "I ran one model, Claude Haiku 5.5 in mini-swe-agent, on 30 tasks from SWE-bench Verified. One version got the issue as written. The other also got a list of five existing functions picked by code search. I fixed the metric and the pass rules before the first run, and the SWE-bench harness graded every patch.",
    },
    {
      title: "Result",
      text: "Reuse went up on 1 task, down on 3 and stayed the same on 26. That isn't a significant difference (sign test, p = 0.625). The list cost about 20% more input tokens per task.",
      table: {
        head: ["", "No list", "With list"],
        rows: [
          ["Reuse recall", "0.72", "0.65"],
          ["Tasks resolved", "60.0%", "56.7%"],
          ["Input tokens per task", "70,448", "84,518"],
        ],
      },
    },
    {
      title: "What I learned",
      text: "Three baseline runs on the same five tasks gave reuse recall anywhere from 0.32 to 0.72. One run is one sample, so the next round runs every version three times per task. I also caught four defects in the evaluation pipeline that the unit tests had missed.",
    },
    {
      title: "Limits",
      text: "This is a pilot with one model, 30 Python tasks and one run per list, so it can only detect large differences.",
    },
  ],
  links: [
    { name: "Paper", href: "https://github.com/squid-beast/reuse-aware-agent/blob/main/paper/PAPER.md" },
    { name: "Code and saved runs", href: "https://github.com/squid-beast/reuse-aware-agent" },
  ],
};

export const publication = {
  name: "Mobile Self Encryptor Using AES",
  year: "2022",
  line: "N. Lohith Kumar, K. Pavithra, T. Kavya Sri, G. Manikanta, Pandit Samuel G. IJRAR, vol. 9, no. 2, May 2022.",
  text: "My final-year undergraduate project. I led the team and was the primary developer.",
  links: [{ name: "Paper", href: "https://ijrar.org/viewfull.php?&p_id=IJRAR22B2235" }],
};

export const skills = [
  {
    name: "Languages",
    items: ["Java (8, 17)", "Python", "SQL", "TypeScript", "C#"],
    where:
      "Java at Infosys, Anywhere Real Estate and Marvel. Python in my research, Friday and Contract Validator. TypeScript in Swamp, Receivly and Expensum.",
  },
  {
    name: "Backend",
    items: [
      "Spring Boot",
      "Spring Security",
      "JWT",
      "REST APIs",
      "Microservices",
      "Apache Kafka",
      "Amazon SQS",
      "Drools",
      "Quartz",
      "Django",
      "FastAPI",
    ],
    where:
      "Kafka and Drools at Infosys, SQS and Quartz at Greenlots, Spring Security and JWT at Marvel, FastAPI in Contract Validator.",
  },
  {
    name: "AI",
    items: [
      "LLM integration",
      "Amazon Bedrock",
      "Prompt engineering",
      "LangGraph",
      "Agent evaluation (SWE-bench)",
      "Prophet forecasting",
    ],
    where:
      "Bedrock and prompts at Anywhere Real Estate, Prophet at Marvel, LangGraph in Friday, agent evaluation in my research.",
  },
  {
    name: "Data",
    items: ["PostgreSQL", "MySQL", "SQL Server"],
    where: "MySQL in EmployEZ at Marvel, PostgreSQL in Contract Validator.",
  },
  {
    name: "Cloud",
    items: [
      "Amazon Web Services (Bedrock, S3, ECS, SQS)",
      "Microsoft Azure",
      "Docker",
      "CI pipelines",
      "Git",
      "Maven",
    ],
    where: "Bedrock and S3 at Anywhere Real Estate, SQS at Greenlots, Azure and CI at Marvel.",
  },
  {
    name: "Testing",
    items: ["JUnit", "Mockito", "Apache JMeter"],
    where: "JUnit at Infosys and Greenlots, Mockito at Greenlots, JMeter at Infosys and Anywhere Real Estate.",
  },
  {
    name: "Frontend",
    items: ["React"],
    where: "The forecasting platform at Marvel, Contract Validator, Receivly and Expensum.",
  },
];

export const habits = [
  {
    name: "Decide the rules first",
    text: "I wrote the metric and pass rules for my agent study before the first run, so I couldn't move them once I saw the numbers.",
  },
  {
    name: "Show what wasn't checked",
    text: "In Grower Pay, a rule that can't run is listed with the reason. It never counts as passed.",
  },
  {
    name: "Keep a person in the decision",
    text: "At Anywhere Real Estate the model drafted every listing and a coordinator reviewed it. Friday asks before it acts.",
  },
];

export const education = [
  {
    name: "Master of Science, Information Systems and Technologies",
    school: "University of North Texas",
    detail: "GPA 3.50 of 4.00",
    span: "Jan 2023 to May 2024",
  },
  {
    name: "Bachelor of Technology, Information Technology",
    school: "Anil Neerukonda Institute of Technology and Sciences",
    detail: "CGPA 7.92 of 10, First Class with Distinction",
    span: "Aug 2018 to Jun 2022",
  },
];

export const certification = { name: "Azure Developer Associate", line: "Microsoft Certified", span: "Sep 2025" };
