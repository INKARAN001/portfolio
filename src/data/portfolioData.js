export const PROFILE = {
  name: 'Inkaran Kanagalingam',
  shortName: 'Inkaran',
  initials: 'IK',
  title: '3rd Year Computer Science Undergraduate',
  subtitle: 'Software Engineering • Full-Stack Development',
  motto: 'Finish What You Start.',
  availability: 'Seeking SE Internships (Frontend • Backend • DevOps • QA • BA)',
  location: 'Sri Lanka',
  university: 'SLIIT — Faculty of Computing',
  studentId: 'IT24102182',
  email: 'inkarankanagalingam@gmail.com',
  phone: '+94 77 085 2489',
  githubUsername: 'INKARAN001',
  githubUrl: 'https://github.com/INKARAN001',
  linkedinUrl: 'https://www.linkedin.com/in/inkaran-kanagalingam',
  avatarUrl: '/profile.jpg',
  bio: 'Third-year Computer Science undergraduate focused on practical Software Engineering across Frontend, Backend, DevOps, QA, and Business Analysis. Experienced in building full-stack web platforms with React, Tailwind CSS, Java, Spring Boot, MySQL, and MongoDB.',
};

export const HIGHLIGHTS = [
  {
    label: 'Academic Standing',
    value: 'Year 3, Sem 1',
    detail: 'BSc (Hons) in Computer Science — SLIIT',
  },
  {
    label: 'Internship Target',
    value: 'SE Roles',
    detail: 'Frontend, Backend, DevOps, QA & BA',
  },
  {
    label: 'Core Stack',
    value: 'React & Spring',
    detail: 'Java 17, Tailwind CSS, MySQL, MongoDB',
  },
  {
    label: 'Testing & Delivery',
    value: 'CI/CD',
    detail: 'xUnit, Selenium, JMeter & GitHub Actions',
  },
];

export const PROJECTS = [
  {
    id: 'a1-academy',
    tour: { src: '/projects/a1-academy/tour.mp4', poster: '/projects/a1-academy/tour-poster.webp' },
    gallery: [
      { src: '/projects/a1-academy/admin-dashboard.webp', caption: 'Admin dashboard' },
      { src: '/projects/a1-academy/home.webp', caption: 'Home page' },
      { src: '/projects/a1-academy/grade-report.webp', caption: 'Teacher grade report' },
      { src: '/projects/a1-academy/browse-classes.webp', caption: 'Students browsing and enrolling in classes' },
    ],
    title: 'A1 Academy — Online Learning & Tutoring Platform',
    category: 'Full-Stack Web',
    featured: true,
    year: '2026',
    role: 'Team project',
    tagline: 'Online learning platform with role-based access, Kafka events, and a full test and CI/CD pipeline deploying to Azure.',
    summary:
      'An online learning and tutoring platform for sharing course content, scheduling classes and keeping students engaged through gamification. Admin, Student and Teacher roles are enforced on the server, with teacher approval, account states and email OTP sign-up. Built by our team over four Agile sprints.',
    repoUrl: 'https://github.com/IT24101853-AkashD/A1-Academy',
    language: 'C# / React',
    techStack: [
      'React',
      'Vite',
      'ASP.NET Core 10 Web API',
      'PostgreSQL',
      'Apache Kafka',
      'Docker Compose',
      'xUnit',
      'Selenium',
      'JMeter',
      'GitHub Actions',
      'Azure',
    ],
    metrics: ['4 Agile sprints', 'CI/CD to Azure', '0% errors at 200 users'],
    highlights: [
      'Worked across four Agile sprints in rotating roles: QA, Developer, Business Analyst and DevOps.',
      'Wrote xUnit unit and integration tests for the ASP.NET Core API and Selenium end-to-end tests, and made CI block any build where tests fail.',
      'Cleared the SonarCloud quality gate by fixing more than 57 reliability and security findings, and removed secrets that had been committed to the repo.',
      'Connected the services to Kafka locally and to Azure Event Hubs in the cloud, and added health checks so deploys wait until the app is ready.',
      'Built features across the app: the teacher submissions panel, Excel report exports, live admin dashboard stats and a responsive mobile layout.',
      'Ran JMeter load tests at 50, 100 and 200 concurrent users with a 0% error rate.',
    ],
  },
  {
    id: 'gift-mart',
    tour: { src: '/projects/gift-mart/tour.mp4', poster: '/projects/gift-mart/tour-poster.webp' },
    gallery: [
      { src: '/projects/gift-mart/shop.webp', caption: 'Shop with filters' },
      { src: '/projects/gift-mart/product.webp', caption: 'Product page with reviews' },
      { src: '/projects/gift-mart/admin-dashboard.webp', caption: 'Admin dashboard' },
      { src: '/projects/gift-mart/dark-mode.webp', caption: 'Dark mode' },
      { src: '/projects/gift-mart/mobile.webp', caption: 'Mobile views' },
    ],
    title: 'Gift Mart — Full-Stack E-Commerce Platform',
    category: 'Full-Stack Web',
    featured: true,
    year: '2026',
    role: 'Team project',
    highlightsTitle: 'What we built',
    myPart: [
      'Built the React storefront pages: home page and category carousel, product details, cart with guest-cart support, wishlist, gift reminders and profile.',
      'Built the admin panel with inventory management, backed by Spring Boot admin, product and user APIs.',
      'Wrote the Spring Boot and MongoDB endpoints for sign-in, cart and wishlist, and the product seeding.',
      'Added dark mode and a mobile menu, fixed the broken UI and cleaned up the repository.',
    ],
    tagline: 'End-to-end online gift shopping platform with Stripe payments, Google Maps tracking, JWT auth, and PDF invoicing.',
    summary:
      'A decoupled full-stack e-commerce web application built for seamless browsing, cart & wishlist management, transparent checkout pricing, live delivery tracking, and complete admin inventory & order control.',
    repoUrl: 'https://github.com/INKARAN001/GIFT-MART',
    language: 'Java / React',
    techStack: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'Spring Boot 3.2',
      'MongoDB',
      'Spring Security (JWT)',
      'Stripe SDK',
      'Google Maps API',
      'jsPDF',
      'Render / Vercel',
    ],
    metrics: ['Stripe Checkout', 'Google Maps Tracking', 'PDF Invoices'],
    highlights: [
      'Engineered a responsive React 18 + Vite + Tailwind CSS storefront connected via Axios to a Spring Boot 3.2 & MongoDB REST backend.',
      'Implemented JWT authentication, email verification, password reset flows, and role-protected admin analytics & catalog management.',
      'Integrated Stripe Payment processing alongside dynamic Google Maps distance-based shipping calculation and downloadable jsPDF invoices.',
      'Configured automated event-reminder & order notifications via Gmail SMTP and cloud deployment readiness with Render (`render.yaml`) and Vercel.',
    ],
  },
  {
    id: 'nadchathra-mahal',
    tour: { src: '/projects/nadchathra-mahal/tour.mp4', poster: '/projects/nadchathra-mahal/tour-poster.webp' },
    gallery: [
      { src: '/projects/nadchathra-mahal/home.webp', caption: 'Home page' },
      { src: '/projects/nadchathra-mahal/venues.webp', caption: 'Venues' },
      { src: '/projects/nadchathra-mahal/booking.webp', caption: 'Booking: choose a hall and date' },
      { src: '/projects/nadchathra-mahal/admin-bookings.webp', caption: 'Admin bookings dashboard' },
    ],
    title: 'Nadchathra Mahal — Hall Booking System',
    category: 'Full-Stack Web',
    featured: true,
    year: '2026',
    role: 'Team project',
    highlightsTitle: 'What we built',
    myPart: [
      'Built the payment module: card payment pages, payment transactions and the customer requirements form.',
      'Built admin messaging (send, view and edit messages to customers) plus the admin dashboard, users and feedback pages.',
      'Built the public pages with Thymeleaf: home, halls, catering menu, events and contact.',
      'Fixed broken booking workflows, modernised the UI and removed outdated SQL scripts.',
    ],
    tagline: 'Multi-role venue & catering reservation platform built with Spring Boot, JPA/Hibernate, Thymeleaf, and MySQL.',
    summary:
      'A comprehensive hall management system covering customer multi-stage reservations, manager hall & catering inventory controls, and administrator approval, feedback moderation, and monitoring workflows.',
    repoUrl: 'https://github.com/INKARAN001/Nadchathra-Mahal',
    language: 'Java / Spring Boot',
    techStack: [
      'Java 17',
      'Spring Boot 3.2',
      'Spring MVC',
      'Spring Security',
      'Spring Data JPA',
      'MySQL 8.0',
      'Thymeleaf',
      'Maven',
      'Spring Boot Test',
    ],
    metrics: ['3-Role RBAC', 'MySQL + JPA', 'Approval & Refund Flow'],
    highlights: [
      'Designed clear business workflows across three user roles (User, Manager, Admin) secured with Spring Security and role-based access control.',
      'Implemented a multi-stage hall booking process with time-slot availability checks, food-item add-ons, pre-approval edits, and cancellation refunds.',
      'Built an admin operations suite for user verification, booking approvals, feedback moderation, messaging, login tracking, and system health monitoring.',
      'Structured relational persistence with Hibernate/Spring Data JPA, MySQL 8.0, and automated database recreation/initialization scripts.',
    ],
  },
];

export const TARGET_ROLES = [
  {
    title: 'Frontend & Full-Stack Dev',
    detail: 'React 18, Vite, Tailwind CSS, JavaScript (ES6+), responsive UI design, and REST API integration.',
  },
  {
    title: 'Backend Development',
    detail: 'Java 17, Spring Boot 3.2, Spring Security (JWT), JPA/Hibernate, MySQL, and MongoDB.',
  },
  {
    title: 'DevOps & QA',
    detail: 'Git/GitHub workflows, Render/Vercel deployment configs, SDLC testing, and Spring Boot Test.',
  },
  {
    title: 'Business Analysis',
    detail: 'OOAD requirements modeling, workflow and process design, SQL/NoSQL schema design, and technical documentation.',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Frontend Development',
    accent: 'emerald',
    skills: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'Thymeleaf',
      'Axios',
      'UI / UX & HCI Principles',
    ],
  },
  {
    title: 'Backend & API Engineering',
    accent: 'cyan',
    skills: [
      'Java 17',
      'Spring Boot 3.2',
      'Spring MVC',
      'Spring Security & JWT',
      'Spring Data JPA / Hibernate',
      'RESTful API Design',
      'Maven',
      'Gmail SMTP & Stripe SDK',
      'ASP.NET Core Web API',
    ],
  },
  {
    title: 'Databases & Data',
    accent: 'violet',
    skills: [
      'MySQL 8.0',
      'MongoDB',
      'PostgreSQL',
      'Apache Kafka',
      'Relational Data Modeling',
      'SQL Querying & Transactions',
      'Python',
      'Probability & Statistics',
      'Graphical Visualization',
    ],
  },
  {
    title: 'DevOps, QA & Business Analysis',
    accent: 'amber',
    skills: [
      'Git & GitHub',
      'Render & Vercel Deployment',
      'Spring Boot Test',
      'xUnit, Selenium & JMeter',
      'Docker & GitHub Actions CI/CD',
      'SDLC & Agile Methodologies',
      'OOAD & System Modeling',
      'Software Process Modelling',
      'Requirements & Workflow Design',
      'Technical Documentation',
    ],
  },
];

export const JOURNEY = [
  {
    period: 'Year 3 — Sem 1 (Current)',
    role: 'BSc (Hons) in Computer Science',
    organization: 'SLIIT — Faculty of Computing',
    description:
      'Studying Advanced Software Engineering, Intelligent Systems, Graphical Visualization, Case Study Project, and Professional Skills—preparing for a Semester 2 Software Engineering internship.',
    tags: ['Advanced SE', 'Data & Visualization', 'Internship Ready'],
  },
  {
    period: 'Year 2',
    role: 'Software Engineering, Data & Systems Core',
    organization: 'SLIIT — Faculty of Computing',
    description:
      'Completed 10 core modules spanning Database Management Systems, Software Engineering, OOAD, Human-Computer Interaction, Design & Analysis of Algorithms, Computer Networks, Operating Systems, and Statistics.',
    tags: ['DBMS & SQL', 'OOAD & QA', 'Algorithms'],
  },
  {
    period: 'Year 1',
    role: 'Programming, Web & Data Foundations',
    organization: 'SLIIT — Faculty of Computing',
    description:
      'Built strong fundamentals across Programming (IT1010), OOP (IT1050/IT2030), Software Process Modelling (IT1060), Internet & Web Technologies (IT1100), Data Modelling (IT1090), and DBMS (IT2040).',
    tags: ['OOP', 'Web Technologies', 'Data Modelling'],
  },
];

export const ACADEMIC_CURRICULUM = [
  {
    id: 'year-3',
    tabLabel: 'Year 3 (Current)',
    heading: 'Year 3, Semester 1 — Advanced SE & Industry Readiness',
    summary:
      'Six core modules bridging enterprise software architecture, AI, visualization, and professional readiness ahead of the Semester 2 internship.',
    semesters: [
      {
        name: 'Semester 1 (6 Core Modules)',
        modules: [
          {
            name: 'Advanced Software Engineering',
            detail: 'Enterprise-scale software architecture, design patterns, and quality assurance.',
          },
          {
            name: 'Intelligent Systems',
            detail: 'Artificial intelligence concepts, knowledge representation, reasoning, and search algorithms.',
          },
          {
            name: 'Parallel Computing',
            detail: 'Multi-core architectures, concurrent programming models, and high-performance computing.',
          },
          {
            name: 'Graphical Visualization',
            detail: 'Visual representation of data, rendering pipelines, and interactive computer graphics principles.',
          },
          {
            name: 'Case Study Project',
            detail: 'Practical, team-based project applying software engineering and CS principles to a real-world problem.',
          },
          {
            name: 'Professional Skills',
            detail: 'Workplace communication, leadership, ethics, and career preparation ahead of Semester 2 internship.',
          },
        ],
      },
    ],
  },
  {
    id: 'year-2',
    tabLabel: 'Year 2',
    heading: 'Year 2 — Core Computer Science Foundations (10 Modules)',
    summary:
      'Solid grounding in software engineering, database systems, OOAD, HCI, algorithms, and systems architecture across two semesters.',
    semesters: [
      {
        name: 'Semester 1',
        modules: [
          {
            name: 'Computer Networks',
            detail: 'Network protocols, layered architectures, and data communication.',
          },
          {
            name: 'Object Oriented Analysis and Design',
            detail: 'Modeling complex software systems using object-oriented principles.',
          },
          {
            name: 'Design and Analysis of Algorithms',
            detail: 'Algorithm efficiency, asymptotic complexity, and optimization techniques.',
          },
          {
            name: 'Database Management Systems',
            detail: 'Relational database design, SQL querying, and transaction management.',
          },
          {
            name: 'Probability and Statistics',
            detail: 'Statistical methods and probability theory applied to computing.',
          },
        ],
      },
      {
        name: 'Semester 2',
        modules: [
          {
            name: 'Operating Systems',
            detail: 'Process management, scheduling, memory allocation, and file systems.',
          },
          {
            name: 'Programming Paradigms',
            detail: 'Comparative study of procedural, object-oriented, functional, and logic styles.',
          },
          {
            name: 'Distributed Systems',
            detail: 'Networked computing architectures, concurrency, and fault tolerance.',
          },
          {
            name: 'Software Engineering',
            detail: 'Software development lifecycle, agile methodologies, and systematic testing.',
          },
          {
            name: 'Human Computer Interaction',
            detail: 'User interface design, usability engineering, and user experience principles.',
          },
        ],
      },
    ],
  },
  {
    id: 'year-1',
    tabLabel: 'Year 1',
    heading: 'Year 1 — Programming, Mathematics & Computing Essentials',
    summary:
      'Builds foundational knowledge in programming, algorithms, and mathematics with hands-on problem-solving and teamwork skills.',
    semesters: [
      {
        name: 'Semester 1',
        modules: [
          { code: 'IT1010', credits: '4 Credits', name: 'Introduction to Programming' },
          { code: 'IT1020', credits: '4 Credits', name: 'Introduction to Computer Systems' },
          { code: 'IT1030', credits: '4 Credits', name: 'Mathematics for Computing' },
          { code: 'IT1050', credits: '4 Credits', name: 'Object Oriented Concepts' },
          { code: 'IT1060', credits: '4 Credits', name: 'Software Process Modelling' },
        ],
      },
      {
        name: 'Semester 2',
        modules: [
          { code: 'IT1090', credits: '4 Credits', name: 'Information Systems and Data Modelling' },
          { code: 'IT1100', credits: '4 Credits', name: 'Internet and Web Technologies' },
          { code: 'IT2020', credits: '4 Credits', name: 'Software Engineering' },
          { code: 'IT2030', credits: '4 Credits', name: 'Object Oriented Programming' },
          { code: 'IT2040', credits: '4 Credits', name: 'Data Base Management Systems' },
        ],
      },
    ],
  },
];

// Add a `url` to any certificate to show a "Verify" link.
export const CERTIFICATIONS = [
  {
    name: 'Agent Control & Management: Foundations',
    issuer: 'WSO2',
    date: 'Oct 2026',
  },
  {
    name: 'Reliable Google Cloud Infrastructure: Design and Process',
    issuer: 'Google Cloud, via Coursera',
    date: 'Oct 2026',
  },
  {
    name: 'Google Cloud Fundamentals: Core Infrastructure',
    issuer: 'Google Cloud, via Coursera',
    date: 'Oct 2026',
  },
];

// The 3D skill keyboard. `key` is the real keyboard key that presses each keycap.
export const KEYBOARD_ROWS = [
  [
    { key: '1', label: 'HTML & CSS', name: 'HTML & CSS', detail: 'Hand-built layouts and responsive styling across all three projects.' },
    { key: '2', label: 'JavaScript', name: 'JavaScript', detail: 'Interactive pages and booking logic, from plain JavaScript in Nadchathra Mahal to full React apps.' },
    { key: '3', label: 'React', name: 'React', detail: 'Built the Gift Mart storefront and parts of the A1 Academy front end, like the teacher submissions panel.' },
    { key: '4', label: 'Vite', name: 'Vite', detail: 'Build tool for the React apps, including this portfolio.' },
    { key: '5', label: 'Tailwind', name: 'Tailwind CSS', detail: 'Styled Gift Mart and this portfolio.' },
    { key: '6', label: 'Thymeleaf', name: 'Thymeleaf', detail: 'Server-rendered pages for Nadchathra Mahal: home, halls, catering, events and contact.' },
  ],
  [
    { key: 'q', label: 'Java', name: 'Java', detail: 'Main backend language for Gift Mart and Nadchathra Mahal.' },
    { key: 'w', label: 'Spring Boot', name: 'Spring Boot', detail: 'REST APIs for Gift Mart and the whole Nadchathra Mahal booking system.' },
    { key: 'e', label: 'Spring Sec', name: 'Spring Security', detail: 'Role-based access for the user, manager and admin roles in Nadchathra Mahal.' },
    { key: 'r', label: 'C#', name: 'C#', detail: 'Backend language for A1 Academy.' },
    { key: 't', label: 'ASP.NET', name: 'ASP.NET Core', detail: "A1 Academy's Web API, with health checks and Swagger docs." },
    { key: 'y', label: 'Python', name: 'Python', detail: 'Coursework and scripting.' },
  ],
  [
    { key: 'a', label: 'MySQL', name: 'MySQL', detail: 'Relational database behind Nadchathra Mahal.' },
    { key: 's', label: 'Postgres', name: 'PostgreSQL', detail: "A1 Academy's database." },
    { key: 'd', label: 'MongoDB', name: 'MongoDB', detail: 'Product, cart and user data for Gift Mart.' },
    { key: 'f', label: 'JPA', name: 'JPA / Hibernate', detail: 'Data access layer in Nadchathra Mahal.' },
    { key: 'g', label: 'Kafka', name: 'Apache Kafka', detail: 'Event messaging in A1 Academy, with Azure Event Hubs in the cloud.' },
    { key: 'h', label: 'REST', name: 'REST APIs', detail: 'Built REST endpoints for sign-in, cart, wishlist and admin features.' },
  ],
  [
    { key: 'z', label: 'Docker', name: 'Docker', detail: "Docker Compose to run A1 Academy's services locally." },
    { key: 'x', label: 'Actions', name: 'GitHub Actions', detail: 'CI/CD for A1 Academy, blocking any build where tests fail.' },
    { key: 'c', label: 'Azure', name: 'Microsoft Azure', detail: "Hosted A1 Academy's services and front end." },
    { key: 'v', label: 'xUnit', name: 'xUnit', detail: "Unit and integration tests for A1 Academy's API." },
    { key: 'b', label: 'Selenium', name: 'Selenium', detail: "End-to-end tests for A1 Academy's main user flows." },
    { key: 'n', label: 'JMeter', name: 'JMeter', detail: 'Load tests at 50, 100 and 200 concurrent users with 0% errors.' },
  ],
  [
    { key: ' ', label: 'Git & GitHub', name: 'Git & GitHub', detail: 'Version control every day: top committer on all three team projects.', wide: true },
  ],
];
