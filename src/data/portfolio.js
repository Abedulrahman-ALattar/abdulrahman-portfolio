// ---------------------------------------------------------------------------
// Central portfolio data.
// Update these values instead of editing JSX throughout the app.
// ---------------------------------------------------------------------------

export const CONTACT = {
  email: 'abed10102000r@gmail.com',
  // Primary email action: open a prefilled Gmail compose in a new tab.
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=abed10102000r@gmail.com',
  github: 'https://github.com/Abdalrhman-Attar',
  linkedin: 'https://www.linkedin.com/in/abdulrahman-elattar-23b562240/',
  // Real CV: public/Abdulrahman_Elattar_CV.docx — served at /Abdulrahman_Elattar_CV.docx.
  resumeUrl: '/Abdulrahman_Elattar_CV.docx',
};

export const PROFILE = {
  name: 'Abdulrahman Elattar',
  initials: 'AE',
  role: 'Front-End Software Engineer',
  specialties: 'React & Tailwind CSS',
  location: 'Gaza — Palestine',
  availability: 'Available for Opportunities',
  // Curated pills shown in the hero highlight card.
  stack: ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'Vite', 'REST APIs'],
};

export const SKILL_GROUPS = [
  {
    id: 'core',
    title: 'Core Front-End',
    description: 'The foundation behind every interface I build.',
    icon: 'code',
    accent: 'cyan',
    skills: ['React', 'JavaScript (ES6+)', 'REST APIs', 'HTML5', 'CSS3'],
  },
  {
    id: 'styling',
    title: 'Styling & UI',
    description: 'Design systems and pixel-perfect responsive layouts.',
    icon: 'palette',
    accent: 'indigo',
    skills: ['Tailwind CSS', 'Responsive Design', 'Figma', 'Accessibility'],
  },
  {
    id: 'workflow',
    title: 'Tools & Workflow',
    description: 'Shipping clean code with a reliable developer workflow.',
    icon: 'terminal',
    accent: 'purple',
    skills: ['Vite', 'Git & GitHub', 'VS Code', 'Oxlint'],
  },
];

export const PROJECTS = [
  {
    id: 'masahati',
    title: 'Masahati',
    type: 'Web App · Dashboard',
    role: 'Front-End Developer',
    description:
      'A responsive, Arabic-first (RTL) coworking space booking platform and admin dashboard built at TAQAT Academy, featuring real-time slot reservations and role-based management.',
    stack: ['React', 'Tailwind CSS', 'Vite', 'REST API'],
    liveUrl: 'https://masahati.apps.taqat.academy',
    // No public Masahati repository yet — link to the GitHub profile for now.
    githubUrl: 'https://github.com/Abdalrhman-Attar',
    image: '/masahati-preview.png',
    logo: '/masahati-logo.png',
  },
  {
    id: 'interactive-web-apps',
    title: 'Interactive Web Applications',
    type: 'UI Playground',
    role: 'Front-End Developer',
    description:
      'Lightweight dynamic tools and interactive components focused on UI animations, fluid layouts, and smooth user experience.',
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    liveUrl: null,
    // Action links stay hidden until a public URL is available.
    githubUrl: null,
    image:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
  },
];
