export const profileData = {
  name: "Maaz Danish",
  title: "Full Stack Developer — MERN / SERN",
  location: "SAHARANPUR, UP, INDIA",
  availability: "AVAILABLE FOR OPPORTUNITIES",
  email: "dk599318@gmail.com",
  phone: "+91 98708 36125",
  github: "https://github.com/MaazDanish",
  linkedin: "https://www.linkedin.com/in/mohd-danish-2a2484207",
  bio: [
    "I'm a full stack developer with ~2 years of hands-on MERN experience, plus freelance work on SQL-based (SERN) systems. My focus is the layer most people don't see: API design, database indexing, authentication, and background jobs that keep systems reliable under real usage.",
    "At Webanix Pvt Solutions, I've shipped backend systems across nine production platforms — HRMS, ERP, healthcare, inventory, project management, and community platforms — serving 6,000+ users. That means designing REST APIs, database schemas, and authentication flows from scratch, then optimizing them under high concurrent load.",
    "Before that, I freelanced on a subscription research platform with an integrated AI chatbot and configurable analytics dashboards. I like problems where the data model matters as much as the UI."
  ],
  stats: {
    experienceYears: 2,
    usersServed: "6,000+",
    platformsShipped: 9,
    repositoriesCount: 40
  }
};

export const terminalSnippets = {
  "whoami.json": `{
  "name": "Maaz Danish",
  "role": "Full Stack Developer",
  "stack": ["MERN", "SERN", "TypeScript"],
  "experience_years": 2,
  "users_served": "6000+",
  "status": "200 OK · open to work"
}`,
  "stack.sh": `#!/bin/bash
echo "Core Stack:"
echo "• Node.js / TypeScript / Express.js"
echo "• React.js / JavaScript (ES6+)"
echo "• MS SQL Server / PostgreSQL / MongoDB"
echo "• REST APIs / JWT / OAuth 2.0 / RBAC"`
};

export const skillCategories = [
  {
    category: "RUNTIME & LANGUAGE",
    skills: [
      { name: "Node.js", level: "Advanced", percent: 88, type: "advanced" },
      { name: "TypeScript", level: "Advanced", percent: 85, type: "advanced" },
      { name: "JavaScript (ES6+)", level: "Advanced", percent: 90, type: "advanced" },
      { name: "Java", level: "Basic", percent: 40, type: "basic" }
    ]
  },
  {
    category: "FRAMEWORKS",
    skills: [
      { name: "Express.js", level: "Advanced", percent: 88, type: "advanced" },
      { name: "React.js", level: "Intermediate", percent: 75, type: "intermediate" }
    ]
  },
  {
    category: "DATA LAYER",
    skills: [
      { name: "MS SQL Server", level: "Advanced", percent: 85, type: "advanced" },
      { name: "PostgreSQL", level: "Advanced", percent: 85, type: "advanced" },
      { name: "MongoDB", level: "Intermediate", percent: 78, type: "intermediate" },
      { name: "MySQL / Sequelize / Mongoose", level: "Intermediate", percent: 78, type: "intermediate" }
    ]
  },
  {
    category: "CORE COMPETENCIES",
    skills: [
      { name: "REST API Design", level: "Advanced", percent: 92, type: "advanced" },
      { name: "JWT / OAuth 2.0 / RBAC", level: "Advanced", percent: 88, type: "advanced" },
      { name: "Microservices & Cron Automation", level: "Intermediate", percent: 76, type: "intermediate" }
    ]
  }
];

export const toolsAndPractices = [
  "Git / Bitbucket",
  "Postman",
  "PM2",
  "Firebase Auth",
  "Migrations & Transactions",
  "Stored Procedures"
];

export const experienceData = [
  {
    id: "exp-1",
    role: "Full Stack Developer",
    period: "Aug 2024 — Present",
    company: "Webanix Pvt Solutions",
    highlights: [
      "Cut API response times from minutes to seconds for enterprise HRMS and inventory systems serving 6,000+ users by redesigning SQL Server / PostgreSQL indexing and tuning complex queries.",
      "Built automated shift, leave, and overtime calculation logic in Node.js and TypeScript, with multi-level approval workflows and Cron-based background jobs.",
      "Secured enterprise REST APIs with JWT/OAuth 2.0 authentication and role-based access control (RBAC) across HRMS, healthcare, and inventory platforms.",
      "Built real-time chat, audio, and video calling backend services with MongoDB and Firebase Cloud Messaging for a healthcare platform.",
      "Built reusable middleware connecting SMS, Email, WhatsApp, and Firebase across five enterprise applications."
    ]
  },
  {
    id: "exp-2",
    role: "Freelance Full Stack Developer",
    period: "Jan 2024 — Aug 2024",
    company: "Self-Employed",
    highlights: [
      "Built a subscription-based chemical compound research platform (MERN) with OAuth/JWT auth and role-based access.",
      "Integrated an AI chatbot for conversational data queries, plus dashboards with configurable columns and activity tracking."
    ]
  }
];

export const professionalProjects = [
  {
    id: "hrms",
    title: "HRMS — Human Resource Management",
    category: "Payroll & HRMS",
    badge: "PAYROLL",
    badgeType: "get",
    description: "Enterprise HRMS covering employee management, attendance, shifts, leave, payroll, and salary processing. Built attendance logic for day/night shifts, multiple punches, overtime, and holidays, with automated Cron-based payroll processing.",
    stack: ["Node.js", "TypeScript", "Express.js", "MS SQL Server", "Sequelize"]
  },
  {
    id: "medaid",
    title: "MedAid — Medical Health Help Platform",
    category: "Healthcare",
    badge: "HEALTHCARE",
    badgeType: "post",
    description: "Backend for a medical assistance platform with real-time chat, voice, and video calling between users and healthcare professionals. Implemented OAuth authentication and push notifications for care coordination.",
    stack: ["Node.js", "TypeScript", "MongoDB", "Firebase"]
  },
  {
    id: "nkinstruments",
    title: "NK Instruments — ERP Solution",
    category: "ERP & Inventory",
    badge: "ERP",
    badgeType: "get",
    description: "Backend modules for a full ERP system: purchase orders, sales orders, inventory, dispatch, and delivery, plus customers, pricing, HSN, and SKU management across the order lifecycle.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Sequelize"]
  },
  {
    id: "inventory",
    title: "Inventory Management System",
    category: "ERP & Inventory",
    badge: "INVENTORY",
    badgeType: "post",
    description: "Inventory and stock tracking across items, locations, and available quantities, integrated with sales and order-processing workflows to keep stock balances accurate in real time.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Sequelize"]
  },
  {
    id: "idex",
    title: "Discount Price Management — Idex",
    category: "SaaS & Apps",
    badge: "PRICING",
    badgeType: "get",
    description: "Pricing and discount management system covering product pricing, discount configuration, and multi-step approval workflows with business validations.",
    stack: ["Node.js", "TypeScript", "REST APIs"]
  },
  {
    id: "webpm",
    title: "WebPM — Project Management System",
    category: "SaaS & Apps",
    badge: "PRODUCTIVITY",
    badgeType: "post",
    description: "Backend APIs for a project and task management platform: assignments, statuses, priorities, deadlines, and KPI features for tracking team productivity.",
    stack: ["Node.js", "TypeScript", "MongoDB", "Mongoose"]
  },
  {
    id: "sils",
    title: "SILS — Construction Management System",
    category: "SaaS & Apps",
    badge: "PLATFORM",
    badgeType: "get",
    description: "Backend for a construction and site management platform: APIs and data models for projects, sites, users, and day-to-day operational data.",
    stack: ["Node.js", "TypeScript", "MongoDB", "Mongoose"]
  },
  {
    id: "photograph",
    title: "PhotoGraph — Digital Diary for Photographers",
    category: "SaaS & Apps",
    badge: "SAAS",
    badgeType: "post",
    description: "Backend for a digital diary and management platform built for photographers: APIs for customers, projects, and digital records, with reusable schema-driven services.",
    stack: ["Node.js", "TypeScript", "MongoDB", "Mongoose"]
  },
  {
    id: "globalsindhi",
    title: "Global Sindhi — Community Platform",
    category: "SaaS & Apps",
    badge: "COMMUNITY",
    badgeType: "get",
    description: "Backend for a community platform and website: user management, authentication, community content, and notification workflows.",
    stack: ["Node.js", "TypeScript", "MongoDB", "Firebase"]
  }
];

export const freelanceProjects = [
  {
    id: "compound-research",
    title: "Compound Research Platform",
    category: "Freelance & Open Source",
    badge: "RESEARCH",
    badgeType: "post",
    description: "Subscription-based MERN platform for premium users to search, filter, and analyze chemical compound data — with an integrated AI chatbot for conversational queries and configurable dashboards.",
    stack: ["MongoDB", "Express", "React", "Node.js"]
  }
];

export const openSourceRepos = [
  { title: "BudgetBuddy — expense tracking app", url: "https://github.com/MaazDanish/BudgetBuddy" },
  { title: "NexChat — real-time chat app", url: "https://github.com/MaazDanish/NexChat" },
  { title: "EMA — Spring Boot · React · MySQL", url: "https://github.com/MaazDanish/InternshipProjectEMA" },
  { title: "SMA — Student Management App", url: "https://github.com/MaazDanish/InternshipProjectSMA" },
  { title: "View all 40 repositories", url: "https://github.com/MaazDanish" }
];
