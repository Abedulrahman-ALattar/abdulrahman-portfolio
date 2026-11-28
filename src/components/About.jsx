export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl border-t border-slate-900 px-6 py-20">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="space-y-6">
          <div className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            About Me
          </div>
          <h2 className="text-3xl font-bold md:text-4xl">
            Driven by clean code and immersive digital experiences
          </h2>
          <p className="leading-relaxed text-slate-400">
            I am a dedicated Front-End Software Engineer based in Gaza, Palestine, with a strong
            foundation in modern front-end architectures. My journey is fueled by a desire to
            transform complex requirements into clean, scalable, and intuitive user interfaces.
          </p>
          <p className="leading-relaxed text-slate-400">
            My academic background is in Software Engineering at Al-Azhar University – Gaza.
            Whether working with React, JavaScript (ES6+), Tailwind CSS, Vite, REST APIs, or
            Git/GitHub workflows, I prioritize performance, accessibility, and high-quality design
            standards.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6">
            <div className="text-2xl font-extrabold text-cyan-400 md:text-3xl">Front-End</div>
            <p className="text-sm text-slate-400">
              Responsive web apps, design systems, and REST API integrations.
            </p>
          </div>
          <div className="space-y-2 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6">
            <div className="text-2xl font-extrabold text-indigo-400 md:text-3xl">Education</div>
            <p className="text-sm text-slate-400">
              Software Engineering at Al-Azhar University – Gaza.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
