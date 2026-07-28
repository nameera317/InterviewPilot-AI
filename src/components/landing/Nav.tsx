import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface Props {
  onStart: () => void;
}

export default function Nav({ onStart }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto mt-4 max-w-6xl px-4">
        <div className="flex items-center justify-between rounded-2xl border border-white/[0.06] bg-ink-900/70 px-4 py-3 backdrop-blur-xl">
          <a href="#" className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-accent-glow to-accent-blue grid place-items-center">
              <div className="h-2 w-2 rounded-full bg-ink-950" />
            </div>
            <span className="text-sm font-semibold tracking-tight">InterviewPilot<span className="text-accent-glow"> AI</span></span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-ink-200 md:flex">
            <a href="#features" className="transition-colors hover:text-ink-50">Features</a>
            <a href="#companies" className="transition-colors hover:text-ink-50">Companies</a>
            <a href="#testimonials" className="transition-colors hover:text-ink-50">Stories</a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={onStart}
              className="rounded-full bg-accent-glow px-4 py-2 text-sm font-medium text-ink-950 transition-transform hover:scale-[1.03] active:scale-95"
            >
              Start interview
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-ink-200 md:hidden"
              aria-label="Menu"
            >
              <span className="text-lg leading-none">{open ? '×' : '☰'}</span>
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-2 rounded-2xl border border-white/[0.06] bg-ink-900/90 p-4 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-3 text-sm text-ink-200">
                <a href="#features" onClick={() => setOpen(false)}>Features</a>
                <a href="#companies" onClick={() => setOpen(false)}>Companies</a>
                <a href="#testimonials" onClick={() => setOpen(false)}>Stories</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
