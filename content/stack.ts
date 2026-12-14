import type { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  {
    id: "ai-automation",
    category: "AI & Automation Integrations",
    description:
      "LLM APIs, agentic pipelines, structured extraction, and business workflow orchestration.",
    skills: [
      { name: "OpenAI API", logo: "https://cdn.simpleicons.org/openai/10A37F", level: "Core" },
      { name: "Google Gemini", logo: "https://cdn.simpleicons.org/googlegemini/8E75B2", level: "Core" },
      { name: "Anthropic Claude", logo: "https://cdn.simpleicons.org/anthropic/D97757", level: "Core" },
      { name: "n8n Workflows", logo: "https://cdn.simpleicons.org/n8n/EA4B71", level: "Core" },
      { name: "LangChain & RAG", logo: "https://cdn.simpleicons.org/langchain/1C3C3C", level: "Production" },
      { name: "FastAPI (Python ML)", logo: "https://cdn.simpleicons.org/fastapi/009688", level: "Core" },
      { name: "Multilingual Voice AI / WebRTC", level: "Core" },
      { name: "MCP & Tool Calling", level: "Core" },
      { name: "Python Automation", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", level: "Production" },
    ],
  },
  {
    id: "full-stack",
    category: "Full-Stack & Frontend",
    description:
      "Modern TypeScript, React, Next.js, and Vue interfaces paired with fast, maintainable APIs.",
    skills: [
      { name: "Next.js", logo: "https://cdn.simpleicons.org/nextdotjs/000000", level: "Core" },
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", level: "Core" },
      { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", level: "Core" },
      { name: "JavaScript (ES2022+)", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", level: "Core" },
      { name: "Vue.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg", level: "Core" },
      { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", level: "Core" },
      { name: "Alpine.js", logo: "https://cdn.simpleicons.org/alpinedotjs/8BC0D0", level: "Production" },
      { name: "Node.js & Express", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", level: "Core" },
      { name: "tRPC & Prisma", logo: "https://cdn.simpleicons.org/prisma/2D3748", level: "Core" },
      { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", level: "Production" },
    ],
  },
  {
    id: "lampp-php",
    category: "LAMPP Stack & PHP Ecosystem",
    description:
      "Battle-tested server-side engineering with Linux, Apache, PHP, Laravel, Blade, and WordPress.",
    skills: [
      { name: "PHP 8+", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg", level: "Core" },
      { name: "Laravel", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg", level: "Core" },
      { name: "Apache HTTP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apache/apache-original.svg", level: "Core" },
      { name: "Linux (Ubuntu/Debian)", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg", level: "Core" },
      { name: "WordPress", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg", level: "Core" },
      { name: "WooCommerce", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/woocommerce/woocommerce-original.svg", level: "Core" },
      { name: "Elementor Pro", logo: "https://cdn.simpleicons.org/elementor/92003B", level: "Core" },
      { name: "Composer & Blade", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/composer/composer-original.svg", level: "Core" },
    ],
  },
  {
    id: "databases",
    category: "MySQL & Data Engineering",
    description:
      "Relational schema design, indexing strategies, transactional integrity, and caching layers.",
    skills: [
      { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", level: "Core" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", level: "Production" },
      { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", level: "Production" },
      { name: "Redis", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg", level: "Production" },
      { name: "SQLite", logo: "https://cdn.simpleicons.org/sqlite/003B57", level: "Production" },
      { name: "Query & Index Tuning", level: "Core" },
    ],
  },
  {
    id: "cloud-devops",
    category: "Cloud, DevOps & Security",
    description:
      "Production deployments, edge caching, web security auditing, and zero-downtime delivery.",
    skills: [
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", level: "Core" },
      { name: "Nginx", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg", level: "Core" },
      { name: "Cloudflare WAF/CDN", logo: "https://cdn.simpleicons.org/cloudflare/F38020", level: "Core" },
      { name: "GitHub Actions CI/CD", logo: "https://cdn.simpleicons.org/githubactions/2088FF", level: "Core" },
      { name: "Vercel", logo: "https://cdn.simpleicons.org/vercel/000000", level: "Core" },
      { name: "Turborepo & Coolify", logo: "https://cdn.simpleicons.org/turborepo/EF4444", level: "Production" },
      { name: "AWS / Cloud VPS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg", level: "Production" },
      { name: "DevSecOps & RBAC", level: "Core" },
      { name: "DNS / SPF / DKIM / DMARC", level: "Core" },
    ],
  },
  {
    id: "tooling",
    category: "Architecture & Workflow",
    description:
      "Day-to-day engineering tools for testing, debugging, documentation, and team delivery.",
    skills: [
      { name: "Git & GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", level: "Core" },
      { name: "Postman", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg", level: "Core" },
      { name: "VS Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", level: "Core" },
      { name: "REST & Webhook APIs", logo: "https://cdn.simpleicons.org/fastapi/009688", level: "Core" },
      { name: "Mailchimp & SMTP", logo: "https://cdn.simpleicons.org/mailchimp/FFE01B", level: "Production" },
      { name: "SEO & Core Web Vitals", level: "Core" },
    ],
  },
];
