import { SkillCategory, ProjectSpec, Certification, Achievement, Education } from './types';

export const USER_PROFILE = {
  name: 'Deepak Sah',
  title: 'Java Backend Developer & Full-Stack Engineer',
  phone: '+91 9910630819',
  email: 'sahdeepak1199@gmail.com',
  github: 'https://github.com/deepaksah11',
  linkedin: 'https://linkedin.com/in/deepaksah1199',
  location: 'Noida, Uttar Pradesh, India // Open to Relocation & Remote',
  summary:
    'BCA student and Java Backend Developer skilled in Core Java, Spring Boot, REST APIs, and MySQL. Built secure backend applications with authentication, role-based access, and database integration. Strong foundation in Data Structures, Algorithms, and problem-solving.',
};

export const SKILL_DATA: Record<string, SkillCategory> = {
  javaBackend: {
    title: 'JAVA & BACKEND ARCHITECTURE',
    desc: '[SYSTEM]: Core Java & Spring Ecosystem Active. Multithreaded execution, Spring Boot microservices, Spring Security JWT & OAuth2, and robust REST APIs.',
    items: [
      { name: 'Core Java (OOP, Collections, Multithreading)', val: '95%', color: 'bg-[#00f0ff]' },
      { name: 'Spring Boot & Spring MVC', val: '92%', color: 'bg-[#7000ff]' },
      { name: 'Microservices & API Gateway', val: '88%', color: 'bg-[#00ffaa]' },
      { name: 'Spring Security (JWT, OAuth2, RBAC)', val: '90%', color: 'bg-[#ff0055]' },
      { name: 'RESTful API Design & Maven', val: '94%', color: 'bg-[#ffb700]' },
    ],
  },
  fullstack: {
    title: 'FULL-STACK & WEB ENGINES',
    desc: '[SYSTEM]: Frontend & Node.js Runtime Online. Reactive component trees with React, Node.js + Express backend middleware, and modern UI libraries.',
    items: [
      { name: 'React & Component Architecture', val: '90%', color: 'bg-[#00f0ff]' },
      { name: 'Node.js & Express.js', val: '89%', color: 'bg-[#7000ff]' },
      { name: 'JavaScript (ES6+) & TypeScript', val: '88%', color: 'bg-[#ffb700]' },
      { name: 'HTML5, CSS3, Tailwind & Bootstrap', val: '95%', color: 'bg-[#ff0055]' },
      { name: 'Material UI & Responsive Design', val: '92%', color: 'bg-[#00ffaa]' },
    ],
  },
  database: {
    title: 'DATABASE & DATA PERSISTENCE',
    desc: '[SYSTEM]: Relational & NoSQL Datastores Active. Relational integrity with MySQL and flexible document persistence with MongoDB & Mongoose.',
    items: [
      { name: 'MySQL & Relational Schema Design', val: '93%', color: 'bg-[#00f0ff]' },
      { name: 'Spring Data JPA & Hibernate ORM', val: '91%', color: 'bg-[#7000ff]' },
      { name: 'MongoDB & Mongoose ODM', val: '88%', color: 'bg-[#00ffaa]' },
      { name: 'SQL Query Optimization & CRUD', val: '92%', color: 'bg-[#ff0055]' },
    ],
  },
  dsaTools: {
    title: 'DSA, TOOLING & METHODOLOGY',
    desc: '[SYSTEM]: Algorithmic Efficiency & Engineering Workflow. In-depth Data Structures & Algorithms, Git versioning, Postman API testing, and Figma prototyping.',
    items: [
      { name: 'Data Structures & Algorithms (Java)', val: '93%', color: 'bg-[#00ffaa]' },
      { name: 'Git, GitHub & Version Control', val: '94%', color: 'bg-[#00f0ff]' },
      { name: 'Postman API Testing & Debugging', val: '95%', color: 'bg-[#7000ff]' },
      { name: 'Problem Solving & Clean Architecture', val: '92%', color: 'bg-[#ffb700]' },
      { name: 'Figma UI Prototyping', val: '85%', color: 'bg-[#ff0055]' },
    ],
  },
};

export const PROJECTS: ProjectSpec[] = [
  {
    id: 'zuno-bank',
    title: 'Banking Management System (Zuno Bank)',
    badge: 'SPRING BOOT // MICROSERVICES',
    badgeColor: 'border-[#00f0ff]/40 bg-[#00f0ff]/10 text-[#00f0ff]',
    description:
      'Scalable banking distributed ecosystem built with Spring Boot and microservices architecture featuring independent Authentication, Account, and Transaction services.',
    techStack: 'Java / Spring Boot / Microservices / Spring Security / JWT / API Gateway',
    githubUrl: 'https://github.com/deepaksah11/zuno-bank',
    highlights: [
      'Authentication Microservice with Spring Security and stateless JWT token handling.',
      'Account Management Microservice for automated account creation, KYC data, and live balance indexing.',
      'Transaction Management Microservice handling high-precision fund transfers and historical ledger auditing.',
      'Inter-service communication orchestrated through an API Gateway with clean architectural boundaries.',
    ],
    specDetails:
      'Enterprise-grade distributed banking solution dividing business logic into autonomous microservices. Utilizes Spring Cloud API Gateway for request routing and circuit breaking, while Spring Security enforces token validation on protected financial endpoints.',
  },
  {
    id: 'hospital-management',
    title: 'Hospital Management System',
    badge: 'SPRING DATA JPA // SECURITY',
    badgeColor: 'border-[#7000ff]/40 bg-[#7000ff]/10 text-[#7000ff]',
    description:
      'Comprehensive healthcare management application featuring layered architecture, robust entity relationships, and multi-provider authentication.',
    techStack: 'Spring Boot / Spring Data JPA / MySQL / Spring Security / OAuth2 (Google)',
    githubUrl: 'https://github.com/deepaksah11/-hospital_management_system',
    highlights: [
      'Layered architecture with Controller, Service, and Repository segregation.',
      'Multi-factor authentication supporting standard email/password and Google OAuth2 login.',
      'Fine-grained Role-Based Access Control (RBAC) securing patient records and administrative actions.',
      'Optimized entity mappings and transactional CRUD operations via Spring Data JPA with MySQL.',
    ],
    specDetails:
      'Engineered with Spring Data JPA and MySQL to handle complex relational schemas between doctors, patients, appointments, and medical records with strict data validation and global exception handlers.',
  },
  {
    id: 'zerodha-clone',
    title: 'Zerodha – Full Stack Stock Trading App',
    badge: 'MERN STACK // TRADING',
    badgeColor: 'border-[#00ffaa]/40 bg-[#00ffaa]/10 text-[#00ffaa]',
    description:
      'Full-stack stock brokerage and trading web application inspired by Zerodha with real-time portfolio analytics, order placement, and responsive UI.',
    techStack: 'React / Node.js / Express.js / MongoDB / Passport.js / Material UI / Bootstrap',
    githubUrl: 'https://github.com/deepaksah11/zerodha-clone',
    highlights: [
      'Dynamic React frontend styled with Bootstrap, Material UI, and Font Awesome.',
      'Express.js and Node.js REST API backend connected to MongoDB via Mongoose.',
      'User authentication and session security implemented using Passport.js with JWT strategies.',
      'Simulated real-time stock buying/selling, position tracking, and portfolio distribution calculation.',
    ],
    specDetails:
      'Comprehensive stock trading platform supporting market order simulation, watchlist customization, and interactive profit/loss metrics. Configured with CORS security and robust request validation.',
  },
  {
    id: 'ai-symptom-blueprint',
    title: 'AI Health Symptom Checker & Neural Engine',
    badge: 'HACKATHON TOP 50 // AI CORE',
    badgeColor: 'border-[#ff0055]/50 bg-[#ff0055]/10 text-[#ff0055]',
    description:
      'Award-winning AI healthcare diagnosis diagnostic application recognized in the Vultr Cloud Innovate Hackathon 2024 and Google Developer Groups Hackathon 2025.',
    techStack: 'React / Node.js / Gemini AI API / Imagen 4.0 / Cloud Deployment',
    githubUrl: 'https://github.com/deepaksah11',
    highlights: [
      'Ranked Top 50 (41st place) globally in the Vultr Cloud Innovate Hackathon 2024.',
      'Recognized in IILM Hackathon 2025 organized by Google Developer Groups.',
      'Integrated real-time neural intelligence to assess preliminary symptoms and suggest guidance.',
      'Integrated live architectural diagram synthesis powered by Imagen 4.0.',
    ],
    specDetails:
      'Full-stack web application leveraging generative AI models to provide quick, structured preliminary medical symptom analyses with intuitive visual outputs.',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Full Stack Web Development (Delta)',
    issuer: 'Apna College',
    date: 'July 2025',
    credentialUrl:
      'https://github.com/deepaksah11/certification/blob/main/Full_Stack_development.pdf',
    description:
      'Comprehensive mastery of full-stack engineering covering React, Node.js, Express, MongoDB, RESTful APIs, and responsive design.',
  },
  {
    title: 'Data Structures and Algorithms in Java (Alpha)',
    issuer: 'Apna College',
    date: 'February 2025',
    credentialUrl:
      'https://github.com/deepaksah11/certification/blob/main/DSA%20Certificate(JAVA).pdf',
    description:
      'Rigorous algorithmic coursework covering Arrays, Linked Lists, Trees, Graphs, Sorting, Recursion, and Dynamic Programming.',
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Top 50 Rank (41st Place)',
    event: 'Vultr Cloud Innovate Hackathon 2024',
    rank: '41 / Global',
    description:
      'Developed an AI Symptom Checker web application selected among the top 50 projects globally.',
  },
  {
    title: 'Hackathon Finalist & Participant',
    event: 'IILM Hackathon 2025 (Google Developer Groups)',
    description:
      'Collaborated on building innovative web architectures and scalable application prototypes under Google Developer Groups mentorship.',
  },
];

export const EDUCATION: Education = {
  degree: 'Bachelor of Computer Application (BCA)',
  institution: 'Chaudhary Charan Singh University (Global Institute of Information Technology)',
  period: 'Aug 2023 – June 2026',
  location: 'Meerut, Uttar Pradesh, India',
};
