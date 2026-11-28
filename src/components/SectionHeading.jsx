export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-14 max-w-xl space-y-4 text-center">
      <div className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
        {eyebrow}
      </div>
      <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
      {description && <p className="text-slate-400">{description}</p>}
    </div>
  );
}
