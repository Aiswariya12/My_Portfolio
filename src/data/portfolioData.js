export function projectUsesSkill(project, skill) {
  if (!skill) return true;
  const s = skill.trim().toLowerCase();
  return project.techStack.some((tech) => {
    const t = tech.trim().toLowerCase();
    if (t === s) return true;
    if (s === 'java') return t === 'java' || t.startsWith('java ');
    if (s === 'spring boot') return t === 'spring boot' || t.startsWith('spring boot ');
    if (s === 'jwt authentication' || s === 'jwt') return t === 'jwt' || t.startsWith('jwt');
    if (s === 'object-oriented programming') return false;
    if (s === 'sql') return t === 'mysql' || t === 'postgresql' || t === 'sql';
    return false;
  });
}

export const profile = {
  name: 'Aiswariya Pradhan',
  firstName: 'Aiswariya',
  lastName: 'Pradhan',
  initials: 'AP',
  brandTag: 'Aiswariya Pradhan',
  role: 'Java Full Stack Developer',
  heroEyebrow: "Hello, I'm",
  motto: 'Exploring Ideas. Building Intelligent Digital Experiences.',
  heroDescription:
    'Final-year Computer Science Engineering student with knowledge of Java Full Stack Development, Spring Boot, React.js, and relational databases. Passionate about developing secure, responsive, and scalable web applications.',
  summary:
    'Final-year Computer Science Engineering student with knowledge of Java Full Stack Development, including Core Java, Spring Boot, React.js, and relational databases. Experienced in developing full-stack applications using RESTful APIs, Spring Security, JWT authentication, and database integration. Familiar with frontend and backend development, application security, and building responsive web applications. Seeking an entry-level Java Full Stack Developer or Software Developer role.',
  location: 'Jagatsinghpur, Odisha, India',
  educationShort: 'B.Tech in Computer Science Engineering',
  institution: 'Hi-Tech Institute of Technology, Khordha',
  graduation: '2023–2027',
  careerInterest: 'Java Full Stack Developer / Software Developer',
  email: 'pradhanaiswariya1@gmail.com',
  phone: '8093121752',
  linkedinUrl: 'https://www.linkedin.com/in/aiswariya-pradhan1407',
  githubUrl: 'https://github.com/Aiswariya12',
  githubUsername: 'Aiswariya12',
  avatarUrl: 'https://avatars.githubusercontent.com/u/183685723?v=4',
};

export const floatingHeroBadges = ['Java', 'React.js', 'Spring Boot', 'MySQL'];

export const techMarquee = [
  'Java 17',
  'Spring Boot 3',
  'Spring Security',
  'JWT Authentication',
  'React.js',
  'Tailwind CSS',
  'Hibernate',
  'RESTful APIs',
  'MySQL',
  'PostgreSQL',
  'JDBC',
  'Vite',
  'Git & GitHub',
  'Postman',
];

export const skillGroups = [
  {
    id: 'languages',
    category: 'Programming Languages',
    description: 'Core languages powering backend services and modern reactive interfaces.',
    items: ['Java', 'JavaScript'],
    tone: 'cyan',
  },
  {
    id: 'concepts',
    category: 'Core Concepts',
    description: 'Strong Java fundamentals for clean, maintainable software architecture.',
    items: ['Object-Oriented Programming', 'Collections', 'Exception Handling'],
    tone: 'turquoise',
  },
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Responsive, component-based web experiences built for clarity and speed.',
    items: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS', 'Vite'],
    tone: 'ocean',
  },
  {
    id: 'backend',
    category: 'Backend',
    description: 'Secure RESTful APIs, ORM persistence, and stateless JWT security.',
    items: [
      'JDBC',
      'Hibernate',
      'Spring Framework',
      'Spring Boot',
      'Spring Security',
      'RESTful APIs',
      'JWT Authentication',
    ],
    tone: 'cyan',
  },
  {
    id: 'databases',
    category: 'Databases',
    description: 'Relational data modeling, integrity constraints, and efficient queries.',
    items: ['MySQL', 'PostgreSQL', 'SQL'],
    tone: 'turquoise',
  },
  {
    id: 'tools',
    category: 'Development Tools',
    description: 'Everyday coding, version control, collaboration, and API testing suite.',
    items: ['Eclipse', 'VS Code', 'Git', 'GitHub', 'Postman'],
    tone: 'ocean',
  },
];

export const projects = [
  {
    id: 'interviewprep',
    index: '01',
    stationCode: 'STATION 01',
    name: 'InterviewPrep',
    subtitle: 'Full Stack Interview Preparation Platform',
    category: 'EdTech · AI Assistant',
    database: 'MySQL',
    javaVersion: 'Java 17',
    liveUrl: 'https://interview-prepp-chi.vercel.app/',
    githubUrl: 'https://github.com/Aiswariya12/Interview-Prepp',
    screenshot: '/projects/interviewprep.png',
    summary:
      'Developed a full-stack interview preparation platform featuring JWT-based authentication, role-based access control, dynamic mock tests, countdown timers, and automated result evaluation.',
    features: [
      'Question management REST APIs',
      'Performance analytics',
      'Bookmarks',
      'Daily challenges',
      'AI-powered interview assistant',
    ],
    techStack: [
      'Java 17',
      'Spring Boot 3',
      'Spring Security',
      'JWT',
      'React.js',
      'MySQL',
      'Hibernate',
    ],
    highlights: [
      'Developed a full-stack interview preparation platform featuring JWT-based authentication, role-based access control, dynamic mock tests, countdown timers, and automated result evaluation.',
      'Developed RESTful APIs for question management, performance analytics, bookmarks, and daily challenges, and integrated an AI-powered interview assistant.',
    ],
    modules: [
      { title: 'Auth & RBAC', detail: 'JWT stateless login separating learner and admin access' },
      { title: 'Timed Mock Engine', detail: 'Dynamic test assembly, countdown timer & auto-evaluation' },
      { title: 'Analytics & Bookmarks', detail: 'REST APIs tracking performance, daily challenges & saved sets' },
      { title: 'AI Interview Assistant', detail: 'Integrated assistant supporting guided preparation' },
    ],
    architecture: ['React.js UI', 'Spring Security + JWT', 'Spring Boot 3 REST API', 'Hibernate + MySQL'],
    filterTags: ['All', 'Java 17', 'MySQL'],
  },
  {
    id: 'publicvoice',
    index: '02',
    stationCode: 'STATION 02',
    name: 'PublicVoice – NewIndia',
    subtitle: 'Civic Governance Platform',
    category: 'Civic Tech · Governance',
    database: 'PostgreSQL',
    javaVersion: 'Java 17',
    liveUrl: 'https://publicvoice-frontend-production.up.railway.app/',
    githubUrl: 'https://github.com/Aiswariya12/PublicVoiceNewIndia',
    screenshot: '/projects/publicvoice.png',
    summary:
      'Developed a civic governance platform that enables citizens to report and track public infrastructure issues, including damaged roads, drainage failures, and water leakage.',
    features: [
      'JWT authentication',
      'RESTful APIs',
      'Location search',
      'Duplicate-location validation',
      'Issue resolution tracking',
    ],
    techStack: [
      'Java 17',
      'Spring Boot 3',
      'Spring Security',
      'JWT',
      'React.js',
      'PostgreSQL',
      'Hibernate',
    ],
    highlights: [
      'Developed a civic governance platform that enables citizens to report and track public infrastructure issues, including damaged roads, drainage failures, and water leakage.',
      'Implemented JWT authentication, RESTful APIs, location search, duplicate-location validation, and issue resolution tracking.',
    ],
    modules: [
      { title: 'Issue Reporting', detail: 'Structured filing for roads, drainage & water leakage' },
      { title: 'Location Search', detail: 'Targeted lookup of nearby reported infrastructure issues' },
      { title: 'Duplicate Validation', detail: 'Backend checks preventing redundant reports at the same spot' },
      { title: 'Resolution Tracking', detail: 'JWT-secured lifecycle status updates from filing to closure' },
    ],
    architecture: ['React.js UI', 'Spring Security + JWT', 'Location & Validation API', 'Hibernate + PostgreSQL'],
    filterTags: ['All', 'Java 17', 'PostgreSQL'],
  },
  {
    id: 'eduadmit',
    index: '03',
    stationCode: 'STATION 03',
    name: 'EduAdmit',
    subtitle: 'Student Admission Management Platform',
    category: 'Enterprise · Workflow',
    database: 'MySQL',
    javaVersion: 'Java',
    liveUrl: 'https://studentadmissionmanagementplatform-production.up.railway.app/',
    githubUrl: 'https://github.com/Aiswariya12/Student_Admission_Management_Platform',
    screenshot: '/projects/eduadmit.png',
    summary:
      'Developed a full-stack admission management platform supporting student registration, online applications, document verification, and enrollment workflows.',
    features: [
      'Role-based access control',
      'Merit-based ranking',
      'Reservation-based seat allocation',
      'Admission payment workflows',
    ],
    techStack: [
      'Java',
      'Spring Boot 3',
      'Spring Security',
      'JWT',
      'React.js',
      'MySQL',
      'Hibernate',
    ],
    highlights: [
      'Developed a full-stack admission management platform supporting student registration, online applications, document verification, and enrollment workflows.',
      'Implemented role-based access control, merit-based ranking, reservation-based seat allocation, and admission payment workflows.',
    ],
    modules: [
      { title: 'Online Admissions', detail: 'Student registration, application forms & document verification' },
      { title: 'Merit Ranking', detail: 'Automated ranking pipeline based on applicant scores' },
      { title: 'Reservation Allocation', detail: 'Category-aware seat assignment with RBAC oversight' },
      { title: 'Payment & Enrollment', detail: 'End-to-end admission fee and enrollment workflow support' },
    ],
    architecture: ['React.js Portal', 'Role-Based JWT Auth', 'Ranking & Allocation API', 'Hibernate + MySQL'],
    filterTags: ['All', 'MySQL'],
  },
];

export const internship = {
  role: 'ReactJS Trainee',
  company: 'JSPIDERS (Q-Spiders), Bhubaneswar',
  period: 'May 2026 – August 2026',
  mode: 'Offline ReactJS Training Program',
  bullets: [
    'Completed practical ReactJS training focused on frontend application development and component-based architecture.',
    'Gained hands-on experience in developing reusable components and responsive user interfaces using ReactJS.',
  ],
  tags: ['React.js', 'Component Architecture', 'Responsive UI', 'Offline Program'],
};

export const educationList = [
  {
    id: 'btech',
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'Hi-Tech Institute of Technology, Khordha',
    period: '2023–2027',
    depth: '850m',
    note: 'Core Java, Object-Oriented Programming, relational databases, and full-stack software development.',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary',
    institution: "Gadibramha Women's College, Dhiasahi, Jagatsinghpur",
    period: '2021–2023',
    depth: '400m',
    note: 'Strong academic foundations prior to Computer Science Engineering.',
  },
];

export const certifications = [
  {
    id: 'cert-java',
    code: 'CERT · 01',
    title: 'Java Programming Basics',
    issuer: 'Coursera',
    focus: 'Core Java syntax, OOP fundamentals, collections & exception handling',
  },
  {
    id: 'cert-web',
    code: 'CERT · 02',
    title: 'Web Development Fundamentals',
    issuer: 'Udemy',
    focus: 'HTML5, CSS3, JavaScript & responsive web layout practices',
  },
  {
    id: 'cert-sql',
    code: 'CERT · 03',
    title: 'SQL for Beginners',
    issuer: 'Great Learning',
    focus: 'Relational tables, queries, joins & database fundamentals',
  },
];

export const extracurricular = {
  title: 'Anveshna Exhibition',
  role: 'Collaborative Project & Presentation',
  description: 'Collaborated with team members on project development and presentation.',
  tags: ['Teamwork', 'Project Development', 'Presentation'],
};
