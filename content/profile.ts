import type { DomainMeta, Profile } from "./types";

export const DOMAIN_META: Record<DomainMeta["id"], DomainMeta> = {
  "lampp-php": {
    id: "lampp-php",
    label: "Laravel & PHP Ecosystem",
    shortLabel: "Laravel / PHP",
    description:
      "Production ERP, CRM, e-commerce, and custom backends built on Laravel, PHP 8+, MySQL, Linux, and WordPress.",
  },
  "full-stack": {
    id: "full-stack",
    label: "Full-Stack Systems",
    shortLabel: "Full-Stack",
    description:
      "End-to-end web platforms built with Next.js, React, TypeScript, Vue.js, Node.js, and Laravel.",
  },
  "ai-automation": {
    id: "ai-automation",
    label: "AI & Automation",
    shortLabel: "AI Automation",
    description:
      "LLM integrations, intelligent support routing, agentic pipelines, and workflow orchestration.",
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
    "Laravel Specialist, Full-Stack Engineer & AI Automation Architect.",
  subheadline:
    "Tech Lead at Endow Corporation (Tech, Education & Travel) with 5+ years of experience building Laravel ERPs, Next.js web platforms, MySQL backends, cloud infrastructure, and practical AI integrations.",
  shortBio:
    "With 5+ years of production experience, I build multi-branch Laravel ERPs, Next.js & Vue web platforms, MySQL architectures, cloud infrastructure, and practical AI automation for teams across 6 countries.",
  fullBio: [
    "I am a Tech Lead and Full-Stack Software Engineer based in Dhaka, Bangladesh, specializing in Laravel & PHP backend architecture, modern Full-Stack JavaScript (Next.js, React, TypeScript, Vue.js), MySQL database performance, cloud DevSecOps, and practical AI automation integrations.",
    "At Endow Corporation (spanning Tech, Education, and Travel between Dhaka and Seoul), I started by managing IT and web systems, later rejoined as a Software Developer, and was promoted to Tech Lead. Today I direct engineering across enterprise products including Endow Connect, Endow Desk, Jurendow, ZendOS, Endow Cuisine, and multi-warehouse Distribution ERP.",
    "Beyond Endow Corporation, I have contributed to high-impact national and international platforms, from Bangladesh's digital e-Family Court portal to UK healthcare infrastructure (Holistic Care Innovations), international HR-AI advisory, regional event agencies, and cross-border logistics and e-commerce platforms.",
    "My engineering philosophy is straightforward: pick the right architecture for the operational problem, keep schemas and access controls disciplined, automate bottlenecks with practical AI and DevOps, and ship systems that stand up to real production load.",
  ],
  location: "Dhaka, Bangladesh",
  timezone: "UTC+6 (BST)",
  email: "hi@jubairamin.pro",
  phone: "+880 16013 32168",
  website: "https://jubairamin.pro",
  availability: "Available for Freelance & Full-Time Roles",
  profileImage: {
    src: "/images/profile/jubair-amin.jpg",
    alt: "Jubair Amin Siyum | Tech Lead, Laravel & Full-Stack Engineer",
    width: 864,
    height: 1152,
  },
  resumeUrl: "/jubair-amin-siyum-resume.pdf",
  stats: [
    { label: "Years in Production", value: "5+" },
    { label: "Shipped Platforms", value: "20+" },
    { label: "Faster Intake (Endow Connect)", value: "3.2×" },
    { label: "Faster Support (AI Triage)", value: "45%" },
  ],
  capabilities: [
    {
      id: "lampp-php",
      title: "Laravel, PHP & MySQL Architecture",
      subtitle: "Laravel • PHP 8+ • MySQL • LAMPP • WordPress",
      description:
        "My core specialty: engineering multi-branch Laravel ERPs, normalized MySQL schemas, role-based access control, custom WooCommerce platforms, and high-throughput PHP backends.",
      highlights: [
        "Laravel MVC, Eloquent optimization, queues & custom RBAC middleware",
        "MySQL schema design, composite indexing & transactional ledgers",
        "Custom WordPress themes, plugins & WooCommerce systems",
      ],
    },
    {
      id: "full-stack",
      title: "Full-Stack Web Engineering",
      subtitle: "Next.js • React • TypeScript • Vue.js • Node.js",
      description:
        "Architecting fast, accessible web applications with clean REST API contracts, interactive dashboards, and responsive interfaces built for real operational load.",
      highlights: [
        "Next.js App Router, React, TypeScript & Vue.js SPAs",
        "Multi-branch SaaS dashboards, portals & PWA workflows",
        "End-to-end API architecture, OTP auth & form security",
      ],
    },
    {
      id: "ai-automation",
      title: "AI Automation & Integrations",
      subtitle: "OpenAI • Gemini • Claude • RAG • Webhooks • n8n",
      description:
        "Embedding practical AI inside existing business software, from AI-assisted support triage and SLA routing to automated document verification and cross-system webhook pipelines.",
      highlights: [
        "Structured-output LLM integrations with deterministic guardrails",
        "AI helpdesk triage, RAG knowledge bases & lead automation",
        "Idempotent event webhooks, CRM sync & async worker queues",
      ],
    },
    {
      id: "cloud-devops",
      title: "Cloud, DevSecOps & Infrastructure",
      subtitle: "Linux VPS • Docker • Cloudflare WAF • CI/CD • Email Auth",
      description:
        "Deploying, hardening, and monitoring production servers with automated CI/CD, Cloudflare WAF/CDN edge protection, and authenticated organizational email systems.",
      highlights: [
        "Linux server administration, Apache/Nginx & Docker containers",
        "Cloudflare DNS, SSL/HTTPS, CDN caching & web security hardening",
        "SMTP infrastructure with strict SPF, DKIM & DMARC policies",
      ],
    },
  ],
  education: [
    {
      degree: "B.Sc. in Computer Science and Engineering (CSE)",
      institution: "Daffodil International University",
      location: "Dhaka, Bangladesh",
      period: "2022 - 2026",
      details:
        "CGPA 3.49 / 4.00. Focused on software engineering, web technologies, machine learning, and cybersecurity. Active leadership in AR/VR Lab, BASIS Student Forum, and Computer & Programming Club.",
    },
    {
      degree: "Higher Secondary Certificate (HSC), Science",
      institution: "BAF Shaheen College Kurmitola",
      location: "Dhaka, Bangladesh",
      period: "2019 - 2021",
      details:
        "GPA 5.00 / 5.00 in Physics, Chemistry, Mathematics, and Computer Science.",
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
