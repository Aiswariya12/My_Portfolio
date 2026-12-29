export function projectUsesSkill(project, skill) {
  if (!skill) return true;
  const s = skill.trim().toLowerCase();
  return project.techStack.some((tech) => {
    const t = tech.trim().toLowerCase();
    if (t === s) return true;
    // Match versioned variants like "Java" -> "Java 17", "Spring Boot" -> "Spring Boot 3"
    // without falsely matching "JavaScript" to "Java".
    if (s === 'java') return t === 'java' || t.startsWith('java ');
    if (s === 'spring boot') return t === 'spring boot' || t.startsWith('spring boot ');
    if (s === 'sql') return t === 'mysql' || t === 'postgresql' || t === 'sql';
    return false;
  });
}
// All resume facts match the provided PDF verbatim.
// Update `linkedinUrl` and `githubUrl` below with your exact profile links.

export const profile = {
  name: 'Aiswariya Pradhan',
  firstName: 'Aiswariya',
  lastName: 'Pradhan',
  initials: 'AP',
  role: 'Java Full Stack Developer',
  tagline:
    'Final-year Computer Science Engineering student crafting secure, responsive full-stack web applications with Java, Spring Boot 3, React.js, and relational databases.',
  summary:
    'Final-year Computer Science Engineering student with knowledge of Java Full Stack Development, including Core Java, Spring Boot, React.js, and relational databases. Experienced in developing full-stack applications using RESTful APIs, Spring Security, JWT authentication, and database integration. Familiar with frontend and backend development, application security, and building responsive web applications. Seeking an entry-level Java Full Stack Developer or Software Developer role.',
  location: 'Jagatsinghpur, Odisha',
  email: 'pradhanaiswariya1@gmail.com',
  phone: '8093121752',
  linkedinUrl: 'https://www.linkedin.com/in/aiswariya-pradhan1407',
  githubUrl: 'https://github.com/Aiswariya12',
  githubUsername: 'Aiswariya12',
  avatarUrl: 'https://avatars.githubusercontent.com/u/183685723?v=4',
  availability: 'Seeking Entry-Level Java Full Stack / Software Developer Role',
  degreeHighlight: 'B.Tech CSE · 2023 – 2027',
  institutionShort: 'Hi-Tech Institute of Technology, Khordha',
};

export const heroStats = [
  { label: 'Full-Stack Projects', value: '03', detail: 'Spring Boot + React.js' },
  { label: 'Core Stack Layers', value: '06', detail: 'Java to PostgreSQL / MySQL' },
  { label: 'Certifications', value: '03', detail: 'Java · Web Dev · SQL' },
  { label: 'Expected Graduation', value: '2027', detail: 'B.Tech CSE, Khordha' },
];

export const techMarquee = [
  'Java 17',
  'Spring Boot 3',
  'Spring Security',
  'JWT Auth',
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

export const architectureLayers = [
  {
    id: 'frontend',
    step: '01',
    label: 'Client UI',
    shortLabel: 'UI',
    tech: 'React.js · Tailwind · Vite',
    title: 'Responsive Component Layer',
    description:
      'Reusable React components with clean state management, live countdown timers, interactive forms, and responsive layouts built with Tailwind CSS and Vite.',
    snippet: `// React.js secure API request
const res = await fetch('/api/v1/resource', {
  method: 'GET',
  headers: {
    Authorization: \`Bearer \${jwtToken}\`,
    'Content-Type': 'application/json'
  }
});`,
    tags: ['React.js', 'Tailwind CSS', 'Vite', 'HTML5', 'CSS3'],
  },
  {
    id: 'security',
    step: '02',
    label: 'Security',
    shortLabel: 'Auth',
    tech: 'Spring Security · JWT',
    title: 'Stateless Auth & RBAC',
    description:
      'Protected endpoints using Spring Security filter chains, signed JWT tokens, and role-based access control separating student, citizen, and admin workflows.',
    snippet: `@Bean
SecurityFilterChain chain(HttpSecurity http) {
  return http
    .sessionManagement(s -> s
      .sessionCreationPolicy(STATELESS))
    .authorizeHttpRequests(auth -> auth
      .requestMatchers("/api/auth/**").permitAll()
      .requestMatchers("/api/admin/**").hasRole("ADMIN")
      .anyRequest().authenticated())
    .addFilterBefore(jwtFilter, AuthFilter.class)
    .build();
}`,
    tags: ['Spring Security', 'JWT', 'Role-Based Access Control'],
  },
  {
    id: 'backend',
    step: '03',
    label: 'REST API',
    shortLabel: 'API',
    tech: 'Java 17 · Spring Boot 3',
    title: 'Business Logic & APIs',
    description:
      'Structured Spring Boot controllers and service layers covering mock tests, analytics, duplicate-location validation, merit-based ranking, and admission workflows.',
    snippet: `@RestController
@RequestMapping("/api/issues")
public class IssueController {
  @PostMapping
  public ResponseEntity<IssueDto> report(
      @Valid @RequestBody IssueReq req) {
    return ResponseEntity.status(CREATED)
      .body(issueService.validateAndCreate(req));
  }
}`,
    tags: ['Java 17', 'Spring Boot 3', 'RESTful APIs', 'OOP'],
  },
  {
    id: 'database',
    step: '04',
    label: 'Persistence',
    shortLabel: 'Data',
    tech: 'Hibernate · MySQL · PostgreSQL',
    title: 'Relational Data Modeling',
    description:
      'Entity mapping and relational persistence with Hibernate ORM, JDBC, MySQL, and PostgreSQL supporting reliable queries, tracking, and ranking workflows.',
    snippet: `@Entity
@Table(name = "civic_issues")
public class CivicIssue {
  @Id @GeneratedValue(strategy = IDENTITY)
  private Long id;
  private String category;
  private String locationKey; // duplicate check
  @Enumerated(EnumType.STRING)
  private IssueStatus status;
}`,
    tags: ['Hibernate', 'MySQL', 'PostgreSQL', 'JDBC', 'SQL'],
  },
];

export const skillGroups = [
  {
    id: 'languages',
    category: 'Programming Languages',
    short: 'Languages',
    description: 'Primary languages for backend engineering and modern web UI.',
    items: ['Java', 'JavaScript'],
    accent: 'teal',
  },
  {
    id: 'concepts',
    category: 'Core Concepts',
    short: 'Core CS',
    description: 'Solid Java programming foundations for maintainable software.',
    items: ['Object-Oriented Programming (OOP)', 'Collections', 'Exception Handling'],
    accent: 'amber',
  },
  {
    id: 'frontend',
    category: 'Frontend',
    short: 'Frontend',
    description: 'Component-driven interfaces with responsive, accessible styling.',
    items: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS', 'Vite'],
    accent: 'sky',
  },
  {
    id: 'backend',
    category: 'Backend',
    short: 'Backend',
    description: 'Secure RESTful services, ORM integration, and stateless authentication.',
    items: [
      'JDBC',
      'Hibernate',
      'Spring Framework',
      'Spring Boot',
      'Spring Security',
      'RESTful APIs',
      'JWT',
    ],
    accent: 'teal',
  },
  {
    id: 'databases',
    category: 'Databases',
    short: 'Databases',
    description: 'Relational schema design and structured query management.',
    items: ['MySQL', 'PostgreSQL', 'SQL'],
    accent: 'amber',
  },
  {
    id: 'tools',
    category: 'Tools',
    short: 'Tools',
    description: 'Daily development, version control, and API testing workflow.',
    items: ['Eclipse', 'VS Code', 'Git', 'GitHub', 'Postman'],
    accent: 'sky',
  },
];

export const projects = [
  {
    id: 'interviewprep',
    index: '01',
    name: 'InterviewPrep',
    subtitle: 'Full Stack Interview Preparation Platform',
    liveUrl: 'https://interview-prepp-chi.vercel.app/',
    category: 'EdTech · AI Integration',
    database: 'MySQL',
    javaVersion: 'Java 17',
    featuredTag: 'AI-Assisted',
    summary:
      'A full-stack interview preparation platform built with JWT authentication, role-based access control, dynamic mock tests with countdown timers, automated result evaluation, and an integrated AI-powered interview assistant.',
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
    filterTags: ['All', 'MySQL', 'Java 17'],
    accentColor: 'teal',
  },
  {
    id: 'publicvoice',
    index: '02',
    name: 'PublicVoice – NewIndia',
    subtitle: 'Civic Governance Platform',
    liveUrl: 'https://publicvoice-frontend-production.up.railway.app/',
    category: 'Civic Tech · Governance',
    database: 'PostgreSQL',
    javaVersion: 'Java 17',
    featuredTag: 'PostgreSQL',
    summary:
      'A civic governance platform empowering citizens to report and track public infrastructure issues—including damaged roads, drainage failures, and water leakage—with duplicate-location validation and resolution tracking.',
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
    filterTags: ['All', 'PostgreSQL', 'Java 17'],
    accentColor: 'amber',
  },
  {
    id: 'eduadmit',
    index: '03',
    name: 'EduAdmit',
    subtitle: 'Student Admission Management Platform',
    liveUrl: 'https://studentadmissionmanagementplatform-production.up.railway.app/',
    category: 'Enterprise · Workflow',
    database: 'MySQL',
    javaVersion: 'Java',
    featuredTag: 'RBAC Workflows',
    summary:
      'A full-stack admission management platform automating student registration, online applications, document verification, merit-based ranking, reservation-based seat allocation, and admission payment workflows.',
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
    accentColor: 'sky',
  },
];

export const timelineItems = [
  {
    id: 'jspiders',
    type: 'Internship Experience',
    period: 'May 2026 – August 2026',
    title: 'ReactJS Trainee',
    organization: 'JSPIDERS (Q-Spiders), Bhubaneswar',
    meta: 'ReactJS Training Program · Offline',
    bullets: [
      'Completed practical ReactJS training focused on frontend application development and component-based architecture.',
      'Gained hands-on experience in developing reusable components and responsive user interfaces using ReactJS.',
    ],
    tags: ['React.js', 'Component Architecture', 'Responsive UI'],
  },
  {
    id: 'btech',
    type: 'Education',
    period: '2023 – 2027',
    title: 'Bachelor of Technology in Computer Science Engineering',
    organization: 'Hi-Tech Institute of Technology, Khordha',
    meta: 'Undergraduate Degree · Final Year',
    bullets: [
      'Focused on Core Java, Object-Oriented Programming, relational databases, web development, and full-stack software engineering.',
    ],
    tags: ['CSE', 'Java Full Stack', 'DBMS'],
  },
  {
    id: 'hsc',
    type: 'Education',
    period: '2021 – 2023',
    title: 'Higher Secondary',
    organization: 'Gadibramha Women’s College, Dhiasahi, Jagatsinghpur',
    meta: 'Pre-University Education',
    bullets: [
      'Built strong academic foundations prior to pursuing Computer Science Engineering.',
    ],
    tags: ['Higher Secondary', 'Jagatsinghpur'],
  },
];

export const certifications = [
  {
    id: 'cert-java',
    title: 'Java Programming Basics',
    issuer: 'Coursera',
    focus: 'Core Java syntax, OOP fundamentals, collections & exception handling',
  },
  {
    id: 'cert-web',
    title: 'Web Development Fundamentals',
    issuer: 'Udemy',
    focus: 'HTML5, CSS3, JavaScript & responsive web layout practices',
  },
  {
    id: 'cert-sql',
    title: 'SQL for Beginners',
    issuer: 'Great Learning',
    focus: 'Relational tables, queries, joins & database fundamentals',
  },
];

export const extracurricular = {
  title: 'Anveshna Exhibition',
  role: 'Team Contributor & Presenter',
  description:
    'Collaborated with team members on project development and presentation.',
  tags: ['Collaboration', 'Project Development', 'Technical Presentation'],
};
