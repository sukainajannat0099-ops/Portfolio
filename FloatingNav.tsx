import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, Search, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, PERSON } from '@/data/portfolio';
import ThemeToggle from './ThemeToggle';

export default function FloatingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed left-1/2 top-4 z-[150] -translate-x-1/2 transition-all duration-300 ${
          scrolled ? 'w-[min(94vw,920px)]' : 'w-[min(94vw,980px)]'
        }`}
      >
        <div
          className={`flex items-center justify-between rounded-full px-3 py-2 transition-all duration-300 ${
            scrolled
              ? 'glass-strong shadow-2xl shadow-black/40'
              : 'border border-transparent'
          }`}
        >
          <button
            onClick={() => go('home')}
            className="flex items-center gap-2 rounded-full px-3 py-1.5"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent2 text-xs font-bold text-white">
              SJ
            </span>
            <span className="font-display text-sm font-semibold text-white">
              Sukaina
            </span>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.slice(1, -1).map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className="rounded-full px-3 py-1.5 text-sm text-ink-soft transition-colors hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              data-cmd-trigger
              onClick={() => setOpen(true)}
              className="hidden items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-ink-muted transition-colors hover:text-white md:flex"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>
            <button
              onClick={() => go('contact')}
              className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
            >
              Contact
            </button>
            <button
              onClick={() => setOpen(true)}
              className="rounded-full border border-white/10 p-2 text-white md:hidden"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && <CommandPalette onClose={() => setOpen(false)} onGo={go} />}
      </AnimatePresence>
    </>
  );
}

function CommandPalette({
  onClose,
  onGo,
}: {
  onClose: () => void;
  onGo: (id: string) => void;
}) {
  const [q, setQ] = useState('');
  const items = [
    ...NAV_ITEMS.map((n) => ({ ...n, kind: 'Section' })),
    { id: 'resume', label: 'Download Resume', kind: 'Action', href: PERSON.resume },
    { id: 'github', label: 'Visit GitHub', kind: 'Link', href: PERSON.github },
    { id: 'linkedin', label: 'Visit LinkedIn', kind: 'Link', href: PERSON.linkedin },
  ];
  const filtered = items.filter((i) =>
    i.label.toLowerCase().includes(q.toLowerCase())
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[500] flex items-start justify-center bg-black/60 pt-[15vh] backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.97 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="w-[min(92vw,560px)] overflow-hidden rounded-3xl glass-strong shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <Search className="h-4 w-4 text-ink-muted" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search sections, links..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-ink-muted focus:outline-none"
          />
          <kbd className="rounded-md border border-white/10 px-1.5 py-0.5 text-[10px] text-ink-muted">
            ESC
          </kbd>
        </div>
        <div className="max-h-[50vh] overflow-y-auto p-2">
          {filtered.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-ink-muted">
              No results.
            </div>
          )}
          {filtered.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                if ('href' in item && item.href) {
                  window.open(item.href, '_blank');
                } else {
                  onGo(item.id);
                }
                onClose();
              }}
              className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm text-ink-soft transition-colors hover:bg-white/5 hover:text-white"
            >
              <span className="flex items-center gap-3">
                <span className="text-[10px] uppercase tracking-wider text-ink-muted">
                  {item.kind}
                </span>
                {item.label}
              </span>
              <ArrowUpRight className="h-4 w-4 opacity-40" />
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
