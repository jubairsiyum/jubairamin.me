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
      "Progressed across Endow Corporation's Tech, Education, and Travel divisions, from early IT and web delivery to rejoining as Software Developer and earning promotion to Tech Lead.",
    progression: [
      {
        role: "Tech Lead, Endow Tech",
        period: "Promoted • Present",
        badge: "Current",
        detail:
          "Led Laravel, Next.js, and AI architecture across 6 enterprise platforms; delivered Endow Connect (3.2× faster intake) and Endow Desk (45% faster ticket resolution, 100% SLA compliance).",
      },
      {
        role: "Software Developer, Endow Tech",
        period: "Rejoined • 2025",
        detail:
          "Built multi-branch Laravel APIs, normalized MySQL ledgers, RBAC middleware, and Vue.js dashboards for ERP, hospitality, and legal tech systems.",
      },
      {
        role: "IT Expert, Tech, Education & Travel",
        period: "Jan 2024 - Dec 2024",
        detail:
          "Shipped Endow Travel (PWA) and Endow Global Education using WordPress, custom PHP, and SEO while managing office IT infrastructure.",
      },
    ],
    highlights: [],
    stack: ["Laravel", "PHP", "Next.js", "Vue.js", "MySQL", "AI Automation", "DevSecOps"],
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
    endDate: "2025-05-31",
    summary:
      "Led backend web security auditing, threat research, and national digital safety instruction.",
    highlights: [
      "Hardened production PHP/web platforms through vulnerability audits and RBAC security reviews.",
      "Instructed technical courses on incident analysis, social media defense, and web threat awareness.",
    ],
    stack: ["Web Security", "Vulnerability Auditing", "PHP", "Linux"],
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
    endDate: "2024-01-31",
    summary:
      "Delivered high-speed dynamic websites for publishing, recruitment portals, and community events.",
    highlights: [
      "Engineered custom WordPress/PHP platforms with measurable Core Web Vitals and SEO gains.",
      "Collaborated with design and editorial teams to ship maintainable client publishing workflows.",
    ],
    stack: ["WordPress", "PHP", "MySQL", "JavaScript", "SEO"],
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
      "Directed technical operations for university AR/VR research, game jams, and national eSports events.",
    highlights: [
      "Maintained event web platforms and backend assets using PHP, WordPress, and custom tooling.",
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
    startDate: "2024-12-01",
    endDate: "2025-09-30",
    summary:
      "Promoted industry-academic collaboration under BASIS through national seminars, coding contests, and open-source advocacy.",
    highlights: [
      "Supported event platforms and technical logistics for national-level student technology programs.",
    ],
    stack: ["Industry Collaboration", "Open Source", "Event Tech"],
  },
  {
    id: "cpc-diu",
    company: "Computer and Programming Club, DIU",
    role: "Executive Member",
    type: "leadership",
    url: "https://cpc.daffodilvarsity.edu.bd/",
    logo: "/images/jobs/computer-and-programming-club-diu.png",
    logoWide: true,
    location: "Dhaka, Bangladesh",
    startDate: "2023-03-01",
    endDate: "2023-12-15",
    summary:
      "Organized programming contests, workshops, and full-stack mentorship sessions for junior developers.",
    highlights: [
      "Mentored students on dynamic web applications, form backends, and production deployment.",
    ],
    stack: ["Mentorship", "Web Development", "Deployment"],
  },
];
