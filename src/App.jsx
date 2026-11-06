import { useEffect, useRef, useState } from 'react';
import {
  Code2,
  Terminal,
  Layers,
  Mail,
  ExternalLink,
  Download,
  Menu,
  X,
  FileText,
  Send,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './components/BrandIcons.jsx';

// ---------------------------------------------------------------------------
// Placeholder content — swap these for real values when available.
// ---------------------------------------------------------------------------
const CONTACT_EMAIL = 'abdulrahman@example.com';
const GITHUB_URL = 'https://github.com';
const LINKEDIN_URL = 'https://linkedin.com';
const CV_NOTICE = 'My CV is being updated — check back soon.';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 4000);
  };

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const handleResumeClick = () => {
    setMobileMenuOpen(false);
    // To enable a real download, drop your CV at `public/resume.pdf`
    // and replace this handler with: <a href="/resume.pdf" download>.
    showToast(CV_NOTICE);
  };

  const skills = {
    frontend: [
      { name: 'React', level: '90%' },
      { name: 'JavaScript (ES6+)', level: '92%' },
      { name: 'HTML5', level: '95%' },
      { name: 'CSS3', level: '90%' },
      { name: 'Tailwind CSS', level: '95%' },
      { name: 'Vite', level: '85%' },
    ],
    tools: [
      { name: 'Git & GitHub', level: '90%' },
      { name: 'Figma', level: '80%' },
      { name: 'VS Code', level: '95%' },
      { name: 'OpenCode CLI', level: '85%' },
    ],
  };

  const projects = [
    {
      id: 1,
      title: 'Masahati (مساحاتي)',
      description:
        'A comprehensive web application and admin dashboard for coworking space reservations and management, featuring dynamic slot booking and management tools.',
      stack: ['React', 'Tailwind CSS', 'REST API'],
      liveUrl: 'https://masahati.apps.taqat.academy/',
      githubUrl: 'https://github.com',
      image:
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      title: 'Interactive Web Applications',
      description:
        'Lightweight dynamic tools and interactive components focused on UI animations, fluid layouts, and smooth user experience.',
      stack: ['JavaScript', 'HTML5', 'CSS3'],
      liveUrl: '#',
      githubUrl: 'https://github.com',
      image:
        'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSubmitted(true);
    e.target.reset();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#home"
            className="text-xl font-bold bg-linear-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent flex items-center gap-2"
          >
            <Terminal className="w-6 h-6 text-cyan-400" />
            <span>Abdulrahman.dev</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-cyan-400 transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">
              Contact
            </a>
            <button
              type="button"
              onClick={handleResumeClick}
              className="flex items-center gap-2 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-4 py-2 rounded-lg hover:bg-cyan-500/20 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden text-slate-300 hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-col gap-4">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-300 hover:text-cyan-400"
            >
              About
            </a>
            <a
              href="#skills"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-300 hover:text-cyan-400"
            >
              Skills
            </a>
            <a
              href="#projects"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-300 hover:text-cyan-400"
            >
              Projects
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-300 hover:text-cyan-400"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={handleResumeClick}
              className="flex items-center justify-center gap-2 bg-cyan-500 text-slate-950 font-semibold px-4 py-2 rounded-lg cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-32 pb-20 md:pt-44 md:pb-32 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12"
      >
        <div className="flex-1 space-y-6 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Software Engineer &amp; Front-End Developer
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Hi, I&apos;m{' '}
            <span className="bg-linear-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
              Abdulrahman Elattar
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
            Passionate Software Engineer specializing in building modern, performant, and
            user-centric web applications and user interfaces.
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
            <a
              href="#contact"
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-cyan-500/25 flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </a>
            <button
              type="button"
              onClick={handleResumeClick}
              className="bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold px-6 py-3 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              Download CV
            </button>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-linear-to-r from-cyan-500 to-indigo-500 rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center overflow-hidden shadow-2xl">
            <div className="text-center p-6 space-y-3">
              <Code2 className="w-16 h-16 text-cyan-400 mx-auto animate-pulse" />
              <div className="text-sm font-bold text-slate-300">Abdulrahman Elattar</div>
              <div className="text-xs text-slate-500">React &amp; Tailwind Enthusiast</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-900">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">
              About Me
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">
              Driven by clean code and immersive digital experiences
            </h2>
            <p className="text-slate-400 leading-relaxed">
              I am a dedicated software engineer with a strong foundation in modern front-end
              architectures. My journey is fueled by a desire to transform complex requirements
              into clean, scalable, and intuitive user interfaces.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Whether working with React, optimizing Tailwind utility classes, or deploying
              applications, I prioritize performance, accessibility, and high-quality design
              standards.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-slate-900/50 border border-slate-800/80 rounded-2xl space-y-2">
              <div className="text-3xl font-extrabold text-cyan-400">Front-End</div>
              <p className="text-sm text-slate-400">
                Specialized in responsive web apps &amp; design systems.
              </p>
            </div>
            <div className="p-6 bg-slate-900/50 border border-slate-800/80 rounded-2xl space-y-2">
              <div className="text-3xl font-extrabold text-indigo-400">Modern Stack</div>
              <p className="text-sm text-slate-400">Vite, React, Tailwind, and Git workflows.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack / Skills Section */}
      <section id="skills" className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-900">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
          <div className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">
            Expertise
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">Tech Stack &amp; Skills</h2>
          <p className="text-slate-400">
            The core technologies and tools I utilize to bring ideas to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-900/40 border border-slate-800/80 p-8 rounded-3xl space-y-6">
            <div className="flex items-center gap-3 text-cyan-400 font-semibold text-lg">
              <Layers className="w-5 h-5" />
              <h3>Front-End Technologies</h3>
            </div>
            <div className="space-y-4">
              {skills.frontend.map((skill, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-300">{skill.name}</span>
                    <span className="text-slate-500">{skill.level}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-cyan-500 to-indigo-500 rounded-full"
                      style={{ width: skill.level }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800/80 p-8 rounded-3xl space-y-6">
            <div className="flex items-center gap-3 text-indigo-400 font-semibold text-lg">
              <Terminal className="w-5 h-5" />
              <h3>Tools &amp; Design</h3>
            </div>
            <div className="space-y-4">
              {skills.tools.map((skill, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-300">{skill.name}</span>
                    <span className="text-slate-500">{skill.level}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-indigo-500 to-purple-500 rounded-full"
                      style={{ width: skill.level }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-900">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
          <div className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">
            Portfolio
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
          <p className="text-slate-400">
            A selection of recent web applications and interactive interfaces.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden hover:border-cyan-500/40 transition-all duration-300 flex flex-col group"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-transparent to-transparent"></div>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{project.description}</p>
                </div>
                <div className="space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-slate-800 text-cyan-300 text-xs font-medium rounded-full border border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-800/80">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-900">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">
              Get In Touch
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">
              Let&apos;s build something amazing together
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Have a project in mind, a question, or just want to connect? Drop a message or reach
              out through my social channels.
            </p>
            <div className="space-y-4 pt-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-3 text-slate-300 hover:text-cyan-400 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <span>{CONTACT_EMAIL}</span>
              </a>
              <div className="flex items-center gap-4 pt-2">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl">
            {contactSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
                <CheckCircle2 className="w-12 h-12 text-cyan-400 animate-bounce" />
                <h3 className="text-xl font-bold">Message Sent!</h3>
                <p className="text-slate-400 text-sm">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setContactSubmitted(false)}
                  className="text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-300">
                    Your Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    required
                    placeholder="Let's talk about..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold py-3 rounded-xl transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-900 text-center text-sm text-slate-500">
        <p>© 2026 Abdulrahman Elattar. Built with React &amp; Tailwind CSS.</p>
      </footer>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-3rem)] max-w-sm"
        >
          <div className="flex items-start gap-3 bg-slate-900 border border-cyan-500/40 text-slate-200 px-4 py-3 rounded-xl shadow-xl shadow-cyan-500/10">
            <FileText className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <p className="text-sm leading-relaxed">{toast}</p>
            <button
              type="button"
              onClick={() => setToast('')}
              aria-label="Dismiss notification"
              className="ml-auto text-slate-500 hover:text-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
