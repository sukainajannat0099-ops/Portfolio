import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { PERSON } from '@/data/portfolio';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <footer className="relative border-t border-white/5 section-pad py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent2 text-xs font-bold text-white">
            SJ
          </span>
          <span className="text-sm text-ink-soft">{PERSON.name}</span>
        </div>

        <div className="flex items-center gap-3">
          <a href={PERSON.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-2 text-ink-soft transition-colors hover:text-white">
            <Github className="h-4 w-4" />
          </a>
          <a href={PERSON.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-2 text-ink-soft transition-colors hover:text-white">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href={`mailto:${PERSON.email}`} className="rounded-full border border-white/10 p-2 text-ink-soft transition-colors hover:text-white">
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <button onClick={scrollTop} className="flex items-center gap-2 text-xs text-ink-muted transition-colors hover:text-white">
          Back to top <ArrowUp className="h-3 w-3" />
        </button>
      </div>
      <div className="mx-auto mt-6 max-w-6xl text-center text-xs text-ink-muted">
        © {new Date().getFullYear()} {PERSON.name}. Built with React, Three.js & Framer Motion.
      </div>
    </footer>
  );
}
