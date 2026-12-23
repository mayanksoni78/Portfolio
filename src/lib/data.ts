import type {
  PersonalInfo,
  SocialLink,
  Project,
  Skill,
  SkillCategoryGroup,
  Education,
  Achievement,
  ResearchPublication,
  NavItem,
} from '@/types';

export const personalInfo: PersonalInfo = {
  name: 'Mayank Soni',
  tagline: 'Full Stack Developer',
  bio: 'I am a Full Stack Developer and Computer Science undergraduate at IIIT Vadodara building scalable web applications and intelligent AI-powered systems with React, FastAPI, Node.js, LangGraph, and hybrid RAG pipelines, backed by strong competitive programming and DSA fundamentals.',
  email: 'mayanksoni7805@gmail.com',
  phone: '+91 9644480966',
  resumeUrl: '/Resume_Mayank_Soni.pdf',
  location: 'Ratlam, Madhya Pradesh, India',
};

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/mayanksoni78',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/mayanksoni78',
    icon: 'linkedin',
  },
  {
    name: 'X (Twitter)',
    url: 'https://x.com/mayank_07_soni',
    icon: 'twitter',
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/mayank_07_soni',
    icon: 'instagram',
  },
];

export const projects: Project[] = [
  {
    id: 'causely',
    title: 'Causely',
    subtitle: 'AI Incident Investigator',
    featured: true,
    badgeLabel: 'Featured',
    description:
      'An evidence-driven AI incident investigation platform that correlates application logs, database states, source code changes, and GitHub activity using an "Evidence First, Reasoning Second" approach.',
    highlights: [
      'Hybrid Retrieval: Combines BM25 keyword search, pgvector semantic search, and Cross-Encoder reranking.',
      'AI Investigation: LangGraph workflow for source planning, timeline reconstruction, verification, and confidence scoring.',
      'Integrations & Security: Connects GitHub, Grafana Loki, PostgreSQL, and MongoDB with multi-tenant access control.',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'Supabase PostgreSQL',
      'pgvector',
      'LangGraph',
      'Google Gemini',
      'RAG',
    ],
    githubUrl: 'https://github.com/mayanksoni78/Causely',
    liveUrl: '',
    image: '/images/projects/causely.jpg',
  },
  {
    id: 'car-rental-app',
    title: 'Car Rental Platform',
    subtitle: 'Real-Time Vehicle Reservation System',
    description:
      'A comprehensive full-stack vehicle booking engine designed for a seamless user experience. Engineered with robust JWT security, it features a dynamic multi-parameter search system and a highly optimized reservation workflow that strictly prevents real-time booking conflicts.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'OAuth', 'Razorpay'],
    highlights: [
      'Architected a robust booking engine with concurrent transaction handling to strictly prevent double-booking and schedule conflicts.',
      'Developed a high-performance search interface allowing users to instantly filter fleet inventory by availability, pricing, and location.',
      'Engineered a secure, role-based authentication and authorization flow utilizing JWT to protect user sessions and data.',
      'Designed a highly intuitive and responsive user interface, ensuring a flawless cross-device experience for browsing and managing rentals.',
    ],
    githubUrl: 'https://github.com/mayanksoni78/Car_Rental',
    liveUrl: 'https://car-rental-mu-ashy.vercel.app/',
    image: '/images/projects/car-rental.jpg',
  },
  {
    id: 'learnflex',
    title: 'LearnFlex',
    subtitle: 'Adaptive Entrance Exam Preparation Engine',
    description:
      'A scalable, full-stack educational platform built to streamline entrance exam preparation. It features a robust assessment engine, data-driven performance analytics, and personalized learning pathways that identify knowledge gaps to accelerate student progress.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT', 'OAuth'],
    highlights: [
      'Developed a sophisticated assessment engine with real-time performance tracking and automated grading modules.',
      'Architected adaptive learning algorithms that analyze user data to provide personalized study recommendations and target weak areas.',
      'Designed a high-concurrency backend API architecture capable of handling simultaneous user test submissions without data bottlenecks.',
      'Crafted a modern, mobile-responsive dashboard that improved user engagement metrics through intuitive navigation and clear progress visualization.',
    ],
    githubUrl: 'https://github.com/mayanksoni78/Learn_Flex',
    liveUrl: 'https://learn-flex-yw72.vercel.app/HomePage',
    image: '/images/projects/learnflex.png',
  },
  {
    id: 'gameon',
    title: 'GameOn',
    subtitle: 'Modern Multi-Game Web Platform',
    description:
      'A feature-rich gaming platform offering a collection of classic arcade and puzzle games with a unified premium UI, responsive gameplay, real-time score tracking, and seamless cross-device controls. Built with modern web technologies to deliver a smooth and engaging gaming experience.',
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'Tailwind CSS',
      'JavaScript',
    ],
    highlights: [
      'Designed and developed a scalable full-stack gaming platform featuring multiple interactive games with a consistent premium user experience.',
      'Built a secure backend using Node.js, Express.js, and MongoDB for user authentication, leaderboard management, score tracking, and player progress.',
      'Implemented responsive desktop and mobile controls, including keyboard support, touch gestures, and optimized gameplay across devices.',
      'Engineered reusable React components, RESTful APIs, and modern UI architecture with smooth animations, glassmorphism design, and real-time game state management.',
    ],
    githubUrl: 'https://github.com/mayanksoni78/GameOn',
    liveUrl: '',
    image: '/images/projects/gameon.jpg',
  },
  {
    id: 'air-canvas',
    title: 'Air Canvas',
    subtitle: 'Real-Time Gesture Drawing Application',
    description:
      'An interactive Computer Vision application that enables users to draw virtually using real-time hand gestures. Built with MediaPipe and OpenCV, the system delivers smooth, touchless drawing through accurate hand tracking and gesture recognition.',
    techStack: [
      'Python',
      'OpenCV',
      'MediaPipe',
      'NumPy',
      'OOP',
    ],
    highlights: [
      'Developed a real-time hand tracking system using MediaPipe to detect and process all 21 hand landmarks with high accuracy.',
      'Engineered an intelligent gesture recognition pipeline that maps a single index finger to drawing mode and two-finger gestures to color selection and UI interaction.',
      'Implemented a responsive virtual canvas featuring multi-color selection, smooth stroke rendering, and an intuitive gesture-controlled eraser.',
      'Optimized live webcam frame processing with OpenCV and NumPy to deliver low-latency performance and a seamless drawing experience.',
    ],
    githubUrl: 'https://github.com/mayanksoni78/Air_Canvas_OpenCV',
    liveUrl: '',
    image: '/images/projects/aircanvas.png',
  },
];

export const skillCategories: SkillCategoryGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: [
      { name: 'C++', iconKey: 'cpp' },
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'SQL', iconKey: 'sql' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: [
      { name: 'React.js', iconKey: 'react' },
      { name: 'React Native', iconKey: 'react-native' },
      { name: 'Expo', iconKey: 'expo' },
      { name: 'Next.js', iconKey: 'nextjs' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    skills: [
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'FastAPI', iconKey: 'fastapi' },
      { name: 'REST APIs', iconKey: 'rest-api' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'Supabase', iconKey: 'supabase' },
      { name: 'pgvector', iconKey: 'pgvector' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    skills: [
      { name: 'Retrieval-Augmented Generation (RAG)', iconKey: 'rag' },
      { name: 'LangGraph', iconKey: 'langgraph' },
      { name: 'BM25', iconKey: 'bm25' },
      { name: 'Vector Search', iconKey: 'vector-search' },
      { name: 'Cross-Encoder Reranking', iconKey: 'reranking' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'JWT Authentication', iconKey: 'jwt' },
      { name: 'Razorpay API', iconKey: 'razorpay' },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    skills: [
      { name: 'Data Structures & Algorithms', iconKey: 'dsa' },
      { name: 'Object-Oriented Programming', iconKey: 'oop' },
      { name: 'DBMS', iconKey: 'dbms' },
      { name: 'Operating Systems', iconKey: 'os' },
      { name: 'Computer Networks', iconKey: 'networks' },
    ],
  },
];

export const skills: Skill[] = skillCategories.flatMap((group) =>
  group.skills.map((item) => ({
    name: item.name,
    category:
      group.id === 'languages'
        ? 'language'
        : group.id === 'databases'
          ? 'database'
          : group.id === 'tools'
            ? 'tool'
            : group.id,
  }))
);

export const education: Education[] = [
  {
    institution: 'Indian Institute of Information Technology (IIIT), Vadodara',
    degree: 'B.Tech in Computer Science and Engineering',
    duration: '2024 — Present',
    grade: '',
    description:
      'Coursework: Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems',
  },
];

export const leetcodeConfig = {
  username: 'mayanksoni78',
  profileUrl: 'https://leetcode.com/u/mayanksoni78/',
};

export const achievements: Achievement[] = [
  {
    id: 'trio-code-jam-2026',
    title: 'Winner – Trio Code Jam 2026',
    description:
      'Winner of Trio Code Jam 2026, a competitive programming contest organized as part of Cerebro, the technical fest of IIIT Vadodara.',
    badge: 'Contest Winner',
    year: '2026',
    highlight: true,
    iconType: 'trophy',
    certificateUrl: '/images/achievements/trio-code-jam-2026.jpeg',
  },
  {
    id: 'overall-dsa',
    title: 'DSA & Problem Solving',
    description:
      'Solved 1200+ DSA problems across LeetCode, CodeChef, Codeforces, and GeeksforGeeks, demonstrating strong algorithmic and problem-solving skills.',
    stat: '1200+',
    badge: 'Problems Solved',
    iconType: 'code',
  },
];

export const codeforcesConfig = {
  username: 'mayanksoni78',
  profileUrl: 'https://codeforces.com/profile/mayanksoni78',
};

export const codechefConfig = {
  username: 'mayanksoni78',
  profileUrl: 'https://www.codechef.com/users/mayanksoni78',
};

export const geeksforGeeksConfig = {
  username: 'mayanksoni78',
  profileUrl: 'https://www.geeksforgeeks.org/user/mayanksoni78/',
};

export const researchPublications: ResearchPublication[] = [
  {
    id: 'mathlens-2026',
    title:
      'From Pixels to Light Rays: Exploring Matrix Operations and Transformations Through Interactive Visualizations - MathLens: An Educational Application for Learning Linear Algebra',
    authors: ['Krishana Yadav', 'Naman Kumar', 'Mayank Soni', 'Payal Wadhwa'],
    highlightAuthor: 'Mayank Soni',
    description: [
      'In this article, we introduce MathLens: Interactive Mathematics & Linear Algebra Lab, an educational application designed to explore matrices and their transformations through digital images and extend them to elementary ray optics.',
      'Beginning with grayscale and color pixel representations, the application gradually explores the effect of geometric transformations and various matrix operations, including addition, subtraction, multiplication, determinants, and inverses, on image pixels, which is further extended to the reflection of light rays by plane mirrors in ray optics.',
      'By connecting numerical representations, geometric transformations, and physical phenomena within a single progressive sequence, MathLens offers a visually motivated approach that can complement conventional learning of linear algebra.',
    ],
    arxivId: '2611.38854',
    subjectLine: 'Physics > Physics Education',
    submissionDate: '28 November 2026',
    repository: 'arXiv',
    category: 'Physics Education',
    version: 'v1',
    status: 'arXiv Preprint',
    paperUrl: 'https://arxiv.org/abs/2611.38854',
    pdfUrl: 'https://arxiv.org/pdf/2611.38854',
    liveDemoUrl: 'https://mathlens-kappa.vercel.app/',
    clarificationNote: 'Preprint available on arXiv; not yet published in a journal.',
  },
];

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const leadership = [
  {
    role: 'Lead',
    organization: 'IIITV Cultural Committee',
    duration: '2024 — 2026',
    points: [
      'Led sponsorship outreach and corporate communication strategies for large-scale events, securing partnerships for 1000+ participants.',
      'Directed end-to-end event planning, including rigorous budget management, logistics coordination, and team supervision for cultural fests.',
    ],
  },
  {
    role: 'Core Member',
    organization: 'IIITV Academics Committee',
    duration: '2024 — 2026',
    points: [
      'Spearheaded the design, content strategy, and publication of the official 2025 Institute Magazine as a core member of the Editorial Club.',
      'Facilitated academic workshops and departmental outreach to bridge communication between students and faculty.',
    ],
  },
];
