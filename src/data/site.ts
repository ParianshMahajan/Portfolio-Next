/**
 * Single source of truth for every piece of content on the site.
 * Figures come from the résumé, the previous portfolio and the project docs.
 * House style: no em dashes anywhere in user-facing copy.
 */

export const profile = {
  name: "Pariansh Mahajan",
  initials: "PM",
  role: "Software Engineer",
  discipline: "Backend · Infrastructure · Full Stack",
  location: "Bangalore, Karnataka, India",
  email: "parianshm@gmail.com",
  phone: "+91 7876768113",
  // The résumé is served two ways: a viewer page for reading in place,
  // and the raw file for downloads and direct links.
  resume: "/resume",
  resumeFile: "/Pariansh-Mahajan-Resume.pdf",
  portrait: "/img/portrait.png",
  portraitAlt: "/img/portrait-alt.png",
  statement:
    "I build systems that carry weight. Payment services on greenfield AWS, container platforms, and role heavy products that thousands of people log into every day.",
  intro:
    "Software engineer working where product meets infrastructure. Most recently at Amazon Payments, where I owned a Tier 2 service migration onto greenfield AWS and shipped payment features to full production. Before that I was building the platforms my university runs on.",
} as const;

export const socials = [
  { label: "GitHub", handle: "ParianshMahajan", href: "https://github.com/ParianshMahajan", icon: "/icons/github.svg" },
  { label: "LinkedIn", handle: "parianshmahajan", href: "https://www.linkedin.com/in/parianshmahajan/", icon: "/icons/linkedin.svg" },
  { label: "LeetCode", handle: "ParianshMahajan", href: "https://leetcode.com/ParianshMahajan", icon: "/icons/leetcode.svg" },
  { label: "Email", handle: "parianshm@gmail.com", href: "mailto:parianshm@gmail.com", icon: "/icons/gmail.svg" },
] as const;

export const nav = [
  { id: "index", label: "Index", num: "00" },
  { id: "about", label: "About", num: "01" },
  { id: "experience", label: "Experience", num: "02" },
  { id: "work", label: "Work", num: "03" },
  { id: "projects", label: "Projects", num: "04", href: "/projects" },
  { id: "stack", label: "Stack", num: "05" },
  { id: "impact", label: "Impact", num: "06" },
  { id: "community", label: "Community", num: "07" },
  { id: "contact", label: "Contact", num: "08" },
] as const;

export const heroRoles = [
  "Backend Systems",
  "Cloud Infrastructure",
  "Distributed Systems",
  "Applied GenAI",
] as const;

export const heroTicker = [
  "Amazon · Payments",
  "AWS CDK · ECS · VPC",
  "Smart India Hackathon 2024, 1st Place",
  "750+ LeetCode Solved",
  "CGPA 9.18 / 10",
  "Next.js · Go · Java",
  "25 Projects Shipped",
] as const;

/* ────────────────────────────────────────────────────────────
   Experience
   ──────────────────────────────────────────────────────────── */

export type Experience = {
  id: string;
  company: string;
  role: string;
  team?: string;
  place: string;
  period: string;
  year: string;
  href?: string;
  hrefLabel?: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    id: "amazon",
    company: "Amazon",
    role: "Software Development Engineer Intern",
    team: "Payments",
    place: "Bengaluru, India",
    period: "Jan 2026 to Jun 2026",
    year: "2026",
    summary:
      "Two parallel workstreams over five and a half months: a full infrastructure migration of a Tier 2 payments service onto greenfield AWS, and feature work dialled to 100% of production.",
    bullets: [
      "Owned migration of a Tier 2 payments service to greenfield AWS with zero fork backward compatibility.",
      "Containerized a legacy Java service and built production AWS CDK infrastructure covering networking, security and CI/CD.",
      "Drove migration adoption across dependent teams through design docs, onboarding wikis and on call SOPs.",
      "Shipped payment features to 100% production and fixed a critical bug impacting 20% of UPI payment sessions.",
      "Evaluated implementation trade offs for senior engineers, drove 20+ code reviews across 9+ codebases, and executed 5+ production deployments with zero escalations.",
    ],
    stack: ["Java", "TypeScript", "AWS CDK", "ECS", "VPC", "Route 53", "DynamoDB", "Docker"],
  },
  {
    id: "coe",
    company: "Centre of Excellence",
    role: "Full Stack Developer",
    team: "UQ × TIET",
    place: "University of Queensland × TIET, Patiala",
    period: "Jan 2025 to May 2025",
    year: "2025",
    href: "https://dsai.thapar.edu/",
    hrefLabel: "dsai.thapar.edu",
    summary:
      "Built the research collaboration portal behind the UQ and TIET Centre of Excellence, replacing a paper grant proposal process for the entire faculty.",
    bullets: [
      "Engineered the UQ and TIET research portal with role based dashboards in Next.js, ISR caching and a modular design system.",
      "Optimized grant proposals and expert evaluations for 300+ professors, reducing evaluation turnaround by 60%.",
    ],
    stack: ["Next.js", "Go", "MongoDB", "Groq", "ISR"],
  },
  {
    id: "ccs",
    company: "Creative Computing Society",
    role: "Joint Secretary",
    team: "TIET",
    place: "Patiala, India",
    period: "2022 to 2025",
    year: "2022",
    href: "https://www.ccstiet.com/",
    hrefLabel: "ccstiet.com",
    summary:
      "Three years through the ranks, from Executive Member to Core to Joint Secretary, running the technical infrastructure for a 5,000+ strong community.",
    bullets: [
      "Directed the technical society behind a 5,000+ student community, mentoring 1,000+ students via DSA workshops, contests and hackathons.",
      "Deployed 15+ web platforms on AWS using Nginx and Docker.",
      "Organised HackTU 6.0, North India's biggest hackathon, in collaboration with MLH for 3,500+ participants from 28 colleges, running technical infrastructure, online judging and integrations that supported 7,000+ registrations.",
    ],
    stack: ["AWS", "Nginx", "Docker", "Next.js", "Node.js"],
  },
];

export const education = {
  school: "Thapar Institute of Engineering & Technology",
  degree: "B.E. Computer Science Engineering",
  place: "Patiala, India",
  period: "2022 to 2026",
  cgpa: "9.18 / 10",
} as const;

/* ────────────────────────────────────────────────────────────
   Projects
   ──────────────────────────────────────────────────────────── */

export type ProjectCategory = "platform" | "infra" | "ai" | "interactive" | "tooling" | "society";

export const categories: { id: ProjectCategory; label: string; short: string }[] = [
  { id: "platform", label: "Platform", short: "PLT" },
  { id: "infra", label: "Infrastructure", short: "INF" },
  { id: "ai", label: "AI / GenAI", short: "GEN" },
  { id: "interactive", label: "Interactive", short: "INT" },
  { id: "tooling", label: "Tooling", short: "TLS" },
  { id: "society", label: "Society & Events", short: "SOC" },
];

export type AvailabilityState =
  | "live"        // publicly reachable right now
  | "seasonal"    // only stood up for a season: recruitment, a fest, a workshop run
  | "event"       // built for one event and taken down after it
  | "internal"    // internal to a company or the society, never public
  | "competition" // built for a hackathon, never hosted
  | "building"    // still in progress
  | "offline";    // was deployed, no longer up

export type Availability = { state: AvailabilityState; note: string };

/**
 * Case studies get a full page. Everything else is listed for completeness
 * without a page of its own: a thin page reads worse than an honest one-liner.
 */
export type ProjectTier = "case-study" | "also";

export type Project = {
  id: string;
  tier: ProjectTier;
  name: string;
  subtitle: string;
  year: string;
  category: ProjectCategory;
  org?: string;
  /** One sentence, used on cards. */
  blurb: string;
  /** How it is put together, and where the difficulty actually sits. Omitted where the code is not mine to describe. */
  architecture?: string[];
  /** What is in it. */
  highlights: string[];
  metrics: { value: string; label: string }[];
  stack: string[];
  image?: string;
  href?: string;
  hrefLabel?: string;
  repo?: string;
  availability: Availability;
  featured?: number;
};

export const projects: Project[] = [
  {
    id: "naws-migration",
    tier: "case-study",
    name: "Greenfield AWS Migration",
    subtitle: "Tier 2 payments service, rebuilt on native AWS",
    year: "2026",
    category: "infra",
    org: "Amazon Payments",
    blurb:
      "A Tier 2 payments service lifted onto native AWS in a new region, without forking a single line of it.",
    architecture: [
      "Two CloudFormation stacks in **AWS CDK (TypeScript)**: DNS and certificates deploy first and export into the VPC stack that follows.",
      "**VPC across 3 availability zones**, all subnets `PRIVATE_ISOLATED`. No NAT gateway, no internet gateway, roughly $300/month saved and a smaller attack surface.",
      "AWS reached through **gateway and interface VPC endpoints** only, private DNS enabled, one security group allowing 443 from the VPC CIDR.",
      "**NLB** in front of **ECS** tasks, **ACM** certificates with cross account **Route 53** delegation, flow logs to CloudWatch and S3.",
      "Legacy **Java** service containerized into Docker, with runtime internals rewired for ECS: credential propagation through task roles, entrypoint patched at the Dockerfile layer.",
    ],
    highlights: [
      "One codebase runs on both the legacy platform and native AWS. No fork, no divergence, no branch to reconcile.",
      "Cross account DNS delegation designed from scratch with no existing pattern, then the IAM exposure it created resolved without weakening compliance.",
      "**15 DynamoDB tables** globalised and **5 downstream services** reconnected before cutover.",
      "Consumer testing onboarded, all activities validated, beta and production both complete with zero escalations.",
      "Adoption driven across dependent teams through design docs, onboarding wikis and on call SOPs.",
    ],
    availability: {
      state: "internal",
      note: "Built inside Amazon on internal infrastructure. Nothing about it is publicly reachable.",
    },
    metrics: [
      { value: "3 AZ", label: "isolated VPC" },
      { value: "15", label: "tables globalised" },
      { value: "0", label: "forks of the codebase" },
    ],
    stack: ["AWS CDK", "TypeScript", "Java", "ECS", "VPC", "Route 53", "ACM", "DynamoDB", "Docker"],
    featured: 1,
  },
  {
    id: "plotpatrol",
    tier: "case-study",
    name: "PlotPatrol",
    subtitle: "Catching construction that drifts from its approved plan",
    year: "2024",
    category: "ai",
    org: "Smart India Hackathon 2024",
    blurb:
      "First place at Smart India Hackathon 2024: a sensing pipeline that reconstructs what a building actually is, then argues with the plan the municipality approved.",
    architecture: [
      "Four independent sensing passes fused into one 3D reconstruction, so no single sensor has to be right on its own.",
      "Paired transmitter and receiver **drones** map interior structure through WiFi and RF behaviour where line of sight fails.",
      "**LiDAR** point clouds and thermal imaging cover exterior geometry, street view passes fill the facade.",
      "Satellite layer on **Sentinel 2** composites: **ResNet50** difference mapping plus **SSIM** analysis to score change between epochs.",
      "Reconstructed geometry registered against the council's approved **CAD** plans, so output is a ranked deviation list rather than a raw diff.",
    ],
    highlights: [
      "Won **Smart India Hackathon 2024** on problem statement PS1618, at national level.",
      "Turns a manual on foot audit into a desk review with evidence attached.",
      "Detects vertical growth and footprint expansion that satellite imagery alone would miss.",
      "Built on **Python**, **TensorFlow**, **Keras**, **OpenCV** and **Google Earth Engine**.",
    ],
    availability: {
      state: "competition",
      note: "Built for Smart India Hackathon 2024 and never hosted. It won the national round as a working prototype.",
    },
    metrics: [
      { value: "1st", label: "national, SIH 2024" },
      { value: "PS1618", label: "problem statement" },
      { value: "4", label: "sensing modalities" },
    ],
    stack: ["Python", "TensorFlow", "Keras", "OpenCV", "Google Earth Engine", "Sentinel 2", "LiDAR"],
    image: "/projects/plotpatrol.png",
  },
  {
    id: "hosmas",
    tier: "case-study",
    name: "HOSMAS",
    subtitle: "Hostel management for an entire campus",
    year: "2025",
    category: "platform",
    org: "Assigned by the TIET Dean",
    blurb:
      "The system every hostel resident on campus logs into: allocation, mess, laundry, leave and cleaning, all under one role aware roof.",
    architecture: [
      "**Next.js** front end over a **Go** service layer, **PostgreSQL** for state and **Redis** for the read paths that spike during allocation week.",
      "**10 to 12 roles** across students, wardens and administrators, surfaced through **four separate dashboards** rather than one page with hidden buttons.",
      "Allocation is a scored assignment problem: CGPA weighted against stated preference, settled through an integrated payment gateway in the same transaction.",
      "Containerized with **Docker** and orchestrated on **Kubernetes** so the allocation window can be scaled up and back down.",
      "**OAuth** authentication, with **Three.js** used for the hostel and room visualisation.",
    ],
    highlights: [
      "Assigned directly by the TIET Dean and still in production.",
      "Laundry, mess, leave and cleaning workflows digitised end to end, with automated reminders and durable records.",
      "Four dashboards, each scoped to what that role can actually act on.",
      "Handles the concurrent load of an entire campus applying in the same window.",
    ],
    availability: {
      state: "live",
      note: "In production for the campus and reachable now.",
    },
    metrics: [
      { value: "10K+", label: "live users" },
      { value: "12", label: "user roles" },
      { value: "4", label: "role dashboards" },
    ],
    stack: ["Next.js", "Go", "PostgreSQL", "Redis", "Docker", "Kubernetes", "Three.js"],
    featured: 3,
    image: "/projects/hosmas.png",
    href: "https://hosmas.ccstiet.com/",
    hrefLabel: "hosmas.ccstiet.com",
  },
  {
    id: "dsai",
    tier: "case-study",
    name: "DSAI Portal",
    subtitle: "Research collaboration for a joint Centre of Excellence",
    year: "2025",
    category: "platform",
    org: "University of Queensland × TIET",
    blurb:
      "Proposals, grants and expert evaluation for a Centre of Excellence run jointly with the University of Queensland, moved off paper entirely.",
    architecture: [
      "**Next.js** with **ISR caching** on the proposal listings, so faculty wide reads stay instant instead of re-querying on every visit.",
      "**Go** services behind it, **MongoDB** for proposal and evaluation state.",
      "**Six roles across three dashboards**, with controlled visibility on every proposal at every stage.",
      "Dynamic form builder plus a custom **PDF generator**, so a new proposal type needs configuration rather than a deploy.",
      "Assistant layer on **Groq** for guidance through the grant and evaluation workflow.",
    ],
    highlights: [
      "Serves **300+ professors** across the joint UQ and TIET centre.",
      "Cut evaluation turnaround by **60%** against the paper process it replaced.",
      "Replaced a trail of physical forms that used to sit on desks for weeks.",
      "Built for international collaboration, with institutions outside TIET in scope from the start.",
    ],
    availability: {
      state: "live",
      note: "In production for the Centre of Excellence and reachable now.",
    },
    metrics: [
      { value: "300+", label: "professors served" },
      { value: "60%", label: "faster evaluations" },
      { value: "6", label: "roles, 3 dashboards" },
    ],
    stack: ["Next.js", "Go", "MongoDB", "Groq", "LLM", "ISR"],
    featured: 2,
    image: "/projects/dsai.png",
    href: "https://dsai.thapar.edu/",
    hrefLabel: "dsai.thapar.edu",
  },
  {
    id: "budbak",
    tier: "case-study",
    name: "Budbak",
    subtitle: "Context manager for AI assistants",
    year: "2026",
    category: "ai",
    org: "Amazon internal",
    blurb:
      "A desktop sidebar that gives AI assistants a memory that does not collapse: reusable knowledge buckets instead of one ever growing context window.",
    architecture: [
      "**Electron** shell in **TypeScript**, with **SQLite** as the local store so nothing leaves the machine.",
      "Knowledge is authored once into named buckets and reused across assistants, rather than re-pasted per conversation.",
      "Selective context injection picks only the buckets a given turn needs, which is what keeps prompts small.",
      "Real time analysis of the running conversation decides what is worth injecting next.",
      "Adapter layer so the same buckets serve **3+ different assistants**.",
    ],
    highlights: [
      "Taken on independently: the problem was identified, scoped and solved end to end without it being assigned.",
      "Solved context window bloat across **100+ chats**, cutting the re-pasting out of daily assistant work.",
      "Adopted by **8+ teammates** and presented at internal AI meetups.",
      "Built from scratch as an internal tool while at Amazon, so there is no public build.",
    ],
    availability: {
      state: "internal",
      note: "Built inside Amazon as an internal tool. No public build.",
    },
    metrics: [
      { value: "3+", label: "assistants supported" },
      { value: "100+", label: "chats de-bloated" },
      { value: "8+", label: "teammates adopted" },
    ],
    stack: ["Electron", "TypeScript", "SQLite", "LLM APIs"],
    featured: 4,
  },
  {
    id: "society-permissions",
    tier: "case-study",
    name: "Society Permissions",
    subtitle: "Campus approvals platform",
    year: "2024",
    category: "platform",
    org: "Official TIET project",
    blurb:
      "Every room booking, event and club approval at the university runs through here. Paperwork down to 4% of what it was.",
    architecture: [
      "**Next.js 13** front end over a **Django** backend on **PostgreSQL**, containerized with **Docker** and shipped through **Jenkins**.",
      "Dynamic multi role permission engine covering roughly **ten roles**, from club position holders up to administration.",
      "Approval chains are data, not code, so a new society or a new approver is a configuration change.",
      "Hydration tuned with intelligent caching to keep the dashboards fast under real load.",
    ],
    highlights: [
      "**4,000+ users** and **99.9% uptime**, still running with the TIET administration.",
      "Real time status notifications, so requests stop disappearing into an inbox.",
      "Historical records and audit logs kept on every request for transparency.",
      "Cut the college's club finance paperwork to **4%** of its previous volume.",
    ],
    availability: {
      state: "live",
      note: "Still the live permissions system for the TIET administration.",
    },
    metrics: [
      { value: "4,000+", label: "users" },
      { value: "99.9%", label: "uptime" },
      { value: "4%", label: "paperwork left" },
    ],
    stack: ["Next.js 13", "Django", "PostgreSQL", "Material UI", "Docker", "Jenkins"],
    image: "/projects/scperm.png",
    href: "https://society-permissions.thapar.edu/",
    hrefLabel: "society-permissions.thapar.edu",
  },
  {
    id: "sitesync",
    tier: "case-study",
    name: "SiteSync",
    subtitle: "Deployment automation on your own VM",
    year: "2024",
    category: "infra",
    blurb:
      "One click deploys with the managed host experience, except the VM is yours and you keep every file permission.",
    architecture: [
      "**Next.js** control panel over a **Node.js** orchestrator that drives **Bash** provisioning on the target VM.",
      "**Jenkins** pipeline handles build, test and deploy, with a rollback path to any previous version.",
      "**Nginx** reverse proxy configured per site, so several sites and APIs coexist on one machine.",
      "**Cloudflare** DNS records created and torn down automatically, no console visit required.",
      "**Docker** and **Kubernetes** underneath for isolation between hosted sites.",
    ],
    highlights: [
      "Manual configuration time cut from around **6 minutes to 12 seconds**.",
      "**70% faster** deployments overall.",
      "One click to bring a site up, roll it back, or remove it entirely.",
      "Error monitoring and logging wired in so failures surface immediately rather than on the next visit.",
    ],
    availability: {
      state: "offline",
      note: "The demo deployment is no longer up. The tool itself runs on a personal VM.",
    },
    metrics: [
      { value: "6 min to 12 s", label: "config time" },
      { value: "70%", label: "faster deploys" },
      { value: "1 click", label: "rollback" },
    ],
    stack: ["Next.js", "Node.js", "Jenkins", "Nginx", "Docker", "Kubernetes", "AWS", "Bash"],
    image: "/projects/sitesync.png",
    href: "https://sitesync.pariansh.com/",
    hrefLabel: "sitesync.pariansh.com",
    featured: 5,
    repo: "https://github.com/ParianshMahajan/SiteSync",
  },
  {
    id: "saturnalia-platform",
    tier: "case-study",
    name: "Saturnalia Platform",
    subtitle: "The full stack behind a 50-year-old festival",
    year: "2025",
    category: "platform",
    org: "Saturnalia, Thapar's techno-cultural fest · core to executive board",
    availability: {
      state: "seasonal",
      note: "Saturnalia is Thapar's techno-cultural fest. The stack is stood up for the fest window each year and stands down after it.",
    },
    blurb:
      "Registrations, teams, merch, accommodation and payments for the whole festival, where one transaction routinely settles four different things at once.",
    architecture: [
      "**Express** in **TypeScript** on the **Bun** runtime over **PostgreSQL**, deployed to **Kubernetes** for the fest window and Compose the rest of the year.",
      "Payment reconciliation is **idempotent by construction**, so a replayed **Easebuzz** webhook can never double settle, and a polling path rescues the orders whose callback never lands.",
      "One payment resolves a registration, an accommodation slot, a food pass and a merch order together, which is why the settlement has to be atomic rather than four separate writes.",
      "**Eight tiered LRU caches** sit in front of the hottest read paths, tiered by how volatile the data actually is.",
      "Mail is never sent inline. The API writes to an **outbox collection** that a separate worker drains, so a mail provider outage delays a confirmation instead of failing a payment.",
      "**Cloudflare R2** for uploads, with a **React 19 + Vite** operations console over the top.",
    ],
    highlights: [
      "**Admin console**: twenty routes covering events, registrations, transactions, coupons, merch, accommodation and bulk comms, with map based venue placement and CSV export behind a field picker.",
      "**Mail worker**: polls the outbox every few seconds, retries on **capped exponential backoff**, ships structured **pino** logs as its own Docker service.",
      "**Access control**: 600 wristband passes minted in **Python** across two tiers, rendered at high error correction so the festival logo can sit in the centre, each code tracking its tier, redemption count and per day scan state.",
      "Built and run across **three editions**, up through the organising structure: **core in 2023**, **executive committee in 2024**, **executive board in 2025**.",
      "The festival it carries: **50+ events** a tenure, **15+ technical**, **15,000+ participants** from **20+ colleges**, a **1,000+ member** organising team and **200+ sponsorships**.",
    ],
    metrics: [
      { value: "4 in 1", label: "settled per payment" },
      { value: "20", label: "operational routes" },
      { value: "600", label: "passes minted" },
    ],
    stack: [
      "TypeScript", "Express", "Bun", "PostgreSQL", "Kubernetes", "Docker",
      "React 19", "Vite", "Firebase", "Easebuzz", "Cloudflare R2", "Python",
    ],
    image: "/projects/saturnalia.png",
  },
  {
    id: "ccs-auth",
    tier: "case-study",
    name: "CCS Auth",
    subtitle: "Single sign on for every society portal",
    year: "2025",
    category: "platform",
    org: "Creative Computing Society",
    blurb:
      "OAuth2 style single sign on across the society's portals, with the authorization code exchange written by hand rather than pulled from a library.",
    architecture: [
      "**Node.js** and **Express** on **MongoDB**, with server rendered consent pages and a separate **React** admin console.",
      "Google is the only identity source, behind a **hand rolled authorization code exchange** rather than a drop in library.",
      "Each client registers against a **whitelist of redirect URLs**, so an open redirect cannot be introduced by a portal.",
      "**Per client JWT issuance** with **crypto-js** encrypted payloads, so one compromised portal cannot mint credentials for the others.",
      "The full exchange is hand written: build the consent URL, take the code back, exchange it, fetch the profile.",
    ],
    highlights: [
      "One identity across every society portal, from the merch store to the exam system, for a **5,000+ community**.",
      "Consent screen shows exactly which scopes a client is asking for.",
      "Admin console for registering and revoking clients without a deploy.",
    ],
    availability: {
      state: "internal",
      note: "Internal identity service for the society's portals. Not a public product.",
    },
    metrics: [
      { value: "1", label: "identity source" },
      { value: "n", label: "portals unified" },
    ],
    stack: ["Node.js", "Express", "MongoDB", "JWT", "EJS", "React"],
  },
  {
    id: "raptus",
    tier: "case-study",
    name: "Raptus",
    subtitle: "3D escape room capture the flag",
    year: "2024",
    category: "interactive",
    org: "Creative Computing Society",
    blurb:
      "A capture the flag competition staged as a set of 3D escape rooms in the browser, with a live leaderboard and no proctoring at all.",
    architecture: [
      "**React Three Fiber** rendering over **Three.js**, playable straight from a browser with no install.",
      "**MERN** backend holding challenge state, with **Socket.IO** driving the live leaderboard.",
      "Proctoring deliberately left out. Instead each team draws a **randomised subset of challenges** with hints placed randomly inside the rooms.",
      "Randomisation is the anti cheat: a shared answer is worth nothing to anyone else.",
    ],
    highlights: [
      "**600+ players** through a single evening.",
      "Held up against traffic concentrated into one event window.",
      "Live standings updated over websockets throughout.",
    ],
    availability: {
      state: "event",
      note: "An event game run by the society. It goes up for the event and comes down after.",
    },
    metrics: [
      { value: "600+", label: "players" },
      { value: "0", label: "proctoring required" },
    ],
    stack: ["React", "React Three Fiber", "Three.js", "Node.js", "MongoDB", "Socket.IO"],
    image: "/projects/raptus.png",
    href: "https://raptus.ccstiet.com",
    hrefLabel: "raptus.ccstiet.com",
  },
  {
    id: "mirage",
    tier: "also",
    name: "Mirage",
    subtitle: "Campus wide AR treasure hunt",
    year: "2024",
    category: "interactive",
    org: "Creative Computing Society",
    blurb:
      "A geolocated augmented reality treasure hunt played across the whole campus, with the phone and the organiser desk served from the same codebase.",
    architecture: [
      "Written in **PHP** with its own **autoloader and database layer** rather than a framework.",
      "**User agent detection** splits the experience: phones land in an AR camera view, desktops land in the organiser dashboard.",
      "**AR.js** and **A-Frame** anchor the AR content to real **GPS coordinates**.",
      "**MySQL** holds team state, clue allocation and the leaderboard.",
    ],
    highlights: [
      "Playfield is the entire campus, not a screen.",
      "Admin console for question allocation, team management and map authoring.",
      "Two completely different surfaces served from one codebase.",
    ],
    availability: {
      state: "event",
      note: "An event game run by the society, live only for the hunt itself.",
    },
    metrics: [
      { value: "Campus", label: "scale playfield" },
      { value: "2", label: "surfaces, one codebase" },
    ],
    stack: ["PHP", "AR.js", "A-Frame", "MySQL", "Geolocation"],
  },
  {
    id: "syrinx",
    tier: "case-study",
    name: "Syrinx",
    subtitle: "Browser game portal with a hand written engine loader",
    year: "2024",
    category: "interactive",
    org: "Creative Computing Society",
    blurb:
      "A game portal for the society whose real engineering sits in the loader: a React wrapper around the Godot HTML5 engine with its own progress UI.",
    architecture: [
      "**React** wrapper around the **Godot** HTML5 runtime, with a hand written progress UI in place of the default splash.",
      "Godot's web export needs **cross origin isolation headers**, handled through host and build level rewrites the platform does not set by default.",
      "**24 MB level packs** streamed from a **DigitalOcean Spaces** CDN behind cookie based auth, so the download happens once.",
      "**WebAssembly** target, meaning the game runs at native-ish speed in the browser.",
    ],
    highlights: [
      "No install, no plugin, no download step for the player.",
      "Persistent leaderboard across sessions.",
      "The loader is the artefact: everything hard about shipping a game engine to the web lives in it.",
    ],
    availability: {
      state: "event",
      note: "A society event portal, up for the event window.",
    },
    metrics: [
      { value: "24 MB", label: "streamed level packs" },
      { value: "WASM", label: "engine target" },
    ],
    stack: ["React", "Godot", "WebAssembly", "DigitalOcean Spaces", "Vite"],
    image: "/projects/syrinx.png",
  },
  {
    id: "helix-backend",
    tier: "also",
    name: "Helix Registration & Mail",
    subtitle: "The backend behind a full season of events",
    year: "2023",
    category: "infra",
    org: "Creative Computing Society",
    blurb:
      "One backend carrying registration, the check in desk and every mail out for an entire season of society events.",
    architecture: [
      "**Node.js** and **Express** with **seven Mongoose models** covering registration, submission, shortlisting and check in.",
      "One stack served **four separate events**: HackTU, Helix, Vortex and the competitive programming contests.",
      "Comms calendar with **fifteen HTML templates** on a schedule, delivered through **Nodemailer** with throttling to stay inside sending limits.",
      "**QR based check in** at the desk on event day, reading against the same registration records.",
    ],
    highlights: [
      "Idea submission with validation, then shortlisting, in the same pipeline as registration.",
      "Spreadsheet import and export for organisers who work in sheets.",
      "Retired once the season ended, having run without a rewrite.",
    ],
    availability: {
      state: "event",
      note: "Ran the registration and comms for one season of society events, then stood down.",
    },
    metrics: [
      { value: "4", label: "events on one stack" },
      { value: "15", label: "mail templates" },
    ],
    stack: ["Node.js", "Express", "Mongoose", "MongoDB", "Nodemailer"],
  },
  {
    id: "codeboard",
    tier: "case-study",
    name: "Codeboard",
    subtitle: "Competitive programming leaderboard",
    year: "2024",
    category: "tooling",
    org: "Creative Computing Society",
    blurb:
      "A society wide leaderboard that scrapes every member's competitive programming profile on a schedule and rebuilds the standings.",
    architecture: [
      "**Django REST** on **PostgreSQL**, with **Celery** and a **Redis** broker doing the work off the request path.",
      "A **beat schedule fans out one scrape task per member every two minutes**, rather than one long serial job.",
      "Results are **chained into a single leaderboard rebuild**, so standings are never assembled from partial data.",
      "**React** front end reading the materialised standings.",
    ],
    highlights: [
      "Standings are at most two minutes stale.",
      "One slow or failing profile cannot stall the whole refresh.",
      "Made practice visible, which is most of why people kept at it.",
    ],
    availability: {
      state: "seasonal",
      note: "A society internal tool, brought up for contest and workshop seasons.",
    },
    metrics: [
      { value: "2 min", label: "refresh cadence" },
      { value: "1 task", label: "per member" },
    ],
    stack: ["Django", "Celery", "Redis", "PostgreSQL", "React"],
    image: "/projects/codeboard.png",
  },
  {
    id: "ccs-exam",
    tier: "case-study",
    name: "CCS Examination Portal",
    subtitle: "Online assessment where the hard part is anti cheat",
    year: "2023",
    category: "tooling",
    org: "Creative Computing Society",
    blurb:
      "An examination platform for society recruitment where delivering the questions was the easy half. Stopping people cheating was the project.",
    architecture: [
      "**Django REST** on **PostgreSQL** with a **React** client, plus a **separate face recognition service** in Python.",
      "**Tab switch detection** with three strike audit trails written server side, not trusted to the client.",
      "**Webcam capture every 60 seconds** through the exam window, stored against the attempt.",
      "**Randomised question draws per candidate**, so two people sitting together see different papers.",
      "Face service verified candidates against registered photos, handling **936 encodings across 2,000 candidates**.",
    ],
    highlights: [
      "Ran recruitment for the society at full intake scale.",
      "Every anti cheat signal is auditable after the fact, not just enforced live.",
      "Identity verification separated into its own service so the exam path stays fast.",
    ],
    availability: {
      state: "seasonal",
      note: "Stood up for each recruitment cycle, then taken down.",
    },
    metrics: [
      { value: "2,000", label: "candidates" },
      { value: "936", label: "face encodings" },
      { value: "60 s", label: "capture cadence" },
    ],
    stack: ["Django", "DRF", "PostgreSQL", "React", "face_recognition", "Python"],
  },
  {
    id: "retrieval-engine",
    tier: "case-study",
    name: "Grounded Retrieval Engine",
    subtitle: "Citation-first retrieval for an AI-native LMS",
    year: "2026",
    category: "ai",
    org: "Architecture specification, v1.0",
    availability: {
      state: "building",
      note: "A v1.0 architecture document rather than a running system. Nothing in it is claimed to work before the phase that builds it.",
    },
    blurb:
      "A retrieval service where every answer resolves to an exact document, page and paragraph, and tenant isolation is a CI test rather than a paragraph in a design doc.",
    architecture: [
      "**Retrieval as a service**: the engine is the sole owner of the indices. Producers upload, consumers call `retrieve()`, and nothing else touches the stores.",
      "Split by cost profile: **ingestion is async and heavy**, **retrieval is sync and fast**, so a large upload can never slow a query.",
      "Four stores behind one interface: a canonical DB, a **vector index**, a **sparse BM25 index** and blob storage, with **hybrid search plus reranking** across them.",
      "A **citation and provenance resolver** walks chunk to blocks to page, paragraph and bounding box, so every claim points at the exact place it came from.",
      "**Tenant isolation is enforced at the index layer** off a signed JWT claim, not in application code, with an adversarial CI test asserting one school's queries never return another's chunks.",
      "Object storage sits beside the engine: uploads land there first and emit an ingest event.",
    ],
    highlights: [
      "Ingest covers books, class notes, scanned handwriting, slides, images and lecture audio and video.",
      "Six AI consumers share one retrieval path: assignment generation, test generation, answer evaluation, flash cards, video generation and the learner model.",
      "Staged across **four phases** with a prior-art review and an implementation roadmap. Phase 0 is born-digital PDFs, a single tenant and dense-only **pgvector**.",
      "The security claim is a test, not a sentence: the isolation guarantee fails CI if it regresses.",
      "Knowledge tracing and an explicit latency budget are part of the spec rather than an afterthought.",
    ],
    metrics: [
      { value: "4", label: "index and store types" },
      { value: "6", label: "AI consumers served" },
      { value: "4", label: "delivery phases" },
    ],
    stack: ["Retrieval", "pgvector", "BM25", "Reranking", "Multimodal", "Provenance", "Multi-tenancy"],
    image: "/projects/retrieval-engine.png",
  },
  {
    id: "paper-checker",
    tier: "case-study",
    name: "Paper Checker",
    subtitle: "Grading handwritten exam papers with an LLM",
    year: "2026",
    category: "ai",
    blurb:
      "Teachers upload the question paper, the answer key and a stack of scanned sheets. Evaluation comes back question by question.",
    architecture: [
      "**Gemini** doing the evaluation against an uploaded answer key, on **scanned handwritten** sheets rather than typed submissions.",
      "**Four roles** behind cookie based JWT auth, each with a different view of the same result set.",
      "Results persist past the grading session, so teacher, admin and student all read from one record.",
      "**Node.js** and **React**, with document processing in front of the model call.",
    ],
    highlights: [
      "Question wise marks rather than a single total.",
      "Handles the variation in handwriting quality that makes this hard.",
      "Currently in build.",
    ],
    availability: {
      state: "building",
      note: "Still being built. No public deployment yet.",
    },
    metrics: [
      { value: "4", label: "roles" },
      { value: "Per Q", label: "evaluation granularity" },
    ],
    stack: ["Gemini", "LLM APIs", "Document Processing", "Node.js", "React"],
  },
  {
    id: "zonex",
    tier: "also",
    name: "ZoneX Layout Builder",
    subtitle: "Top down venue editor for crowd simulation",
    year: "2026",
    category: "tooling",
    blurb:
      "A design tool for laying out a venue the way you would in Figma, then exporting it as input for a crowd simulation engine.",
    architecture: [
      "**Next.js** and **React 19** with a **Zustand** store as the single source of truth for the canvas.",
      "**Twenty one placeable element types** across stages, zones, gates and facilities.",
      "Because state lives in one store, undo history and export can never disagree with what is on screen.",
      "Dual export: **JSON** for the simulator, **SVG** for a plan drawing.",
    ],
    highlights: [
      "Built to feed crowd simulation, so geometry has to be accurate rather than just look right.",
      "Layers for visibility and locking are modelled in the store.",
      "Currently in build.",
    ],
    availability: {
      state: "building",
      note: "Still being built. No public deployment yet.",
    },
    metrics: [
      { value: "21", label: "element types" },
      { value: "2", label: "export targets" },
    ],
    stack: ["Next.js", "React 19", "Zustand", "Canvas", "SVG", "TypeScript"],
  },
  {
    id: "ccs-merch",
    tier: "also",
    name: "CCS Merch Store",
    subtitle: "Storefront and fulfilment for the society",
    year: "2025",
    category: "platform",
    org: "Creative Computing Society",
    blurb:
      "A catalogue and cart over a REST backend, with QR based pickup at the other end so fulfilment is not a spreadsheet.",
    architecture: [
      "**React** and **Vite** front end over **Django REST** on **PostgreSQL**.",
      "**Four separate apps**: products, orders, discounts and the operations dashboard.",
      "**Cashfree** integration with **server side order creation**, so the client can never set its own price.",
      "A **polling rescue path** picks up payments whose webhook never lands, instead of leaving them stuck.",
    ],
    highlights: [
      "QR based pickup flow for physical fulfilment.",
      "Coupon and discount engine kept separate from the catalogue.",
      "Order state survives a failed callback.",
    ],
    availability: {
      state: "seasonal",
      note: "Opens for merch drops and fest season, closed the rest of the year.",
    },
    metrics: [
      { value: "4", label: "service domains" },
      { value: "QR", label: "pickup flow" },
    ],
    stack: ["React", "Vite", "Django REST", "PostgreSQL", "Cashfree"],
  },
  {
    id: "ccs-pms",
    tier: "also",
    name: "CCS Project Management",
    subtitle: "Where the society's work was tracked",
    year: "2023",
    category: "tooling",
    org: "Creative Computing Society",
    blurb:
      "A project management platform built around GitHub, so contribution counted for something visible instead of living in a chat thread.",
    architecture: [
      "**PHP** and **MySQL**, with real time chat over **Ratchet WebSockets**.",
      "**GitHub linked registration**, so contribution data comes from commits rather than self reporting.",
      "**Chart.js** panels rendering commit activity per project.",
      "Members apply to join a project rather than being assigned to one.",
    ],
    highlights: [
      "Member directory, project list, per user dashboard and leaderboard in one place.",
      "Assigned tasks and contributions visible to the whole society.",
      "Retired once the society moved on, having run a full cycle.",
    ],
    availability: {
      state: "seasonal",
      note: "A society internal tool, run during active project cycles.",
    },
    metrics: [
      { value: "GitHub", label: "linked contributions" },
      { value: "Live", label: "commit charts" },
    ],
    stack: ["PHP", "MySQL", "Ratchet WebSockets", "Chart.js"],
  },
  {
    id: "thapar-food-festival",
    tier: "also",
    name: "Thapar Food Festival",
    subtitle: "Site for the campus food festival",
    year: "2023",
    category: "society",
    org: "Thapar Food Festival · core member",
    availability: {
      state: "seasonal",
      note: "The fest site is only stood up around the event. thaparfoodfestival.in is not resolving at the moment.",
    },
    blurb:
      "The site behind Thapar's food festival, built and run by the organising team I was a core member of.",
    highlights: [
      "Contributed as a **core member** of the organising team for the 2023 edition.",
      "Public facing site for the festival, at thaparfoodfestival.in.",
      "Source lives in a private organisation repository.",
    ],
    metrics: [
      { value: "2023", label: "edition" },
      { value: "Core", label: "organising team" },
    ],
    stack: ["Web"],
    repo: "https://github.com/ThaparFoodFestival/TFF23",
  },
  {
    id: "sih-portal",
    tier: "also",
    name: "SIH Portal",
    subtitle: "Hackathon registration and team formation",
    year: "2023",
    category: "society",
    org: "Faculty issued",
    blurb:
      "Registration and team formation for the intra college Smart India Hackathon qualifier, built at faculty request.",
    architecture: [
      "**React**, **Node.js** and **MongoDB**, deployed through **GitHub Actions**.",
      "Team creation, invitation and acceptance modelled as state rather than a form, so half formed teams cannot slip through.",
      "Problem statement selection tied to team state, with an admin review queue on top.",
    ],
    highlights: [
      "Turns a few hundred individual sign ups into validated teams.",
      "Faculty issued for the intra college qualifier.",
    ],
    availability: {
      state: "live",
      note: "Still reachable, having run the intra-college qualifier.",
    },
    metrics: [{ value: "Faculty", label: "issued" }],
    stack: ["React", "Node.js", "MongoDB", "GitHub Actions"],
    image: "/projects/sihportal.png",
    href: "https://sih.ccstiet.com/",
    hrefLabel: "sih.ccstiet.com",
    repo: "https://github.com/ParianshMahajan/SIH-Portal",
  },
  {
    id: "yearlong",
    tier: "also",
    name: "Yearlong",
    subtitle: "Society recruitment pipeline",
    year: "2023",
    category: "tooling",
    org: "Creative Computing Society",
    blurb:
      "The recruitment console behind the society intake: applications, interview scheduling and every stage of the funnel in one place.",
    architecture: [
      "**React**, **Node.js** and **MongoDB**.",
      "**Five stage funnel** modelled explicitly: applied, scheduled, reschedule requested, accepted, waitlisted or rejected.",
      "Interview slots carry **live countdowns**, so the desk knows what is next without checking a sheet.",
    ],
    highlights: [
      "Replaced a recruitment cycle that used to live in spreadsheets.",
      "Reschedule requests handled in the same queue rather than over messages.",
    ],
    availability: {
      state: "seasonal",
      note: "The society's recruitment console. Live only during the intake season.",
    },
    metrics: [{ value: "5", label: "funnel stages" }],
    stack: ["React", "Node.js", "MongoDB"],
    image: "/projects/yearlong.png",
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99));

/** Projects with a page of their own. */
export const caseStudies = projects.filter((p) => p.tier === "case-study");
/** Smaller builds, listed without a page. */
export const alsoShipped = projects.filter((p) => p.tier === "also");
export const archiveProjects = projects;

/* ────────────────────────────────────────────────────────────
   Stack
   ──────────────────────────────────────────────────────────── */

export type StackGroup = { id: string; label: string; items: { name: string; icon?: string }[] };

export const stackGroups: StackGroup[] = [
  {
    id: "languages",
    label: "Languages",
    items: [
      { name: "Java", icon: "/icons/java.svg" },
      { name: "Go", icon: "/icons/golang.svg" },
      { name: "TypeScript", icon: "/icons/ts.svg" },
      { name: "JavaScript", icon: "/icons/js.svg" },
      { name: "Python", icon: "/icons/python.svg" },
      { name: "C/C++", icon: "/icons/cpp.svg" },
      { name: "SQL", icon: "/icons/sql.svg" },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    items: [
      { name: "Next.js", icon: "/icons/nextjs.svg" },
      { name: "React", icon: "/icons/react.svg" },
      { name: "Node.js", icon: "/icons/nodejs.svg" },
      { name: "Express", icon: "/icons/expressjs.svg" },
      { name: "Spring Boot", icon: "/icons/springboot.svg" },
      { name: "Django", icon: "/icons/django.svg" },
      { name: "Redux", icon: "/icons/redux.svg" },
      { name: "Three.js", icon: "/icons/threejs.svg" },
      { name: "Tailwind", icon: "/icons/tailwind.svg" },
      { name: "Material UI", icon: "/icons/mui.svg" },
      { name: "HTML", icon: "/icons/html.svg" },
      { name: "CSS", icon: "/icons/css.svg" },
    ],
  },
  {
    id: "ai",
    label: "AI / GenAI",
    items: [
      { name: "LLM APIs", icon: "/icons/openai.svg" },
      { name: "Whisper", icon: "/icons/openai.svg" },
      { name: "Speech Processing", icon: "/icons/concept-speech.svg" },
      { name: "Vector Embeddings", icon: "/icons/concept-embeddings.svg" },
      { name: "LangChain", icon: "/icons/langchain.svg" },
      { name: "RAG", icon: "/icons/concept-rag.svg" },
      { name: "ML Constructs", icon: "/icons/tensorflow.svg" },
    ],
  },
  {
    id: "data",
    label: "Data & Messaging",
    items: [
      { name: "PostgreSQL", icon: "/icons/postgresql.svg" },
      { name: "MongoDB", icon: "/icons/mongodb.svg" },
      { name: "DynamoDB", icon: "/icons/dynamodb.svg" },
      { name: "Redis", icon: "/icons/redis.svg" },
      { name: "Kafka", icon: "/icons/kafka.svg" },
      { name: "SQLite", icon: "/icons/sqlite.svg" },
      { name: "Firebase", icon: "/icons/firebase.svg" },
    ],
  },
  {
    id: "infra",
    label: "Infrastructure",
    items: [
      { name: "AWS", icon: "/icons/aws.svg" },
      { name: "Docker", icon: "/icons/docker.svg" },
      { name: "Kubernetes", icon: "/icons/kubernetes.svg" },
      { name: "Jenkins", icon: "/icons/jenkins.svg" },
      { name: "Nginx", icon: "/icons/nginx.svg" },
      { name: "Terraform", icon: "/icons/terraform.svg" },
      { name: "Linux", icon: "/icons/linux.svg" },
      { name: "Git", icon: "/icons/git.svg" },
      { name: "GCP", icon: "/icons/gcp.svg" },
      { name: "Azure", icon: "/icons/azure.svg" },
      { name: "DigitalOcean", icon: "/icons/digitalocean.svg" },
    ],
  },
  {
    id: "foundations",
    label: "Foundations",
    items: [
      { name: "Data Structures", icon: "/icons/concept-data-structures.svg" },
      { name: "Algorithms", icon: "/icons/concept-algorithms.svg" },
      { name: "OOP", icon: "/icons/concept-oop.svg" },
      { name: "Microservices", icon: "/icons/concept-microservices.svg" },
      { name: "Distributed Systems", icon: "/icons/concept-distributed.svg" },
      { name: "REST APIs", icon: "/icons/concept-rest.svg" },
      { name: "CI/CD", icon: "/icons/concept-cicd.svg" },
      { name: "Load Balancing", icon: "/icons/concept-load-balancing.svg" },
      { name: "OS · DBMS · Networks", icon: "/icons/concept-systems.svg" },
    ],
  },
];

/* ────────────────────────────────────────────────────────────
   Impact
   ──────────────────────────────────────────────────────────── */

export const counters = [
  { value: 750, suffix: "+", label: "LeetCode problems solved", note: "1700+ contest rating" },
  { value: 20, suffix: "K+", label: "Live users on shipped platforms", note: "In production today" },
  { value: 23, suffix: "", label: "Projects shipped", note: "15 written up as case studies" },
  { value: 6000, suffix: "+", label: "Students mentored", note: "Workshops, contests, hackathons" },
] as const;

export type Achievement = {
  rank: string;
  title: string;
  headline: string;
  detail: string;
  meta: string;
  year: string;
};

export const achievements: Achievement[] = [
  {
    rank: "01",
    title: "Smart India Hackathon 2024",
    headline: "1st Place, National",
    detail:
      "Outperformed thousands at India's premier national innovation competition on problem statement PS1618, delivering an impactful real world solution.",
    meta: "PS1618",
    year: "2024",
  },
  {
    rank: "02",
    title: "Merit Scholarship, Thapar Institute",
    headline: "INR 7+ Lakh",
    detail:
      "Awarded for consistent academic excellence, maintaining a CGPA of 9.18 and placing among the top of the batch.",
    meta: "CGPA 9.18",
    year: "2022 to 26",
  },
  {
    rank: "03",
    title: "CodeChef Starters 155",
    headline: "Global Rank 72",
    detail:
      "Ranked 72nd worldwide among 30,000+ participants, showing strong algorithmic and problem solving ability at an international level.",
    meta: "30,000+ competing",
    year: "2024",
  },
  {
    rank: "04",
    title: "LeetCode",
    headline: "750+ Problems Solved",
    detail:
      "Contest rating of 1700+, ranked in the top 12.5% globally, demonstrating consistent dedication to mastering data structures and algorithms.",
    meta: "Top 12.5%",
    year: "Ongoing",
  },
  {
    rank: "05",
    title: "Hackathons and Mentorship",
    headline: "5+ Hackathons Led",
    detail:
      "Led 5+ hackathons and 10+ technical events drawing participants from colleges across North India, mentoring 6,000+ students and building a community that outlasted each event.",
    meta: "10+ events run",
    year: "2022 to 25",
  },
  {
    rank: "06",
    title: "Cloud Native Platforms in Production",
    headline: "20,000+ Live Users",
    detail:
      "Architected and deployed production grade applications used by 20,000+ live users, including official faculty assigned platforms still running today.",
    meta: "Still in production",
    year: "2023 to 26",
  },
];

/* ────────────────────────────────────────────────────────────
   Community
   ──────────────────────────────────────────────────────────── */

export type CommunityEntry = {
  title: string;
  org: string;
  period: string;
  points: string[];
  stat: { value: string; label: string };
  href?: string;
};

export const community: CommunityEntry[] = [
  {
    title: "Joint Secretary",
    org: "Creative Computing Society",
    period: "2022 to 2025",
    points: [
      "Three years through the ranks to Joint Secretary, directing the society behind a 5,000+ student community.",
      "Mentored 1,000+ students through DSA workshops, contests and hackathons.",
      "Shipped the flagship events, Raptus, Mirage and Syrinx, and the platforms behind them from auth to leaderboards.",
      "Deployed and maintained 15+ web platforms on AWS with Nginx and Docker.",
    ],
    stat: { value: "5,000+", label: "community served" },
    href: "https://www.ccstiet.com/",
  },
  {
    title: "Organiser, HackTU 6.0",
    org: "In collaboration with MLH",
    period: "2024",
    points: [
      "Ran North India's biggest hackathon end to end, sponsored by Major League Hacking.",
      "7,000+ registrations processed, 3,500+ participants from 28 colleges.",
      "Owned technical infrastructure, the online judging platform and the integrations between them, all on AWS behind Nginx with Docker.",
    ],
    stat: { value: "7,000+", label: "registrations handled" },
    href: "https://hacktu.ccstiet.com/",
  },
  {
    title: "Core to Executive Board",
    org: "Saturnalia, Thapar's techno-cultural festival",
    period: "2023 to 2025",
    points: [
      "Core in 2023, executive committee in 2024, executive board in 2025, up every tier of the organising structure.",
      "50+ events a tenure, 15+ of them technical, drawing 15,000+ participants from 20+ colleges.",
      "Coordinated a 1,000+ member organising team and 200+ sponsorship partnerships.",
      "Owned the platform behind registrations, payments, accommodation and merch alongside the organising role.",
    ],
    stat: { value: "15,000+", label: "participants" },
  },
  {
    title: "Internal AI Meetups",
    org: "Amazon",
    period: "2026",
    points: [
      "Presented Budbak, a context management tool for AI assistants, to internal teams.",
      "Adopted by 8+ teammates across the org.",
      "Took part in the internal GenAI sessions run alongside project work.",
    ],
    stat: { value: "8+", label: "teammates adopted" },
  },
];
