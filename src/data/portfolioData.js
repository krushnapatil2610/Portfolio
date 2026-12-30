import profilePortrait from '../assets/profile/profile-portrait.jpg';
import profileLandscape from '../assets/profile/profile-landscape.jpg';

import gitGithubWorkshop from '../assets/canva/git-github-workshop.png';
import garbaFacultyPass from '../assets/canva/garba-night-faculty-pass.jpg';
import garbaStudentPass from '../assets/canva/garba-night-student-pass.jpg';
import silentLeadershipPoster from '../assets/canva/silent-leadership-poster.jpg';
import reflectionHeadAnnouncement from '../assets/canva/reflection-head-announcement.jpg';
import sunshinePodcastCover from '../assets/canva/sunshine-podcast-cover.jpg';
import aarambhPoster from '../assets/canva/aarambh-26-poster.jpg';

import libraryUxCaseStudy from '../assets/figma/library-ux-case-study.png';
import jiohotstarConcept from '../assets/figma/jiohotstar-ui-concept.png';

export const personalInfo = {
  name: 'Krushna Patil',
  monogram: 'K',
  identities: ['Developer', 'Designer', 'Creative Thinker'],
  tagline: 'Building ideas into meaningful digital experiences.',
  supportingText:
    "I'm an Information Technology student passionate about development, design and creating digital experiences that combine functionality with creativity.",
  rotatingRoles: [
    'Frontend Developer',
    'UI/UX Enthusiast',
    'Creative Designer',
    'Problem Solver',
  ],
  availability: 'Open to Internships',
  location: 'Shirpur, dist. Dhule, Maharashtra',
  college: 'R. C. Patel Institute of Technology, Shirpur',
  resume: {
    url: '/Krushna_Patil_Resume.pdf',
    fileName: 'Krushna_Patil_Resume.pdf',
  },
  images: {
    heroPortrait: profilePortrait,
    aboutPortrait: profileLandscape,
  },
};

export const contactInfo = {
  heading: "Have an idea? Let's create something meaningful.",
  description:
    "Have an idea, opportunity, or collaboration in mind? I'd love to connect.",
  primaryEmail: 'krushnapatil9497@gmail.com',
  alternateEmail: 'krushnapatil370037@gmail.com',
  phoneDisplay: '+91 8237003778',
  phoneHref: '+918237003778',
  social: {
    github: 'https://github.com/krushnapatil2610',
    geeksforgeeks: 'https://www.geeksforgeeks.org/profile/krushnapaou7w',
    leetcode: 'https://leetcode.com/u/krushna_patil2610/',
    codechef: 'https://www.codechef.com/users/krushna_patil',
    // Editable placeholder: paste your actual LinkedIn profile URL here when ready
    linkedin: '',
  },
};

export const aboutData = {
  paragraphs: [
    "I'm Krushna Patil, a third-year Information Technology engineering student at R. C. Patel Institute of Technology, Shirpur.",
    'I enjoy exploring the intersection of technology and creativity. From developing web applications and solving programming challenges to designing interfaces and organizing college events, I love turning ideas into meaningful experiences.',
    "I'm interested in frontend development, UI/UX design, problem-solving and continuously learning new technologies.",
    'I believe great digital products are not just functional; they should also be intuitive, accessible and visually engaging.',
  ],
  education: {
    degree: 'B.Tech in Information Technology',
    institution: 'R. C. Patel Institute of Technology, Shirpur',
    location: 'Shirpur, Maharashtra',
    duration: '2024–2028',
  },
  highlights: [
    {
      label: 'Core Interests',
      items: ['Frontend Development', 'UI/UX Design', 'Algorithmic Problem-Solving'],
    },
    {
      label: 'Key Strengths',
      items: ['Teamwork & Communication', 'Creative Direction', 'Technical Ownership'],
    },
    {
      label: 'Creative Activities',
      items: ['Brand & Event Posters', 'Hosting 15+ Campus Events', 'Community Initiatives'],
    },
  ],
};

// Verified directly against Resume/Krushna Patil.pdf
export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Languages used for software development and algorithmic problem solving.',
    items: ['Java', 'C', 'Python', 'JavaScript'],
  },
  {
    id: 'web',
    title: 'Web Development',
    description: 'Building responsive, accessible interfaces and full-stack web applications.',
    items: ['HTML5', 'CSS3', 'React.js', 'Node.js', 'Express.js'],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Structured relational storage and real-time cloud data backends.',
    items: ['MySQL', 'Firebase'],
  },
  {
    id: 'design',
    title: 'Design',
    description: 'From early wireframes and interactive prototypes to visual branding and print.',
    items: [
      'Figma',
      'Canva',
      'Adobe Photoshop',
      'Wireframing',
      'Prototyping',
      'Typography',
      'Color Theory',
      'Branding',
      'Poster Design',
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    description: 'Version control, cloud deployment, API testing, and everyday workflows.',
    items: ['Git', 'GitHub', 'Vercel', 'VS Code', 'Postman'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    description: 'Foundational computer science principles applied across engineering projects.',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Computer Networks',
    ],
  },
];

// Verified projects (omitting TimeTappers until completed; marking Notion app as In Progress)
export const projectsData = [
  {
    id: 'ai-note-taking-app',
    title: 'AI-Powered Note-Taking Application',
    category: 'Hackathon Project',
    status: '2nd Runner-Up · D.Y. Patil Mumbai',
    summary:
      'An AI-powered notes application developed during a hackathon to make note-taking and information management easier.',
    details:
      'Built under hackathon constraints to improve personal productivity and learning workflows, combining structured note storage with AI-assisted organization and user authentication. Secured 2nd Runner-Up at the D.Y. Patil University Mumbai Hackathon.',
    technologies: [
      'React',
      'Vite',
      'Firebase Authentication',
      'Firestore',
      'OpenAI API',
      'Vercel',
    ],
    liveUrl: null,
    githubUrl: null,
    screenshot: null,
    visualType: 'notes-blueprint',
  },
  {
    id: 'codecore-website',
    title: 'CodeCore IT Club Official Website',
    category: 'Web Development',
    status: 'Live Production Site',
    summary:
      'Official website for the CodeCore IT Club at R. C. Patel Institute of Technology, showcasing club information, activities, events, and technical initiatives.',
    details:
      'Designed and developed the official web presence for the CodeCore Club with a responsive interface and organized sections for club details, events, activities, and team identity—prioritizing usability and clean visual presentation.',
    technologies: ['Web Development', 'Responsive Design', 'Vercel'],
    liveUrl: 'https://codecore-rcpit.vercel.app',
    githubUrl: null,
    screenshot: null,
    visualType: 'codecore-live-card',
    missingMediaNote: 'Visit the live deployment at codecore-rcpit.vercel.app',
  },
  {
    id: 'recursive-min-max-finder',
    title: 'Recursive Min-Max Finder',
    category: 'DSA Visualization',
    status: 'Algorithmic Project',
    summary:
      'An educational algorithm visualization project demonstrating maximum and minimum element detection using recursion and divide-and-conquer techniques.',
    details:
      'Implements a recursive divide-and-conquer approach to locate minimum and maximum array elements while visually breaking down recursive call steps and presenting time and space complexity analysis.',
    technologies: [
      'Data Structures & Algorithms',
      'Divide & Conquer',
      'Recursion Visualization',
      'Complexity Analysis',
    ],
    liveUrl: null,
    githubUrl: null,
    screenshot: null,
    visualType: 'recursion-tree',
  },
  {
    id: 'notion-productivity-app',
    title: 'Notion-Inspired Productivity Application',
    category: 'Web Development',
    status: 'In Progress',
    summary:
      'A Notion-inspired productivity application with a clean and responsive interface for creating, editing, organizing, and managing digital notes.',
    details:
      'Documented in resume with a focus on structured content management and ease of navigation. Currently marked as In Progress while full repository links and expanded feature details are finalized.',
    technologies: ['Web Development', 'Responsive UI', 'Content Organization'],
    liveUrl: null,
    githubUrl: null,
    screenshot: null,
    visualType: 'notion-blueprint',
    inProgress: true,
  },
];

// Verified directly against Resume/Krushna Patil.pdf
export const achievementsData = [
  {
    id: 'dy-patil-hackathon',
    badge: 'Hackathon Honor',
    metric: '2nd Runner-Up',
    title: 'D.Y. Patil University Mumbai Hackathon',
    description:
      'Secured 2nd Runner-Up for developing an AI-powered note-taking application focused on improving productivity and learning.',
    icon: 'trophy',
  },
  {
    id: 'design-dive',
    badge: 'Design Competition',
    metric: '2nd Runner-Up',
    title: 'Design Dive, SVKM Dhule',
    description:
      'Recognized for creative design, innovation, and problem-solving skills in a competitive design challenge.',
    icon: 'award',
  },
  {
    id: 'codechef-metric',
    badge: 'Competitive Programming',
    metric: '2,000+ Problems',
    title: 'CodeChef Problem Solving',
    description:
      'Solved 2,000+ problems on CodeChef, building strong consistency in algorithms and competitive coding.',
    icon: 'code',
  },
  {
    id: 'gfg-metric',
    badge: 'DSA Practice',
    metric: '50+ Problems',
    title: 'GeeksforGeeks',
    description:
      'Solved 50+ problems on GeeksforGeeks across core data structures and algorithmic patterns.',
    icon: 'terminal',
  },
  {
    id: 'leetcode-metric',
    badge: 'Interview Prep',
    metric: '30+ Problems',
    title: 'LeetCode',
    description:
      'Solved 30+ problems on LeetCode, strengthening algorithmic thinking and structured problem-solving skills.',
    icon: 'braces',
  },
  {
    id: 'campus-leadership',
    badge: 'Campus Leadership',
    metric: '15+ Events',
    title: 'Technical & Cultural Event Hosting',
    description:
      'Led and hosted 15+ technical and cultural events on campus, coordinating teams, participants, and event execution.',
    icon: 'sparkles',
  },
];

export const leadershipData = [
  {
    id: 'codecore-cohead',
    organization: 'CodeCore IT Club',
    role: 'Co-Head',
    period: 'R. C. Patel Institute of Technology',
    description:
      'Contribute to the technical community through initiatives focused on Data Structures and Algorithms and Web Development.',
    responsibilities: [
      'Team coordination',
      'Event planning',
      'Documentation',
      'Outreach',
      'Creative initiatives',
    ],
  },
  {
    id: 'event-hosting',
    organization: 'Campus Community & Student Clubs',
    role: 'Event Host & Coordinator · 15+ Events',
    period: 'Verified in Resume',
    description:
      'Led and hosted 15+ technical and cultural events on campus, coordinating teams, participants, and seamless stage-to-logistics execution.',
    responsibilities: [
      'Public speaking & communication',
      'Cross-team leadership',
      'Event coordination & scheduling',
      'Creative problem-solving',
      'Audience & participant engagement',
    ],
  },
];

export const codingJourneyData = {
  title: 'My Coding Journey',
  subtitle: 'Learning, solving, and growing one problem at a time.',
  profiles: [
    {
      id: 'github',
      name: 'GitHub',
      username: '@krushnapatil2610',
      url: 'https://github.com/krushnapatil2610',
      stat: 'Open Source & Projects',
      description:
        'Exploring repositories, web development builds, and collaborative code experiments.',
      brandColor: '#29252D',
      brandDarkColor: '#F5F0F5',
    },
    {
      id: 'codechef',
      name: 'CodeChef',
      username: '@krushna_patil',
      url: 'https://www.codechef.com/users/krushna_patil',
      stat: '2,000+ Problems Solved',
      description:
        'Consistent competitive programming practice sharpening speed, logic, and edge-case thinking.',
      brandColor: '#7B4F2C',
      brandDarkColor: '#E2B38A',
    },
    {
      id: 'geeksforgeeks',
      name: 'GeeksforGeeks',
      username: 'krushnapaou7w',
      url: 'https://www.geeksforgeeks.org/profile/krushnapaou7w',
      stat: '50+ Problems Solved',
      description:
        'Strengthening core Data Structures, Algorithms, and CS fundamentals across curated challenges.',
      brandColor: '#2F8D46',
      brandDarkColor: '#69D183',
    },
    {
      id: 'leetcode',
      name: 'LeetCode',
      username: '@krushna_patil2610',
      url: 'https://leetcode.com/u/krushna_patil2610/',
      stat: '30+ Problems Solved',
      description:
        'Practicing structured problem-solving patterns, recursion, arrays, trees, and complexity trade-offs.',
      brandColor: '#D98218',
      brandDarkColor: '#F6B152',
    },
  ],
};

export const designGalleryItems = [
  {
    id: 'library-ux-case-study',
    title: 'Library UX Improvements — RCPIT Knowledge Hub',
    tool: 'Figma',
    category: 'UI/UX Case Study',
    image: libraryUxCaseStudy,
    width: 2200,
    height: 690,
    description:
      'End-to-end campus library UI/UX case study spanning Student Dashboard, Explore Books catalog & filters, My Library borrowing tracker, Librarian Administration overview, empty/confirmation states, and design system foundations.',
    tags: ['UI/UX Design', 'Design System', 'Dashboard', 'Prototyping'],
    pdfs: [
      { label: 'Project Cover (PDF)', href: '/figma-pdfs/Project Cover.pdf' },
      { label: 'Student Dashboard (PDF)', href: '/figma-pdfs/Student Dashboard.pdf' },
      { label: 'Explore Books (PDF)', href: '/figma-pdfs/Explore Books.pdf' },
      { label: 'My Library (PDF)', href: '/figma-pdfs/My Library.pdf' },
      { label: 'Librarian Dashboard (PDF)', href: '/figma-pdfs/Librarian Dashboard.pdf' },
    ],
  },
  {
    id: 'jiohotstar-ui-concept',
    title: 'JioHotstar Streaming App — Mobile UI Concept',
    tool: 'Figma',
    category: 'Mobile UI Prototype',
    image: jiohotstarConcept,
    width: 843,
    height: 845,
    description:
      'Mobile streaming interface exploration featuring personalized recommendations, stacked featured cards, continue-watching shelf, and dark-surface media hierarchy.',
    tags: ['Mobile UI', 'Figma', 'Entertainment App'],
  },
  {
    id: 'git-github-workshop',
    title: 'Git & GitHub 3-Day Workshop Banner',
    tool: 'Canva',
    category: 'Event Branding',
    image: gitGithubWorkshop,
    width: 1600,
    height: 900,
    description:
      'Promotional event banner designed for ACM Student Chapter & Google Developer Group on Campus RCPIT for a 3-day foundational Git & GitHub workshop.',
    tags: ['Poster Design', 'Tech Event', 'GDG / ACM'],
  },
  {
    id: 'silent-leadership-poster',
    title: 'The Art of Silent Leadership — Farewell Tribute',
    tool: 'Canva',
    category: 'Editorial Poster',
    image: silentLeadershipPoster,
    width: 1200,
    height: 1600,
    description:
      'Editorial tribute poster combining oversized display typography, script overlays, filmstrip memory collages, and warm gradient framing.',
    tags: ['Typography', 'Editorial Layout', 'Reflection Club'],
  },
  {
    id: 'reflection-head-announcement',
    title: 'Reflection RCPIT 2026–27 — Leadership Reveal',
    tool: 'Canva',
    category: 'Social Media Graphic',
    image: reflectionHeadAnnouncement,
    width: 1278,
    height: 1600,
    description:
      'Dynamic social media announcement graphic with angled typographic ribbons, cutout framing, and bold burgundy-and-cream contrast.',
    tags: ['Social Media', 'Branding', 'Cutout Collage'],
  },
  {
    id: 'sunshine-podcast-cover',
    title: 'Weekly Dose of Sunshine Diary — Podcast Cover',
    tool: 'Canva',
    category: 'Podcast & Cover Art',
    image: sunshinePodcastCover,
    width: 1120,
    height: 1400,
    description:
      'Podcast cover artwork blending torn-paper textures, stacked golden display type, microphone illustration, and crisp host portrait framing.',
    tags: ['Cover Art', 'Canva', 'Typography'],
  },
  {
    id: 'garba-night-faculty-pass',
    title: 'Garba Night 2K26 — Faculty Entry Pass',
    tool: 'Canva',
    category: 'Print & Ticket Design',
    image: garbaFacultyPass,
    width: 1800,
    height: 582,
    description:
      'Custom printable event pass with perforated stub, festive illustration, decorative typography, and dual-club branding for Reflection Club & Astitva.',
    tags: ['Print Design', 'Event Pass', 'Branding'],
  },
  {
    id: 'garba-night-student-pass',
    title: 'Garba Night 2K26 — Student Entry Pass',
    tool: 'Canva',
    category: 'Print & Ticket Design',
    image: garbaStudentPass,
    width: 1800,
    height: 582,
    description:
      'Matching Student Pass variant from the Garba Night 2K26 pass system, tailored with distinct daylight palette nuances and tear-off entry token.',
    tags: ['Print Design', 'Event Pass', 'System Variant'],
  },
  {
    id: 'aarambh-26-poster',
    title: "Aarambh'26 — Campus Orientation Poster",
    tool: 'Canva',
    category: 'Event Poster',
    image: aarambhPoster,
    width: 1250,
    height: 1875,
    description:
      "Vertical orientation-format campus event poster for Aarambh'26 at Bhandari Hall, RCPIT, featuring atmospheric concert lighting and bold typography.",
    tags: ['Poster Design', 'Campus Event', 'Reflection Club'],
  },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'coding-journey', label: 'Coding' },
  { id: 'design-gallery', label: 'Designs' },
  { id: 'contact', label: 'Contact' },
];
