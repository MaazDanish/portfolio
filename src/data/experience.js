export const profileData = {
  name: "Mohd. Danish",
  title: "Node.js Backend & Full Stack Developer — MERN / SERN",
  location: "SAHARANPUR, UP, INDIA",
  availability: "AVAILABLE FOR OPPORTUNITIES",
  email: import.meta.env.VITE_CONTACT_EMAIL || "",
  phone: import.meta.env.VITE_CONTACT_PHONE || "",
  whatsapp: import.meta.env.VITE_WHATSAPP_URL || "",
  github: "https://github.com/MaazDanish",
  linkedin: "https://www.linkedin.com/in/mohd-danish-2a2484207",
  resumeUrl: "/resume.pdf",
  bio: [
    "I'm a Node.js backend and full stack developer with 2+ years of hands-on MERN and SQL-based (SERN) experience. My focus is the layer most users don't see: API design, database indexing, authentication, and background jobs that keep systems reliable under real load.",
    "At Webanix Pvt Solutions, I've shipped backend systems across nine production platforms — HRMS, ERP, healthcare, inventory, project management, and community platforms — serving 6,000+ users.",
    "Before that, I freelanced on a subscription research platform with an integrated AI chatbot and configurable analytics dashboards. I enjoy problems where the data model matters as much as the UI."
  ],
  stats: [
    {
      id: "years",
      value: 2,
      suffix: "+",
      label: "Years Experience"
    },
    {
      id: "users",
      value: 6000,
      suffix: "+",
      label: "Users Served"
    },
    {
      id: "latency",
      isText: true,
      display: "Min → Sec",
      label: "API Response Time"
    }
  ]
};

export const terminalSnippets = {
  "whoami.json": `{
  "name": "Mohd. Danish",
  "role": "Node.js Backend Developer",
  "stack": ["MERN", "SERN", "TypeScript"],
  "experience_years": "2+",
  "users_served": "6,000+",
  "api_latency": "minutes -> seconds",
  "status": "200 OK · open to work"
}`,
  "stack.sh": `#!/bin/bash
echo "Core Stack:"
echo "• Node.js / TypeScript / Express.js"
echo "• MS SQL Server / PostgreSQL / MongoDB"
echo "• REST APIs / JWT / OAuth 2.0 / RBAC"
echo "• Cron Jobs / Firebase / Sequelize"`
};

// Skill chip names match tech tags in src/data/projects.js
export const skillGroups = [
  {
    id: "backend",
    label: "Backend",
    chips: ["Node.js", "TypeScript", "Express.js", "REST APIs", "React.js"]
  },
  {
    id: "databases",
    label: "Databases",
    chips: ["MS SQL Server", "PostgreSQL", "MongoDB", "Sequelize", "Mongoose"]
  },
  {
    id: "security",
    label: "Security & Auth",
    chips: ["JWT / RBAC", "OAuth 2.0"]
  },
  {
    id: "integrations",
    label: "Integrations",
    chips: ["Firebase"]
  },
  {
    id: "tools",
    label: "Tools & Jobs",
    chips: ["Cron Jobs"]
  }
];

export const experienceData = [
  {
    id: "freelance",
    stageLabel: "STAGE 01 · FOUNDATION",
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    location: "India",
    period: "January 2024 – August 2024",
    isCurrent: false,
    responsibilities: [
      {
        group: "Independent & Client Delivery",
        items: [
          "Worked on independent and client-based application development.",
          "Developed full-stack applications using Node.js, TypeScript, React, and MongoDB.",
          "Designed backend APIs, database schemas, and frontend functionality.",
          "Developed business websites for industrial clients.",
          "Implemented data management, filtering, reporting, and application workflows."
        ]
      }
    ],
    technologies: [
      {
        group: "Core Stack",
        items: ["Node.js", "TypeScript", "Express.js", "React", "MongoDB", "JavaScript", "REST APIs"]
      }
    ],
    achievements: [],
    projectIds: ["chemcompound", "naba-asqa", "heena-engineering"]
  },
  {
    id: "skill-lync",
    stageLabel: "STAGE 02 · INTERNSHIP",
    role: "Full Stack Developer Intern",
    company: "Skill-Lync",
    location: "India",
    period: "2024 · 3 Months",
    isCurrent: false,
    responsibilities: [
      {
        group: "Team-Based Full Stack Development",
        items: [
          "Collaborated with a development team on full-stack application development.",
          "Worked with Java Spring Boot backend applications.",
          "Developed frontend functionality using React.",
          "Integrated frontend applications with REST APIs.",
          "Worked with MySQL database operations and contributed to application workflows."
        ]
      }
    ],
    technologies: [
      {
        group: "Core Stack",
        items: ["Java", "Spring Boot", "React", "MySQL", "HTML", "CSS", "Bootstrap"]
      }
    ],
    achievements: [],
    projectIds: ["ema", "sma"]
  },
  {
    id: "webanix",
    stageLabel: "STAGE 03 · CURRENT",
    role: "Software Developer — Backend-Focused Full Stack",
    company: "Webanix Pvt Solutions",
    location: "Udaipur, India",
    period: "August 2024 – Present",
    isCurrent: true,
    responsibilities: [
      {
        group: "Backend Engineering",
        items: [
          "Design and develop RESTful APIs using Node.js, TypeScript, and Express.js.",
          "Implement complex business logic and backend workflows.",
          "Develop reusable middleware, services, and shared utilities.",
          "Debug, refactor, and maintain existing backend applications."
        ]
      },
      {
        group: "Database Engineering",
        items: [
          "Design and maintain database structures across SQL Server, PostgreSQL, and MongoDB.",
          "Write and optimize complex SQL queries and develop stored procedures.",
          "Analyze slow database operations and improve execution performance."
        ]
      },
      {
        group: "Full Stack Development",
        items: [
          "Develop frontend functionality using React and integrate components with backend APIs.",
          "Work across application modules from database to UI and resolve frontend/backend bugs."
        ]
      },
      {
        group: "System Design & Ownership",
        items: [
          "Participate in application architecture and database design.",
          "Translate client requirements into technical solutions and take ownership of deliverables.",
          "Communicate with clients, coordinate with team members, and uphold code quality."
        ]
      }
    ],
    technologies: [
      {
        group: "Backend",
        items: ["Node.js", "TypeScript", "Express.js", "JavaScript"]
      },
      {
        group: "Frontend",
        items: ["React", "JavaScript", "HTML", "CSS"]
      },
      {
        group: "Databases",
        items: ["Microsoft SQL Server", "PostgreSQL", "MongoDB", "MySQL"]
      },
      {
        group: "Integrations & Engineering",
        items: ["REST APIs", "WebSockets", "JWT", "OAuth 2.0", "RBAC", "Firebase", "Cron Jobs", "Database Optimization"]
      }
    ],
    achievements: [
      {
        id: "sql-opt",
        metric: "2–3 MIN → 240 MS",
        title: "SQL Query Optimization",
        description:
          "Optimized slow SQL queries, reducing execution time from approximately 120–180 seconds to 240 milliseconds."
      },
      {
        id: "api-opt",
        metric: "SEVERAL MIN → 1–2 SEC",
        title: "API Performance Optimization",
        description:
          "Improved backend API performance through database query optimization, code improvements, and more efficient data processing."
      },
      {
        id: "refactor",
        metric: "RELIABILITY",
        title: "Code Refactoring & Bug Resolution",
        description:
          "Improved existing application modules by identifying and resolving bugs, refactoring inefficient code, and improving maintainability."
      },
      {
        id: "automation",
        metric: "CRON AUTOMATION",
        title: "Enterprise Workflow Automation",
        description:
          "Developed scheduled background jobs and cron-based processes for HRMS operations, including payroll, attendance, and leave management."
      }
    ],
    projectIds: [
      "webanix-hrms",
      "webanix-medaid",
      "webanix-webpm",
      "webanix-sils",
      "webanix-salon-diary",
      "webanix-erp",
      "webanix-erp-discounts"
    ]
  }
];

export const awardsData = [
  {
    id: "award-1",
    title: "Best Project of the Year",
    year: "2025 (HRMS Project)",
    org: "Webanix Solutions"
  },
  {
    id: "award-2",
    title: "Employee of the Month",
    year: "March 2025",
    org: "Webanix Solutions"
  }
];

export const performanceWins = [
  {
    id: "win-1",
    metric: "API Response Time",
    before: "Minutes",
    after: "Seconds",
    context: "Enterprise HRMS & inventory endpoints serving 6,000+ users via SQL Server / PostgreSQL indexing and query tuning."
  },
  {
    id: "win-2",
    metric: "Payroll & Shift Processing",
    before: "Manual",
    after: "Automated (Cron)",
    context: "Day/night shifts, multiple punches, overtime, and salary runs automated with Node.js & TypeScript background jobs."
  },
  {
    id: "win-3",
    metric: "Notification Delivery",
    before: "Per-app logic",
    after: "Shared Middleware",
    context: "Reusable SMS, Email, WhatsApp, and Firebase middleware deployed across 5 enterprise applications."
  },
  {
    id: "win-4",
    metric: "Query Throughput / P95",
    before: "TODO",
    after: "TODO",
    context: "TODO: Add exact P95 latency benchmark when APM metrics are exported."
  }
];

export const howIWork = [
  {
    id: "api-design",
    title: "API Design",
    description: "Predictable REST contracts, strict input validation, consistent error envelopes, and clean service-layer separation."
  },
  {
    id: "indexing",
    title: "Database Indexing",
    description: "Composite indexes, execution-plan analysis, and transactional boundaries in SQL Server, PostgreSQL, and MongoDB."
  },
  {
    id: "auth",
    title: "Auth & RBAC",
    description: "Stateless JWT and OAuth 2.0 flows with granular role-based access control and least-privilege route guards."
  },
  {
    id: "jobs",
    title: "Background Jobs",
    description: "Idempotent Cron workers for heavy payroll, reporting, and notification pipelines so user-facing APIs stay fast."
  }
];

// Hidden until real client/manager testimonials are added
export const testimonials = [];
