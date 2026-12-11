export const profile = {
  name: "Chandi Prasad Mishra",
  shortName: "Chandi",
  headline: "Computer Science Engineer · Software Developer · Full-Stack Engineer",
  subheadline:
    "ServiceNow CSA & CAD Certified · React.js · Java · Python · AI/ML",
  location: "Odisha, India",
  college: "GIET University, Gunupur, Odisha",
  degree: "B.Tech · Computer Science & Engineering",
  graduation: "Class of 2027",
  github: "https://github.com/riku1234d",
  githubHandle: "riku1234d",
  email: "rikumishra554@gmail.com", // placeholder - replace with your real email
  linkedin: "https://www.linkedin.com/in/chandi-prasad-mishra-738645301/", // empty until provided
  intro:
    "Hi, I'm Chandi Prasad Mishra — a Computer Science Engineering student at GIET University, passionate about software development, full-stack web technologies, and building practical solutions to real-world problems. I enjoy exploring new technologies, developing applications, and continuously improving my technical skills.",
  about:
    "I am Chandi Prasad Mishra, a Computer Science and Engineering student at GIET University, graduating in 2027. I am passionate about software development and building technology-driven solutions to real-world problems. I have worked on projects spanning full-stack web development, artificial intelligence, machine learning, and ServiceNow application development. I hold ServiceNow CSA and CAD certifications and enjoy continuously learning new technologies, solving problems, and turning ideas into functional applications.",
  stats: [
    { label: "Projects shipped", value: "20+" },
    { label: "Certifications", value: "5" },
    { label: "Hackathons", value: "3" },
    { label: "Graduation", value: "2027" },
  ],
};

export const skills = [
  {
    category: "Programming Languages",
    items: ["Java", "Python", "C", "JavaScript", "SQL"],
    level: "core",
  },
  {
    category: "Frontend Development",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Bootstrap",
      "Responsive Web Design",
    ],
    level: "core",
  },
  {
    category: "Backend Development",
    items: ["Node.js", "Express.js", "Flask", "REST APIs"],
    level: "core",
  },
  {
    category: "Databases",
    items: ["MongoDB", "SQL"],
    level: "core",
  },
  {
    category: "Data Science & ML",
    items: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Scikit-learn",
      "Machine Learning",
      "Predictive Analytics",
    ],
    level: "familiar",
  },
  {
    category: "Platforms & Tools",
    items: [
      "ServiceNow",
      "Git",
      "GitHub",
      "VS Code",
      "ServiceNow Studio",
      "Personal Developer Instance (PDI)",
    ],
    level: "core",
  },
  {
    category: "CS Fundamentals",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Computer Networks",
      "Ethical Hacking",
      "UI/UX Fundamentals",
    ],
    level: "core",
  },
  {
    category: "Currently Exploring",
    items: [
      "Salesforce",
      "Agentforce",
      "Lightning Web Components",
      "Generative AI",
      "Retrieval-Augmented Generation (RAG)",
      "Regex",
    ],
    level: "learning",
  },
];

export interface ExperienceItem {
  role: string;
  org: string;
  duration: string;
  location?: string;
  tech: string[];
  bullets: string[];
  highlight?: string;
}

export const experiences: ExperienceItem[] = [
  {
    role: "React.js Development Intern",
    org: "SkyySkill Academy",
    duration: "Completed",
    location: "Remote",
    tech: ["React.js", "HTML", "CSS", "JavaScript"],
    bullets: [
      "Developed responsive web interfaces using React.js, HTML, CSS and JavaScript.",
      "Built reusable React components for repeated UI patterns.",
      "Worked on frontend functionality and UI development across multiple views.",
      "Improved application responsiveness and usability for end users.",
    ],
  },
  {
    role: "Ethical Hacking Intern",
    org: "Internshala",
    duration: "Completed",
    location: "Remote",
    tech: ["Cybersecurity", "Ethical Hacking", "Web Security"],
    bullets: [
      "Learned cybersecurity fundamentals and the attacker mindset.",
      "Explored ethical hacking methodologies and standard assessment workflows.",
      "Studied common web application vulnerabilities (OWASP-top categories).",
      "Practised basic security assessment concepts in a controlled environment.",
    ],
  },
  {
    role: "Python Development Intern",
    org: "GIET University",
    duration: "May 2024 – Jun 2024",
    location: "Gunupur, Odisha",
    tech: ["Python", "Automation"],
    bullets: [
      "Developed Python-based automated workflows for internal pipelines.",
      "Created modular and reusable code modules for repeated data tasks.",
      "Optimized Python scripts to reduce redundant computation and I/O.",
      "Achieved a reported 45% reduction in pipeline processing time.",
    ],
    highlight: "45% reduction in pipeline processing time",
  },
];

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tech: string[];
  features: string[];
  github?: string;
  live?: string;
  status: "shipped" | "research" | "concept";
  highlight?: string;
};

export const projects: Project[] = [
  {
    id: "athlete-exposer",
    title: "Athlete Exposer",
    category: "AI / Machine Learning",
    year: "Research",
    description:
      "An AI-powered platform designed to democratize sports talent assessment by using machine learning and movement analysis to evaluate athletic performance. Combines pose estimation, computer-vision metrics, and predictive analytics to produce objective evaluations.",
    tech: ["Python", "Flask", "Machine Learning", "Predictive Analytics", "Movement Analysis"],
    features: [
      "Automated athletic movement analysis",
      "Athlete performance evaluation",
      "Predictive performance analytics",
      "Data-driven sports talent assessment",
      "Real-time performance evaluation",
    ],
    status: "research",
    highlight: "Patent publication accepted",
  },
  {
    id: "careerconnect",
    title: "CareerConnect",
    category: "Full-Stack Web Development",
    year: "2024",
    description:
      "A job and internship platform that helps candidates explore career opportunities, manage resumes, and track career development through gamified progress tracking.",
    tech: ["React.js", "JavaScript", "HTML", "CSS"],
    features: [
      "Job & internship discovery feed",
      "Resume builder with PDF export",
      "Resume upload (2 MB limit) with sticky preview",
      "Career dashboard with career score",
      "XP & streak tracking for motivation",
      "Recruiter attention indicator",
      "Dark interface with green accent & sidebar nav",
    ],
    github: "https://github.com/riku1234d/CareerConnect",
    status: "shipped",
    highlight: "Live on GitHub",
  },
  {
    id: "student-service-hub",
    title: "Student Service Hub",
    category: "Full-Stack Web Development",
    year: "2024",
    description:
      "A student-focused web application that consolidates common academic services — leave applications, notices, complaints, and bus information — into one centralized portal with role-based access.",
    tech: ["React.js", "Bootstrap", "Framer Motion", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Student login & registration",
      "Leave application workflow",
      "Notice & complaint management",
      "Bus-related information module",
      "Admin dashboard",
      "Backend authentication APIs",
      "Form integration via Formspree",
    ],
    status: "shipped",
  },
  {
    id: "breathsafe",
    title: "BreathSafe",
    category: "Frontend · Environmental Monitoring",
    year: "2024",
    description:
      "A React-based air quality dashboard that surfaces pollution levels and pollutant breakdowns in an easy-to-scan interface, with light/dark themes and automatic data refresh.",
    tech: ["React.js", "JavaScript", "CSS", "API Integration"],
    features: [
      "Air Quality Index (AQI) dashboard",
      "City-based air-quality lookup",
      "Pollutant monitoring (PM2.5, PM10)",
      "CO, NO₂, SO₂, O₃ tracking",
      "Automatic refresh",
      "Light & dark theme preferences",
    ],
    status: "shipped",
  },
  {
    id: "help-portal",
    title: "Help Portal",
    category: "ServiceNow Scoped Application",
    year: "2024",
    description:
      "A ServiceNow scoped application that manages citizen complaints and permit requests through dedicated roles and structured workflows. Built inside a Personal Developer Instance using UI Policies, Client Scripts, Business Rules, ACLs, and Flow Designer.",
    tech: ["ServiceNow", "UI Policies", "Client Scripts", "Business Rules", "ACLs", "Flow Designer", "REST APIs"],
    features: [
      "App scope: help_portal",
      "Roles: citizen, officer, admin",
      "Tables: Department, Citizen Complaint, Permit Request",
      "Citizen complaint state machine (Resolved / Closed / Critical)",
      "Permit request approval & rejection conditions",
      "Role-based access control (ACLs)",
      "Demo users for Citizen, Officer, Admin",
    ],
    status: "shipped",
    highlight: "Demonstrates CSA + CAD skills",
  },
];

export const certifications = [
  {
    title: "ServiceNow Certified System Administrator (CSA)",
    issuer: "ServiceNow · Credly",
    status: "Cleared",
    description:
      "ServiceNow platform administration, configuration, and system management.",
    badge: "CSA",
    accent: true,
  },
  {
    title: "ServiceNow Certified Application Developer (CAD)",
    issuer: "ServiceNow · Credly",
    status: "Cleared",
    description:
      "Application development and customization on the ServiceNow platform.",
    badge: "CAD",
    accent: true,
  },
  {
    title: "The Joy of Computing Using Python",
    issuer: "NPTEL",
    status: "Elite",
    description:
      "Python programming and computational problem-solving.",
    badge: "NPTEL",
  },
  {
    title: "React.js Certification",
    issuer: "IIT Guwahati · Electronics & ICT Academy",
    status: "Completed",
    description:
      "React.js development and frontend application concepts.",
    badge: "REACT",
  },
  {
    title: "Ethical Hacking",
    issuer: "Internshala",
    status: "Completed",
    description:
      "Ethical hacking fundamentals and cybersecurity concepts.",
    badge: "SEC",
  },
];

export const achievements = [
  {
    title: "Patent Publication Accepted",
    detail:
      "Publication acceptance for 'AI-Powered Platform for Democratizing Sports Talent Assessment' (Athlete Exposer). Publication number / official link pending.",
    tag: "Research",
  },
  {
    title: "ServiceNow CSA + CAD",
    detail: "Holds both the Certified System Administrator and Certified Application Developer credentials from ServiceNow.",
    tag: "Certifications",
  },
  {
    title: "3 Hackathon Participations",
    detail:
      "Competed in three hackathons. Specific event names and dates to be added.",
    tag: "Competitions",
  },
  {
    title: "20+ Projects Built",
    detail:
      "Across full-stack web, AI/ML, frontend, and ServiceNow scoped applications.",
    tag: "Builder",
  },
  {
    title: "45% Pipeline Speedup",
    detail:
      "Reported 45% reduction in pipeline processing time during Python Development internship at GIET University.",
    tag: "Impact",
  },
  {
    title: "NPTEL Elite",
    detail:
      "Achieved 'Elite' grade in The Joy of Computing Using Python (NPTEL).",
    tag: "Academics",
  },
];

export const education = [
  {
    qualification: "B.Tech",
    field: "Computer Science & Engineering",
    institution: "GIET University",
    location: "Gunupur, Odisha",
    period: "2023 – 2027",
    note: "Graduating class of 2027",
  },
  {
    qualification: "Class 12 (Senior Secondary)",
    field: "Science stream",
    institution: "Odisha Board",
    location: "Odisha",
    period: "Completed 2022",
    note: "Higher Secondary under Board of Secondary Education, Odisha",
  },
];

export const careerInterests = [
  "Software Developer",
  "Full-Stack Developer",
  "Frontend Developer",
  "ServiceNow Developer",
  "AI/ML Engineer",
  "Data Analytics",
];

export const otherInterests = [
  {
    title: "Fitness & Content Creation",
    items: [
      "Fitness-related content creation",
      "Day 1–90 cutting series",
      "Fitness vlogging in Odia",
      "Gym training, running, fitness improvement",
    ],
  },
  {
    title: "Design & Creativity",
    items: [
      "UI/UX design exploration",
      "Graphic design interest",
      "Tools: Figma, Photoshop, Illustrator, Canva",
    ],
  },
  {
    title: "Continuous Learning",
    items: [
      "Daily coding practice",
      "Technical interview prep",
      "Exploring new frameworks & technologies",
      "Personal and academic projects",
    ],
  },
];

export const navItems = [
  { id: "home", label: "Home", num: "00" },
  { id: "about", label: "About", num: "01" },
  { id: "skills", label: "Skills", num: "02" },
  { id: "experience", label: "Experience", num: "03" },
  { id: "projects", label: "Projects", num: "04" },
  { id: "certifications", label: "Certs", num: "05" },
  { id: "achievements", label: "Wins", num: "06" },
  { id: "education", label: "Education", num: "07" },
  { id: "contact", label: "Contact", num: "08" },
];
