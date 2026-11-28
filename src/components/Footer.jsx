const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-slate-900 py-8 text-center text-sm text-slate-400">
      <p>© {CURRENT_YEAR} Abdulrahman Elattar. Built with React &amp; Tailwind CSS.</p>
    </footer>
  );
}
