import type { Experience } from "./types";

export const experiences: Experience[] = [
  {
    id: "endow-corporation",
    company: "Endow Corporation (Tech, Education & Travel)",
    role: "Tech Lead",
    type: "work",
    url: "https://endowcorporation.com/",
    logo: "/images/jobs/endow-corporation-official.png",
    location: "Dhaka, Bangladesh & Seoul, South Korea",
    startDate: "2024-01-01",
    endDate: null,
    summary:
      "Multi-stage engineering leadership across Endow Corporation's Technology (Endow Tech), Global Education, and Travel divisions—growing from early IT & web operations to rejoining as Software Developer and earning promotion to Tech Lead.",
    progression: [
      {
        role: "Tech Lead — Endow Tech",
        period: "Promoted • Present",
        badge: "Current",
        detail:
          "Directing system architecture, full-stack engineering, AI automation integrations, RBAC security, and CI/CD delivery across Endow Connect, Endow Desk, Jurendow, ZendOS, Endow Cuisine, and multi-warehouse Distribution ERP.",
      },
      {
        role: "Software Developer — Endow Tech",
        period: "Rejoined • 2025",
        detail:
          "Engineered core Laravel, Vue.js, Next.js, and MySQL enterprise applications, multi-branch consultancy pipelines, and internal business platforms across Dhaka and Seoul operations.",
      },
      {
        role: "IT Expert — Endow Corporation (Tech, Education & Travel)",
        period: "Jan 2024 – Dec 2024",
        detail:
          "Built and maintained Endow Global Education, Endow Travel (with PWA setup), and corporate web properties using WordPress, WooCommerce, Elementor, and custom PHP while managing office IT systems.",
      },
    ],
    highlights: [
      "Architected Endow Connect (3.2x faster inquiry-to-application processing across regional branches) and Endow Desk (100% SLA compliance, 45% faster ticket resolution).",
      "Standardized full-stack delivery across Laravel, Next.js, Vue.js, Alpine.js, MySQL, PostgreSQL, and MongoDB with DevSecOps practices.",
      "Delivered digital platforms spanning Endow Tech, Endow Global Education, and Endow Travel.",
    ],
    stack: ["Laravel", "Next.js", "Vue.js", "MySQL", "AI Automation", "DevSecOps", "WordPress"],
  },
  {
    id: "cyber-safety-first-bd",
    company: "Cyber Safety First BD",
    role: "Lead Web Security Engineer & Researcher",
    type: "work",
    url: "https://www.facebook.com/CyberSafetyFirstBD/",
    logo: "/images/jobs/cyber-safety-first-bd.jpg",
    location: "Remote",
    startDate: "2023-03-01",
    endDate: "2025-12-31",
    summary:
      "Previously oversaw web platform security, vulnerability auditing, and applied cyber-threat research while instructing national digital safety programs.",
    highlights: [
      "Built and hardened backend web platforms with security-first architecture, vulnerability audits, and access control reviews.",
      "Instructed courses and workshops on social media security, incident analysis, and cyber-threat awareness.",
      "Collaborated with engineering and research teams to publish actionable web security insights and strengthen digital safety literacy.",
    ],
    stack: ["Web Security", "Vulnerability Auditing", "PHP", "Linux", "Incident Analysis"],
  },
  {
    id: "seed-to-big",
    company: "Seed to BIG",
    role: "Senior Web Development Executive",
    type: "work",
    url: "https://www.linkedin.com/company/seed-to-big/",
    logo: "/images/jobs/seed-to-big.jpg",
    location: "Remote",
    startDate: "2020-11-01",
    endDate: "2023-02-28",
    summary:
      "Built performance-optimized dynamic websites for publishing, job portals, and events in collaboration with multidisciplinary creative teams.",
    highlights: [
      "Engineered responsive WordPress platforms with custom PHP functionality, speed optimization, and clean editorial workflows.",
      "Delivered scalable digital properties for clients across media, recruitment, and community events.",
    ],
    stack: ["WordPress", "PHP", "MySQL", "JavaScript", "Performance & SEO"],
  },
  {
    id: "ar-vr-lab-diu",
    company: "AR/VR & Game Development Lab, DIU",
    role: "Vice President",
    type: "leadership",
    url: "https://www.facebook.com/diuarvrlab/",
    logo: "/images/jobs/ar-vr-game-development-lab-diu.png",
    location: "Dhaka, Bangladesh",
    startDate: "2025-01-01",
    endDate: "2025-12-31",
    summary:
      "Led technical and operational coordination for university research initiatives, game jams, technical workshops, and national-level eSports events.",
    highlights: [
      "Maintained backend event platforms and digital assets using PHP, WordPress, and custom tooling.",
      "Coordinated student developer teams and connected lab research with broader university initiatives.",
    ],
    stack: ["Leadership", "PHP", "WordPress", "Event Platforms"],
  },
  {
    id: "basis-student-forum-diu",
    company: "BASIS Student Forum DIU Chapter",
    role: "Executive Member",
    type: "leadership",
    url: "https://bsf.basis.org.bd/university/Daffodil%20International%20University%20(permanent%20Campus)",
    logo: "/images/jobs/basis-student-forum-diu-chapter.png",
    logoWide: true,
    location: "Dhaka, Bangladesh",
    startDate: "2024-11-01",
    endDate: "2025-12-31",
    summary:
      "Promoted industry-academic collaboration under BASIS through national IT seminars, startup events, coding challenges, and open-source advocacy.",
    highlights: [
      "Supported technical logistics and event web platforms for national-level student technology programs.",
      "Contributed to awareness initiatives covering cybersecurity, web engineering, and tech careers.",
    ],
    stack: ["Industry Collaboration", "Open Source", "Event Tech"],
  },
  {
    id: "cpc-diu",
    company: "Computer and Programming Club - DIU",
    role: "Executive Member",
    type: "leadership",
    url: "https://cpc.daffodilvarsity.edu.bd/",
    logo: "/images/jobs/computer-and-programming-club-diu.png",
    logoWide: true,
    location: "Dhaka, Bangladesh",
    startDate: "2023-03-01",
    endDate: "2023-12-15",
    summary:
      "Organized programming contests, skill-sharing workshops, and mentorship sessions for junior developers building dynamic web applications.",
    highlights: [
      "Mentored students on full-stack fundamentals, form-driven backend systems, and practical deployment troubleshooting.",
    ],
    stack: ["Mentorship", "Web Development", "Deployment"],
  },
];
