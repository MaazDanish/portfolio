export const featuredProjects = [
  {
    id: "hrms",
    title: "HRMS — Human Resource Management",
    category: "Payroll & HRMS",
    badge: "PAYROLL",
    badgeType: "get",
    featured: true,
    oneLineProblem:
      "Manual shift, attendance, and payroll calculations caused slow API responses and bottlenecks across enterprise teams.",
    role: "Lead Backend Developer — Schema Design, APIs & Cron Automation",
    measurableResult: "API response times cut from minutes to seconds; 6,000+ users served",
    stack: ["Node.js", "TypeScript", "Express.js", "MS SQL Server", "Sequelize", "JWT / RBAC", "Cron Jobs"],
    caseStudy: {
      problem:
        "Enterprise HR teams needed to process complex day/night shifts, multiple daily punches, overtime, and leave approvals for thousands of employees without manual spreadsheet intervention or slow reporting endpoints.",
      role:
        "Designed the relational schema, built RESTful APIs in Node.js/TypeScript, implemented multi-level approval workflows, and authored automated Cron-based payroll jobs.",
      architecture: {
        caption: "Client → Express.js API Gateway (JWT/RBAC) → Service Layer → MS SQL Server + Cron Worker",
        placeholderLabel: "Architecture Diagram Placeholder (HRMS Backend & Payroll Pipeline)"
      },
      challenge:
        "Heavy attendance aggregation queries and unindexed joins were taking minutes to resolve under concurrent load.",
      solution:
        "Redesigned MS SQL Server indexing, refactored complex stored procedures and Sequelize queries, and offloaded batch payroll runs to scheduled Cron jobs.",
      results: [
        "Reduced API response times from minutes to seconds under concurrent load.",
        "Automated shift, leave, overtime, and salary calculations across day/night shifts.",
        "Secured all endpoints with JWT authentication and role-based access control (RBAC)."
      ],
      techStack: ["Node.js", "TypeScript", "Express.js", "MS SQL Server", "Sequelize", "JWT / RBAC", "Cron Jobs"]
    }
  },
  {
    id: "nk-erp",
    title: "NK ERP — Enterprise Resource Planning",
    category: "ERP & Inventory",
    badge: "ERP",
    badgeType: "get",
    featured: true,
    oneLineProblem:
      "Disconnected order, pricing, and dispatch workflows created stock discrepancies across the order lifecycle.",
    role: "Backend Developer — Core ERP Modules & PostgreSQL Optimization",
    measurableResult: "Unified PO, SO, inventory, and dispatch in a single transactional backend",
    stack: ["Node.js", "TypeScript", "Express.js", "PostgreSQL", "Sequelize", "REST APIs"],
    caseStudy: {
      problem:
        "Managing purchase orders, sales orders, HSN/SKU catalogs, and dispatch tracking across separate tools led to data drift and slow order fulfillment.",
      role:
        "Built the backend modules for purchase orders, sales orders, customer pricing, HSN/SKU management, inventory, and dispatch.",
      architecture: {
        caption: "Client → Express.js REST API → Transactional Order & Inventory Services → PostgreSQL",
        placeholderLabel: "Architecture Diagram Placeholder (ERP Order & Inventory Lifecycle)"
      },
      challenge:
        "Concurrent order updates risked race conditions on available stock balances and pricing rules.",
      solution:
        "Wrapped order-to-dispatch state transitions in PostgreSQL transactions with row-level locking and indexed lookup tables.",
      results: [
        "Unified purchase orders, sales orders, inventory, and delivery tracking in one API.",
        "Eliminated stock drift during concurrent order processing via database transactions.",
        "Improved query throughput with targeted PostgreSQL indexing."
      ],
      techStack: ["Node.js", "TypeScript", "Express.js", "PostgreSQL", "Sequelize", "REST APIs"]
    }
  },
  {
    id: "medaid",
    title: "MedAid — Medical Health Help Platform",
    category: "Healthcare",
    badge: "HEALTHCARE",
    badgeType: "post",
    featured: true,
    oneLineProblem:
      "Patients and healthcare professionals needed secure, real-time care coordination across chat, voice, and video.",
    role: "Backend Developer — Real-Time Services, Auth & Notifications",
    measurableResult: "Real-time chat, audio/video calling & push notifications in production",
    stack: ["Node.js", "TypeScript", "Express.js", "MongoDB", "Mongoose", "OAuth 2.0", "Firebase"],
    caseStudy: {
      problem:
        "Care coordination required low-latency communication between patients and professionals with strict access control and reliable notifications.",
      role:
        "Architected backend services for real-time chat, voice/video calling signaling, OAuth 2.0 authentication, and Firebase Cloud Messaging.",
      architecture: {
        caption: "Mobile/Web Client → Node.js/TypeScript API + Real-Time Signaling → MongoDB + Firebase FCM",
        placeholderLabel: "Architecture Diagram Placeholder (MedAid Real-Time Care Coordination)"
      },
      challenge:
        "Ensuring reliable notification delivery and session security across asynchronous chat and live call states.",
      solution:
        "Integrated Firebase Cloud Messaging with reusable notification middleware and enforced OAuth 2.0 + RBAC guards on all care endpoints.",
      results: [
        "Delivered real-time chat, voice, and video calling backend workflows.",
        "Secured patient-provider interactions with OAuth 2.0 and role-based access control.",
        "Standardized push notification delivery via Firebase."
      ],
      techStack: ["Node.js", "TypeScript", "Express.js", "MongoDB", "Mongoose", "OAuth 2.0", "Firebase"]
    }
  }
];

export const compactProjects = [
  {
    id: "inventory",
    title: "Inventory Management System",
    category: "ERP & Inventory",
    badge: "INVENTORY",
    badgeType: "post",
    description:
      "Inventory and stock tracking across items, locations, and available quantities, integrated with sales and order-processing workflows.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Sequelize"],
    caseStudy: {
      problem: "Multi-location stock levels needed real-time accuracy across sales and order-processing workflows.",
      role: "Backend Developer — Inventory & Stock Ledger APIs",
      architecture: {
        caption: "Order Service → Stock Ledger API → PostgreSQL",
        placeholderLabel: "Architecture Diagram Placeholder (Inventory Ledger)"
      },
      challenge: "Keeping stock balances accurate under concurrent order allocations.",
      solution: "Implemented transactional stock reservations and indexed location queries in PostgreSQL.",
      results: ["Real-time stock visibility across locations.", "Seamless integration with order-processing APIs."],
      techStack: ["Node.js", "TypeScript", "PostgreSQL", "Sequelize"]
    }
  },
  {
    id: "idex",
    title: "Discount Price Management",
    category: "SaaS & Apps",
    badge: "PRICING",
    badgeType: "get",
    description:
      "Pricing and discount management system covering product pricing, discount configuration, and multi-step approval workflows.",
    stack: ["Node.js", "TypeScript", "Express.js", "REST APIs"],
    caseStudy: {
      problem: "Complex discount rules and multi-step approvals needed centralized validation.",
      role: "Backend Developer — Pricing Engine & Approval Workflows",
      architecture: {
        caption: "Client → Express.js Pricing Rules Engine → Approval State Machine",
        placeholderLabel: "Architecture Diagram Placeholder (Pricing & Approvals)"
      },
      challenge: "Enforcing hierarchical approval rules without duplicating business logic.",
      solution: "Built a configurable validation pipeline and state-driven approval endpoints.",
      results: ["Consistent discount enforcement across product catalogs.", "Auditable multi-step approval trail."],
      techStack: ["Node.js", "TypeScript", "Express.js", "REST APIs"]
    }
  },
  {
    id: "webpm",
    title: "WebPM — Project Management System",
    category: "SaaS & Apps",
    badge: "PRODUCTIVITY",
    badgeType: "post",
    description:
      "Backend APIs for a project and task management platform: assignments, statuses, priorities, deadlines, and KPI tracking.",
    stack: ["Node.js", "TypeScript", "MongoDB", "Mongoose", "REST APIs"],
    caseStudy: {
      problem: "Teams needed structured task tracking, deadline monitoring, and KPI visibility.",
      role: "Backend Developer — Task & KPI APIs",
      architecture: {
        caption: "Client → Node.js/TypeScript API → MongoDB (Mongoose)",
        placeholderLabel: "Architecture Diagram Placeholder (WebPM)"
      },
      challenge: "Aggregating task statuses and deadlines into fast KPI summaries.",
      solution: "Designed indexed MongoDB schemas and aggregation pipelines for team KPIs.",
      results: ["Centralized task, priority, and deadline management.", "Real-time team productivity KPIs."],
      techStack: ["Node.js", "TypeScript", "MongoDB", "Mongoose", "REST APIs"]
    }
  },
  {
    id: "sils",
    title: "SILS — Construction Management",
    category: "SaaS & Apps",
    badge: "PLATFORM",
    badgeType: "get",
    description:
      "Backend for a construction and site management platform: APIs and data models for projects, sites, users, and operational data.",
    stack: ["Node.js", "TypeScript", "MongoDB", "Mongoose"],
    caseStudy: {
      problem: "Field and office teams needed a unified backend for site operations and project tracking.",
      role: "Backend Developer — Data Modeling & Operational APIs",
      architecture: {
        caption: "Web/Mobile Clients → Node.js API → MongoDB",
        placeholderLabel: "Architecture Diagram Placeholder (SILS)"
      },
      challenge: "Modeling nested site, project, and user permissions cleanly.",
      solution: "Created modular Mongoose schemas and role-scoped API endpoints.",
      results: ["Streamlined daily site operations.", "Consistent data access across field and office roles."],
      techStack: ["Node.js", "TypeScript", "MongoDB", "Mongoose"]
    }
  },
  {
    id: "photograph",
    title: "PhotoGraph — Digital Diary",
    category: "SaaS & Apps",
    badge: "SAAS",
    badgeType: "post",
    description:
      "Backend for a digital diary and management platform built for photographers: customers, projects, and reusable schema-driven services.",
    stack: ["Node.js", "TypeScript", "MongoDB", "Mongoose"],
    caseStudy: {
      problem: "Photographers needed a structured way to manage client bookings, projects, and digital records.",
      role: "Backend Developer — Schema-Driven Services",
      architecture: {
        caption: "Client → Node.js/TypeScript Services → MongoDB",
        placeholderLabel: "Architecture Diagram Placeholder (PhotoGraph)"
      },
      challenge: "Supporting flexible project records while keeping APIs predictable.",
      solution: "Built reusable schema-driven CRUD and search services in TypeScript.",
      results: ["Fast onboarding of new record types.", "Clean separation of customer and project data."],
      techStack: ["Node.js", "TypeScript", "MongoDB", "Mongoose"]
    }
  },
  {
    id: "globalsindhi",
    title: "Global Sindhi — Community Platform",
    category: "SaaS & Apps",
    badge: "COMMUNITY",
    badgeType: "get",
    description:
      "Backend for a community platform and website: user management, authentication, community content, and notification workflows.",
    stack: ["Node.js", "TypeScript", "MongoDB", "Firebase"],
    caseStudy: {
      problem: "A growing community needed secure user management, content feeds, and timely notifications.",
      role: "Backend Developer — Auth, Content & Notifications",
      architecture: {
        caption: "Web/App → Node.js API → MongoDB + Firebase",
        placeholderLabel: "Architecture Diagram Placeholder (Community Platform)"
      },
      challenge: "Coordinating user authentication and push notifications reliably.",
      solution: "Integrated Firebase notifications with MongoDB-backed user and content services.",
      results: ["Reliable community engagement workflows.", "Secure user authentication and content moderation."],
      techStack: ["Node.js", "TypeScript", "MongoDB", "Firebase"]
    }
  },
  {
    id: "compound-research",
    title: "Compound Research Platform",
    category: "Freelance & Open Source",
    badge: "RESEARCH",
    badgeType: "post",
    description:
      "Subscription-based MERN platform for premium users to search, filter, and analyze chemical compound data — with an AI chatbot and configurable dashboards.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "OAuth 2.0", "JWT / RBAC"],
    caseStudy: {
      problem: "Researchers needed a fast, subscription-gated way to query chemical compounds and customize analytics views.",
      role: "Freelance Full Stack Developer — End-to-End MERN & AI Chatbot",
      architecture: {
        caption: "React.js Dashboard → Express.js API (OAuth/JWT) → MongoDB + AI Chatbot Service",
        placeholderLabel: "Architecture Diagram Placeholder (Compound Research Platform)"
      },
      challenge: "Combining conversational AI queries with strict subscription-tier access control.",
      solution: "Built OAuth/JWT + RBAC middleware and integrated an AI chatbot with configurable dashboard columns.",
      results: [
        "Delivered subscription-gated research platform with AI-assisted querying.",
        "Built configurable analytics dashboards and activity tracking."
      ],
      techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "OAuth 2.0", "JWT / RBAC"]
    }
  }
];

export const allProjects = [...featuredProjects, ...compactProjects];

export const openSourceRepos = [
  { title: "BudgetBuddy — expense tracking app", url: "https://github.com/MaazDanish/BudgetBuddy" },
  { title: "NexChat — real-time chat app", url: "https://github.com/MaazDanish/NexChat" },
  { title: "EMA — Spring Boot · React · MySQL", url: "https://github.com/MaazDanish/InternshipProjectEMA" },
  { title: "SMA — Student Management App", url: "https://github.com/MaazDanish/InternshipProjectSMA" },
  { title: "View all 40 repositories", url: "https://github.com/MaazDanish" }
];

export const experienceProjects = {
  chemcompound: {
    id: "chemcompound",
    title: "intellectChem",
    type: "Subscription-Based SaaS Platform",
    featured: true,
    location: "Bareilly, Uttar Pradesh, India",
    role: "Full Stack Developer",
    overview:
      "A chemical compound management and research platform that allows authenticated users to store, search, filter, manage, and analyze chemical compound data.",
    technologies: ["Node.js", "TypeScript", "Express.js", "React", "MongoDB"],
    contributions: [
      "Developed the full-stack application using Node.js, TypeScript, Express.js, React, and MongoDB.",
      "Implemented OAuth and JWT-based authentication.",
      "Developed bulk data upload functionality and bulk editing/deletion operations through data listings.",
      "Developed advanced search and dynamic filtering functionality.",
      "Implemented configurable table columns, allowing users to choose visible columns, change their ordering, and select filtering fields.",
      "Developed data visualization and analytical chart functionality, plus Excel and PDF data exports."
    ],
    technicalFocus: [
      "SaaS application development",
      "Dynamic data management",
      "Bulk database operations",
      "Configurable data tables",
      "Search and filtering",
      "Analytics and reporting",
      "Authentication and authorization"
    ]
  },
  "naba-asqa": {
    id: "naba-asqa",
    title: "Naba Asqa Iron Handicrafts",
    type: "Industrial Business Website",
    role: "Frontend Developer",
    overview:
      "Developed a React-based business website showcasing industrial products, product pricing, company information, about-us details, and contact information.",
    technologies: ["React", "JavaScript", "HTML", "CSS"],
    contributions: [
      "Built responsive product showcase pages with pricing and company information.",
      "Implemented about-us and contact sections tailored for an industrial client."
    ]
  },
  "heena-engineering": {
    id: "heena-engineering",
    title: "Heena Engineering Works",
    type: "Industrial Business Website",
    role: "Frontend Developer",
    overview:
      "Developed a product showcase website for an industrial engineering business, including product listings, pricing, business details, and contact sections.",
    technologies: ["React", "JavaScript", "HTML", "CSS"],
    contributions: [
      "Built product listing and pricing views for industrial engineering offerings.",
      "Implemented business details and contact sections."
    ]
  },
  ema: {
    id: "ema",
    title: "Employee Management Application",
    type: "Team Project · Skill-Lync",
    role: "Full Stack Developer Intern (Collaborative)",
    overview:
      "Collaborative full-stack employee management application built with a development team during the Skill-Lync internship.",
    technologies: ["Java", "Spring Boot", "React", "MySQL", "HTML", "CSS", "Bootstrap"],
    contributions: [
      "Collaborated with the team on Java Spring Boot backend workflows and MySQL database operations.",
      "Developed React frontend components and integrated them with REST APIs."
    ]
  },
  sma: {
    id: "sma",
    title: "Student Management Application",
    type: "Team Project · Skill-Lync",
    role: "Full Stack Developer Intern (Collaborative)",
    overview:
      "Collaborative full-stack student management application built with a development team during the Skill-Lync internship.",
    technologies: ["Java", "Spring Boot", "React", "MySQL", "HTML", "CSS", "Bootstrap"],
    contributions: [
      "Contributed to team-based full-stack development across React UI, REST API integration, and MySQL."
    ]
  },
  "webanix-hrms": {
    id: "webanix-hrms",
    title: "HRMS — Human Resource Management System",
    type: "Enterprise Platform",
    featured: true,
    role: "Software Developer (Backend-Focused Full Stack)",
    overview:
      "Enterprise Human Resources and Payroll platform handling end-to-end employee lifecycle, attendance, policy-driven leave, and statutory payroll.",
    technologies: ["Node.js", "TypeScript", "Express.js", "MS SQL Server", "Cron Jobs", "REST APIs"],
    productModules: [
      "Employee onboarding and lifecycle management",
      "Attendance management and attendance processing",
      "Dynamic leave policies, comp-off, outdoor duty, and regularization",
      "Shift management and dynamic week-off configurations",
      "Payroll, salary calculations, salary adjustments, and appraisal workflows",
      "Final settlement (F&F), payslips, Form 16, and statutory configurations"
    ],
    contributions: [
      "Implemented complex business logic and dynamic policy-driven backend workflows.",
      "Designed database structures, wrote stored procedures, and optimized slow SQL queries.",
      "Developed scheduled background jobs and cron-based processes for payroll, attendance, and leave management."
    ]
  },
  "webanix-medaid": {
    id: "webanix-medaid",
    title: "MedAid",
    type: "Medical Assistance & Emergency Services",
    role: "Software Developer",
    overview:
      "Medical assistance and emergency services platform requiring real-time communication and reliable notification delivery.",
    technologies: ["Node.js", "TypeScript", "Express.js", "REST APIs"],
    contributions: [
      "Worked on real-time services.",
      "Contributed to notification handling.",
      "Developed reusable/shared notification middleware."
    ]
  },
  "webanix-webpm": {
    id: "webanix-webpm",
    title: "WebPM",
    type: "Project & Performance Management",
    role: "Software Developer",
    overview:
      "Project and performance management platform covering task management, project management, and KPI workflows.",
    technologies: ["Node.js", "TypeScript", "REST APIs"],
    contributions: [
      "Contributed to backend APIs and workflows for task, project, and KPI management."
    ]
  },
  "webanix-sils": {
    id: "webanix-sils",
    title: "SILS",
    type: "Construction Asset & Ticket Management",
    role: "Software Developer",
    overview:
      "Construction asset and ticket management platform for tracking operational assets and support tickets.",
    technologies: ["Node.js", "TypeScript", "REST APIs"],
    contributions: [
      "Contributed to backend APIs and data workflows for construction asset and ticket management."
    ]
  },
  "webanix-salon-diary": {
    id: "webanix-salon-diary",
    title: "Salon Photography Digital Diary",
    type: "Digital Diary & Auth Integrations",
    role: "Software Developer",
    overview:
      "Application involving multi-provider third-party authentication integrations and push notification functionality.",
    technologies: ["Node.js", "TypeScript", "Firebase", "OAuth 2.0"],
    contributions: [
      "Integrated Firebase push notifications.",
      "Implemented third-party authentication flows including Google, Facebook, LinkedIn, Instagram, and GitHub."
    ]
  },
  "webanix-erp": {
    id: "webanix-erp",
    title: "ERP",
    type: "Enterprise Resource Planning",
    role: "Software Developer",
    overview:
      "Enterprise Resource Planning platform. Detailed functionality and individual contributions will be added soon.",
    technologies: ["Node.js", "TypeScript", "REST APIs"],
    contributions: []
  },
  "webanix-erp-discounts": {
    id: "webanix-erp-discounts",
    title: "Discount Approvals for ERP",
    type: "ERP Discount & Special-Price Approvals",
    role: "Software Developer",
    overview:
      "ERP discount and special-price approval workflow module. Detailed functionality and individual contributions will be added soon.",
    technologies: ["Node.js", "TypeScript", "REST APIs"],
    contributions: []
  }
};
