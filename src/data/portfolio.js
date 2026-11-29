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
  // Real CV: public/Abdulrahman_Elattar_CV.pdf — served at /Abdulrahman_Elattar_CV.pdf.
  resumeUrl: '/Abdulrahman_Elattar_CV.pdf',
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
    description: 'The foundation behind every interface I build — semantic markup, modern JavaScript, and React components.',
    icon: 'code',
    accent: 'cyan',
    skills: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    id: 'styling',
    title: 'Styling & UI',
    description: 'Accessible, pixel-perfect interfaces shaped by thoughtful design systems and responsive layouts.',
    icon: 'palette',
    accent: 'indigo',
    skills: ['Tailwind CSS', 'Responsive Design', 'Accessibility', 'Figma'],
  },
  {
    id: 'workflow',
    title: 'Tools & Workflow',
    description: 'Building, integrating, and shipping clean code with a reliable developer workflow.',
    icon: 'terminal',
    accent: 'purple',
    skills: ['Vite', 'REST APIs', 'Git & GitHub', 'VS Code', 'Oxlint'],
  },
];

export const PROJECTS = [
  {
    id: 'masahati',
    title: 'Masahati',
    type: 'Web App · Dashboard',
    role: 'Front-End Developer',
    description:
      'A responsive, Arabic-first (RTL) coworking space booking platform and admin dashboard, featuring real-time slot reservations and role-based management.',
    stack: ['React', 'Tailwind CSS', 'Vite', 'REST API'],
    liveUrl: 'https://masahati.apps.taqat.academy',
    // No repository action on this card — Live Demo is the single CTA.
    githubUrl: null,
    image: '/masahati-preview.png',
    logo: '/masahati-logo.png',
  },
  {
    id: 'flavordash',
    title: 'FlavorDash — Digital Restaurant Menu & Ordering App',
    type: 'Web App · Ordering',
    role: 'Front-End Developer',
    description:
      'Interactive bilingual (EN/AR & RTL) digital restaurant menu and shopping cart web application featuring custom SVG food illustrations, real-time search and dietary/spice filters, a stateful cart reducer with promo codes (`DASH10`, `FREESHIP`), per-item customization notes, order history with one-click reorder, and `localStorage` persistence.',
    stack: ['React', 'Tailwind CSS', 'Vite', 'JavaScript (ES6+)', 'RTL / i18n', 'LocalStorage'],
    // Repository link points to the public profile; no live demo URL is published yet.
    liveUrl: null,
    githubUrl: 'https://github.com/Abdalrhman-Attar',
    image: '/flavordash-preview.png',
    logo: '/flavordash-logo.png',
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
