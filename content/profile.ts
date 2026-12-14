import type { DomainMeta, Profile } from "./types";

export const DOMAIN_META: Record<DomainMeta["id"], DomainMeta> = {
  "ai-automation": {
    id: "ai-automation",
    label: "AI & Automation",
    shortLabel: "AI Automation",
    description:
      "LLM integrations, intelligent support routing, agentic pipelines, and workflow orchestration.",
  },
  "full-stack": {
    id: "full-stack",
    label: "Full-Stack Systems",
    shortLabel: "Full-Stack",
    description:
      "End-to-end web platforms built with Next.js, React, TypeScript, Vue.js, Node.js, and Laravel.",
  },
  "lampp-php": {
    id: "lampp-php",
    label: "LAMPP & PHP Ecosystem",
    shortLabel: "LAMPP / PHP",
    description:
      "Production ERP, CRM, e-commerce, and custom platforms on Linux, Apache, MySQL, PHP, Laravel, and WordPress.",
  },
  "cloud-devops": {
    id: "cloud-devops",
    label: "Cloud & Infrastructure",
    shortLabel: "Cloud & DevOps",
    description:
      "Hardened Linux deployments, Cloudflare WAF/CDN, DNS/SPF/DKIM/DMARC email infrastructure, and CI/CD.",
  },
};

export const profile: Profile = {
  fullName: "Jubair Amin Siyum",
  shortName: "Jubair Amin",
  role: "Tech Lead",
  company: "Endow Corporation (Tech, Education & Travel)",
  companyUrl: "https://endowcorporation.com/",
  headline:
    "Full-Stack Engineer, LAMPP & Cloud Architect, and AI Automation Specialist.",
  subheadline:
    "Tech Lead at Endow Corporation (Tech, Education & Travel) — architecting resilient web platforms, MySQL-backed enterprise systems, cloud infrastructure, and practical AI integrations.",
  shortBio:
    "I architect and ship production software across Full-Stack JavaScript, the LAMPP & Laravel ecosystem, MySQL data systems, cloud infrastructure, and AI automation integrations.",
  fullBio: [
    "I am a Tech Lead and Full-Stack Software Engineer based in Dhaka, Bangladesh, specializing in building dependable, scalable software across Full-Stack web engineering, the LAMPP/PHP ecosystem, MySQL database architecture, cloud infrastructure, and AI automation integrations.",
    "At Endow Corporation (spanning Tech, Education, and Travel between Dhaka and Seoul), I started earlier managing IT and web systems, rejoined as a Software Developer, and was promoted to Tech Lead—now directing engineering across enterprise products including Endow Connect, Endow Desk, Jurendow, ZendOS, Endow Cuisine, and multi-warehouse Distribution ERP.",
    "Beyond Endow Corporation, I have contributed to high-impact national and international platforms—from Bangladesh's digital e-Family Court portal to UK healthcare infrastructure (Holistic Care Innovations), international HR-AI advisory, regional event agencies, and cross-border logistics and e-commerce platforms.",
    "My engineering philosophy is straightforward: pick the right architecture for the operational problem, keep schemas and access controls disciplined, automate bottlenecks with practical AI and DevOps, and ship systems that stand up to real production load.",
  ],
  location: "Dhaka, Bangladesh",
  timezone: "UTC+6 (BST)",
  email: "hi@jubairamin.me",
  phone: "+880 1533-332168",
  website: "https://jubairamin.me",
  availability: "Tech Lead at Endow Corporation • Open to select advisory & AI architecture",
  profileImage: {
    src: "/images/profile/jubair-amin.jpg",
    alt: "Jubair Amin Siyum — Tech Lead & Full-Stack Engineer",
    width: 864,
    height: 1152,
  },
  resumeUrl: "/resume.pdf",
  stats: [
    { label: "Years Shipping Production", value: "5+" },
    { label: "Live Platforms Delivered", value: "20+" },
    { label: "Global Markets Served", value: "6+" },
    { label: "SLA Compliance Achieved", value: "100%" },
  ],
  capabilities: [
    {
      id: "full-stack",
      title: "Full-Stack Engineering",
      subtitle: "Next.js • React • TypeScript • Vue.js • Node.js",
      description:
        "Architecting fast, accessible web applications with clean API contracts, role-based access control, and responsive product interfaces built for real operational load.",
      highlights: [
        "Next.js App Router, React, TypeScript & Vue.js SPAs",
        "RESTful API architecture, authentication & RBAC",
        "Multi-branch SaaS dashboards, portals & PWA workflows",
      ],
    },
    {
      id: "lampp-php",
      title: "LAMPP Stack & MySQL Systems",
      subtitle: "Linux • Apache • MySQL • PHP • Laravel • WordPress",
      description:
        "Deep production mastery of the LAMPP stack—engineering enterprise Laravel ERPs, normalized MySQL schemas, custom WooCommerce platforms, and high-throughput PHP backends.",
      highlights: [
        "Laravel MVC, Eloquent optimization & custom middleware",
        "MySQL schema design, indexing & query performance tuning",
        "Custom WordPress themes, plugins & WooCommerce systems",
      ],
    },
    {
      id: "ai-automation",
      title: "AI Automation & Integrations",
      subtitle: "LLM APIs • RAG • Agentic Workflows • Webhooks",
      description:
        "Embedding practical AI into existing business software—from AI-assisted support ticketing and SLA routing to automated document processing and cross-system workflow orchestration.",
      highlights: [
        "OpenAI, Gemini & Claude API integrations with structured outputs",
        "AI-enhanced helpdesk triage, knowledge bases & lead automation",
        "Event-driven webhooks, CRM sync & workflow pipelines",
      ],
    },
    {
      id: "cloud-devops",
      title: "Cloud, DevSecOps & Infrastructure",
      subtitle: "Docker • Linux VPS • Cloudflare • CI/CD • Email Auth",
      description:
        "Deploying, securing, and hardening production environments with automated CI/CD, Cloudflare WAF/CDN edge protection, server monitoring, and verified organizational email systems.",
      highlights: [
        "Linux server administration, Apache/Nginx & Docker containers",
        "Cloudflare DNS, SSL, CDN caching & web security hardening",
        "SMTP infrastructure with strict SPF, DKIM & DMARC policies",
      ],
    },
  ],
  education: [
    {
      degree: "B.Sc. in Computer Science and Engineering (CSE)",
      institution: "Daffodil International University",
      location: "Dhaka, Bangladesh",
      period: "2022 – 2026",
      details:
        "Focused on software engineering, web technologies, database systems, and cybersecurity. Active leadership in AR/VR Lab, BASIS Student Forum, and Computer & Programming Club.",
    },
    {
      degree: "Higher Secondary Certificate (HSC) — Science",
      institution: "BAF Shaheen College Kurmitola",
      location: "Dhaka, Bangladesh",
      period: "2019 – 2021",
      details:
        "GPA 5.00 / 5.00 — Physics, Chemistry, Mathematics, and Computer Science.",
    },
  ],
  certifications: [
    {
      title: "PHP Laravel Development",
      issuer: "OSTAD",
      details:
        "Hands-on specialization in Laravel MVC architecture, routing, Eloquent ORM, authentication, and REST API development.",
    },
    {
      title: "Cybersecurity for Professionals",
      issuer: "Byte Capsule",
      details:
        "Threat analysis, web application hardening, social engineering defense, and organizational security policy.",
    },
    {
      title: "Blockchain Essentials",
      issuer: "Udemy",
      details:
        "Decentralized systems fundamentals, cryptographic verification, and smart contract architecture.",
    },
  ],
};
