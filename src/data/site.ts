/**
 * Single source of truth for every piece of content on the site.
 * All figures are taken verbatim from the resume / existing portfolio — nothing invented.
 */

export const profile = {
  name: "Pariansh Mahajan",
  initials: "PM",
  role: "Software Engineer",
  discipline: "Backend · Infrastructure · Full Stack",
  location: "Patiala, Punjab — India",
  timezone: "Asia/Kolkata",
  email: "parianshm@gmail.com",
  phone: "+91 7876768113",
  resume: "/Pariansh-Mahajan-Resume.pdf",
  portrait: "/img/portrait.png",
  portraitAlt: "/img/portrait-alt.png",
  statement:
    "I build systems that carry weight — payment services on greenfield AWS, container platforms, and role-heavy products that thousands of people actually log into every day.",
  intro:
    "Software engineer working where product meets infrastructure. Most recently at Amazon Payments, where I owned a Tier-2 service migration onto greenfield AWS and shipped payment features to full production. Before that I was building platforms my university runs on.",
  availability: "Open to full-time SDE roles — 2026",
} as const;

export const socials = [
  { label: "GitHub", handle: "ParianshMahajan", href: "https://github.com/ParianshMahajan" },
  { label: "LinkedIn", handle: "parianshmahajan", href: "https://www.linkedin.com/in/parianshmahajan/" },
  { label: "LeetCode", handle: "ParianshMahajan", href: "https://leetcode.com/ParianshMahajan" },
  { label: "Email", handle: "parianshm@gmail.com", href: "mailto:parianshm@gmail.com" },
] as const;

export const nav = [
  { id: "index", label: "Index", num: "00" },
  { id: "about", label: "About", num: "01" },
  { id: "experience", label: "Experience", num: "02" },
  { id: "work", label: "Work", num: "03" },
  { id: "stack", label: "Stack", num: "04" },
  { id: "impact", label: "Impact", num: "05" },
  { id: "community", label: "Community", num: "06" },
  { id: "contact", label: "Contact", num: "07" },
] as const;

export const heroRoles = ["Backend Systems", "Cloud Infrastructure", "Full Stack", "Distributed Systems"] as const;

export const heroTicker = [
  "Amazon · Payments",
  "AWS CDK · ECS · VPC",
  "Smart India Hackathon 2024 — 1st Place",
  "750+ LeetCode Solved",
  "CGPA 9.18 / 10",
  "Next.js · Go · Java",
  "Available for 2026",
] as const;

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
    team: "Payments — IN-PAYX",
    place: "Bengaluru, India",
    period: "Jan 2026 — Jun 2026",
    year: "2026",
    summary:
      "Two parallel workstreams: a full infrastructure migration of a Tier-2 payments service onto greenfield AWS, and feature work shipped to 100% of production.",
    bullets: [
      "Owned migration of a Tier-2 payments service to greenfield AWS with zero-fork backward compatibility.",
      "Containerized a legacy Java service and built production AWS CDK infrastructure — networking, security and CI/CD.",
      "Drove migration adoption across dependent teams through design docs, onboarding wikis and on-call SOPs.",
      "Shipped payment features to 100% production and fixed a critical bug impacting 20% of UPI payment sessions.",
      "Evaluated implementation trade-offs for senior engineers, drove 20+ code reviews across 9+ codebases, and executed 5+ production deployments with zero escalations.",
    ],
    stack: ["Java", "TypeScript", "AWS CDK", "ECS", "VPC", "Route 53", "DynamoDB", "Docker"],
  },
  {
    id: "coe",
    company: "Centre of Excellence",
    role: "Full Stack Developer",
    team: "UQ × TIET",
    place: "University of Queensland × TIET, Patiala",
    period: "Jan 2025 — May 2025",
    year: "2025",
    href: "https://dsai.thapar.edu/",
    hrefLabel: "dsai.thapar.edu",
    summary:
      "Built the research collaboration portal behind the UQ–TIET Centre of Excellence, replacing a paper grant-proposal process for the whole faculty.",
    bullets: [
      "Engineered the UQ–TIET research portal — role-based dashboards in Next.js, ISR caching and a modular design system.",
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
    period: "2022 — 2025",
    year: "2022",
    href: "https://www.ccstiet.com/",
    hrefLabel: "ccstiet.com",
    summary:
      "Three years through the ranks — Executive Member to Core to Joint Secretary — running the technical infrastructure for a 5,000-strong community.",
    bullets: [
      "Directed a 130-member technical society with a 5,000+ community, mentoring 1,000+ students via DSA workshops, contests and hackathons.",
      "Deployed 15+ web platforms on AWS using Nginx and Docker.",
      "Mentored 3,500+ participants from 28 colleges for HackTU 6.0 in collaboration with MLH — managing technical infrastructure, online judging platforms and integrations supporting 5,000+ registrations.",
    ],
    stack: ["AWS", "Nginx", "Docker", "Next.js", "Node.js"],
  },
];

export const education = {
  school: "Thapar Institute of Engineering & Technology",
  degree: "B.E. Computer Science Engineering",
  place: "Patiala, India",
  period: "2022 — 2026",
  cgpa: "9.18 / 10",
} as const;

export type Project = {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  year: string;
  role: string;
  blurb: string;
  detail: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  image?: string;
  href?: string;
  hrefLabel?: string;
  featured: boolean;
  accentNote?: string;
};

export const projects: Project[] = [
  {
    id: "budbak",
    index: "01",
    name: "Budbak",
    subtitle: "Context manager for AI assistants",
    year: "2026",
    role: "Solo build · Amazon internal",
    blurb:
      "A desktop sidebar that gives AI assistants a memory that doesn't collapse — reusable knowledge buckets instead of one ever-growing context window.",
    detail:
      "Built as an internal tool while at Amazon. Chats get long, contexts bloat, and every assistant starts from zero. Budbak stores knowledge in named buckets and injects only what a conversation actually needs, across multiple assistants at once — plus real-time analysis of the running chat.",
    metrics: [
      { value: "3+", label: "AI assistants supported" },
      { value: "100+", label: "chats de-bloated" },
      { value: "8+", label: "teammates adopted" },
    ],
    stack: ["Electron", "TypeScript", "SQLite", "LLMs"],
    featured: true,
    accentNote: "Internal tool — no public build",
  },
  {
    id: "hosmas",
    index: "02",
    name: "HOSMAS",
    subtitle: "Hostel management system",
    year: "2025",
    role: "Lead developer · Assigned by the Dean",
    blurb:
      "The system every hostel resident on campus logs into — allocation, mess, laundry, leave and cleaning, all under one role-aware roof.",
    detail:
      "Room allocation runs dynamically on CGPA and student preference with an integrated payment gateway. Four distinct dashboards sit on top of 10–12 roles spanning students, wardens and administrators, with OAuth authentication and a Go service layer behind a Next.js front end.",
    metrics: [
      { value: "10K+", label: "live users" },
      { value: "12", label: "user roles" },
      { value: "4", label: "role dashboards" },
    ],
    stack: ["Next.js", "Go", "PostgreSQL", "Redis", "Docker", "Kubernetes", "Three.js"],
    image: "/projects/hosmas.png",
    href: "https://hosmas.ccstiet.com/",
    hrefLabel: "hosmas.ccstiet.com",
    featured: true,
  },
  {
    id: "dsai",
    index: "03",
    name: "DSAI Portal",
    subtitle: "UQ × TIET Centre of Excellence",
    year: "2025",
    role: "Full stack developer",
    blurb:
      "A research collaboration portal for a joint Centre of Excellence with the University of Queensland — proposals, grants and expert evaluation, paperless.",
    detail:
      "Three dashboards across six roles, a custom PDF generator, dynamic form creation and an integrated AI assistant on Groq. ISR caching keeps the heavy proposal listings instant, and the tracking system replaced a paper trail that used to sit on desks for weeks.",
    metrics: [
      { value: "300+", label: "professors served" },
      { value: "60%", label: "faster evaluations" },
      { value: "6", label: "roles, 3 dashboards" },
    ],
    stack: ["Next.js", "Go", "MongoDB", "Groq", "LLM"],
    image: "/projects/dsai.png",
    href: "https://dsai.thapar.edu/",
    hrefLabel: "dsai.thapar.edu",
    featured: true,
  },
  {
    id: "sitesync",
    index: "04",
    name: "SiteSync",
    subtitle: "Deployment automation on your own VM",
    year: "2024",
    role: "Solo build",
    blurb:
      "Vercel-style one-click deploys, except the VM is yours and you keep every file permission. Six minutes of manual config compressed into twelve seconds.",
    detail:
      "Automated site deployment with Cloudflare DNS auto-provisioning, a Jenkins CI/CD pipeline, live error monitoring, one-click rollback and multi-site management on a single machine — the parts that managed hosts abstract away, handed back to you.",
    metrics: [
      { value: "6 min → 12 s", label: "config time" },
      { value: "70%", label: "faster deployments" },
      { value: "1-click", label: "rollback & teardown" },
    ],
    stack: ["Next.js", "Node.js", "Jenkins", "Nginx", "Docker", "Kubernetes", "AWS", "Bash"],
    image: "/projects/sitesync.png",
    href: "https://sitesync.pariansh.com/",
    hrefLabel: "sitesync.pariansh.com",
    featured: true,
  },
  {
    id: "society-permissions",
    index: "05",
    name: "Society Permissions",
    subtitle: "Campus approvals platform",
    year: "2024",
    role: "Lead developer · Official TIET project",
    blurb:
      "Every room booking, event and club approval at the university runs through here. Paperwork down to 4% of what it was.",
    detail:
      "A dynamic multi-role permission engine covering roughly ten roles across club position-holders and administration, with real-time status notifications, historical audit logs and front-end hydration tuned with intelligent caching. Still in production with the TIET administration.",
    metrics: [
      { value: "4,000+", label: "users" },
      { value: "99.9%", label: "uptime" },
      { value: "4%", label: "paperwork remaining" },
    ],
    stack: ["Next.js 13", "Django", "PostgreSQL", "Material UI", "Docker", "Jenkins"],
    image: "/projects/scperm.png",
    href: "https://society-permissions.thapar.edu/",
    hrefLabel: "society-permissions.thapar.edu",
    featured: true,
  },
  {
    id: "raptus",
    index: "06",
    name: "Raptus",
    subtitle: "3D cryptic hunt portal",
    year: "2024",
    role: "Solo build",
    blurb:
      "A cryptic hunt played inside a real-time 3D world — built for the society's flagship event and hammered by 600+ players at once.",
    detail:
      "Three.js scenes wired to a Node backend with real-time interactions, live leaderboards and progressive puzzle unlocks. The whole thing had to survive a traffic spike concentrated into a single evening.",
    metrics: [
      { value: "600+", label: "players" },
      { value: "3D", label: "real-time scenes" },
    ],
    stack: ["React", "Three.js", "Node.js", "MongoDB"],
    image: "/projects/raptus.png",
    href: "https://raptus.ccstiet.com",
    hrefLabel: "raptus.ccstiet.com",
    featured: false,
  },
  {
    id: "sih-portal",
    index: "07",
    name: "SIH Portal",
    subtitle: "Hackathon registration & team formation",
    year: "2023",
    role: "Solo build · Faculty-issued",
    blurb:
      "Registration and team formation for the intra-college Smart India Hackathon qualifier, built at faculty request.",
    detail:
      "Team creation, invitations, problem-statement selection and admin review flows — the plumbing that turns a few hundred individual sign-ups into validated teams.",
    metrics: [{ value: "Faculty", label: "issued" }],
    stack: ["React", "Node.js", "MongoDB", "GitHub Actions"],
    image: "/projects/sihportal.png",
    href: "https://sih.ccstiet.com/",
    hrefLabel: "sih.ccstiet.com",
    featured: false,
  },
  {
    id: "yearlong",
    index: "08",
    name: "Yearlong",
    subtitle: "Society recruitment pipeline",
    year: "2023",
    role: "Solo build",
    blurb:
      "The recruitment console behind the Creative Computing Society intake — applications, interview scheduling and every stage of the funnel.",
    detail:
      "Applications, scheduled interviews with live countdowns, reschedule requests and accept/waitlist/reject states — one dashboard for a recruitment cycle that used to live in spreadsheets.",
    metrics: [{ value: "5 stages", label: "recruitment funnel" }],
    stack: ["React", "Node.js", "MongoDB"],
    image: "/projects/yearlong.png",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const indexProjects = projects;

export type StackGroup = { id: string; label: string; items: { name: string; icon?: string }[] };

export const stackGroups: StackGroup[] = [
  {
    id: "languages",
    label: "Languages",
    items: [
      { name: "Java" },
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
    label: "Frameworks & Libraries",
    items: [
      { name: "Next.js", icon: "/icons/nextjs.svg" },
      { name: "React", icon: "/icons/react.svg" },
      { name: "Node.js", icon: "/icons/nodejs.svg" },
      { name: "Express", icon: "/icons/expressjs.svg" },
      { name: "Spring Boot", icon: "/icons/springboot.svg" },
      { name: "Django" },
      { name: "Three.js", icon: "/icons/threejs.svg" },
      { name: "Tailwind", icon: "/icons/tailwind.svg" },
      { name: "Material UI", icon: "/icons/mui.svg" },
    ],
  },
  {
    id: "data",
    label: "Data & Messaging",
    items: [
      { name: "PostgreSQL", icon: "/icons/postgresql.svg" },
      { name: "MongoDB", icon: "/icons/mongodb.svg" },
      { name: "DynamoDB" },
      { name: "Redis", icon: "/icons/redis.svg" },
      { name: "Kafka", icon: "/icons/kafka.svg" },
      { name: "SQLite" },
      { name: "Firebase" },
    ],
  },
  {
    id: "infra",
    label: "Infrastructure & Tooling",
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
    ],
  },
  {
    id: "foundations",
    label: "Foundations",
    items: [
      { name: "Data Structures" },
      { name: "Algorithms" },
      { name: "Microservices" },
      { name: "Distributed Systems" },
      { name: "REST APIs" },
      { name: "CI/CD" },
      { name: "Load Balancing" },
      { name: "OS · DBMS · Networks" },
    ],
  },
];

export const counters = [
  { value: 750, suffix: "+", label: "LeetCode problems solved", note: "1700+ contest rating" },
  { value: 10, suffix: "K+", label: "Live users on shipped platforms", note: "HOSMAS, in production" },
  { value: 15, suffix: "+", label: "Web platforms deployed", note: "AWS · Nginx · Docker" },
  { value: 3500, suffix: "+", label: "Students mentored", note: "28 colleges, HackTU 6.0" },
] as const;

export type Achievement = {
  rank: string;
  title: string;
  detail: string;
  meta: string;
  year: string;
};

export const achievements: Achievement[] = [
  {
    rank: "01",
    title: "Smart India Hackathon 2024",
    detail: "First place at the national level on problem statement PS1618 — India's largest innovation competition.",
    meta: "1st Place · National",
    year: "2024",
  },
  {
    rank: "02",
    title: "Merit Scholarship — Thapar Institute",
    detail: "INR 7+ lakh awarded for sustained academic performance across the degree.",
    meta: "INR 7+ Lakh",
    year: "2022–26",
  },
  {
    rank: "03",
    title: "CodeChef Starters 155",
    detail: "Global rank 72 among 30,000+ participants worldwide.",
    meta: "Global Rank 72",
    year: "2024",
  },
  {
    rank: "04",
    title: "LeetCode",
    detail: "750+ problems solved with a 1700+ contest rating — ranked in the top 12.5% globally.",
    meta: "Top 12.5%",
    year: "Ongoing",
  },
];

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
    period: "2024 — 2025",
    points: [
      "Directed a 130-member technical society serving a 5,000+ community.",
      "Mentored 1,000+ students through DSA workshops, contests and hackathons.",
      "Deployed and maintained 15+ web platforms on AWS with Nginx and Docker.",
    ],
    stat: { value: "130", label: "member society" },
    href: "https://www.ccstiet.com/",
  },
  {
    title: "Technical Lead — HackTU 6.0",
    org: "In collaboration with MLH",
    period: "2024",
    points: [
      "Mentored 3,500+ participants from 28 colleges.",
      "Ran technical infrastructure, online judging platforms and integrations.",
      "Supported 5,000+ registrations end to end.",
    ],
    stat: { value: "5,000+", label: "registrations handled" },
  },
  {
    title: "Core → Executive Member",
    org: "Creative Computing Society",
    period: "2022 — 2024",
    points: [
      "Three years through the society, from Executive Member to Core to Joint Secretary.",
      "Built and shipped the society's internal platforms — recruitment, events and hunts.",
    ],
    stat: { value: "3 yrs", label: "through the ranks" },
  },
];
