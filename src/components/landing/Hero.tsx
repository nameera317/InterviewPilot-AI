import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface Props {
  onStart: () => void;
  onWatchDemo: () => void;
}

export default function Hero({ onStart, onWatchDemo }: Props) {
  return (
    <section className="relative px-6 pt-36 pb-24 sm:pt-44 sm:pb-32">
      {/* aurora background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-[120px] animate-aurora"
          style={{ background: 'radial-gradient(circle, rgba(94,234,212,0.18), rgba(59,130,246,0.10) 40%, transparent 70%)' }} />
        <div className="absolute right-[10%] top-[20%] h-[400px] w-[400px] rounded-full opacity-30 blur-[100px] animate-aurora"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.18), transparent 70%)', animationDelay: '4s' }} />
      </div>

      <div className="relative mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-ink-200"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent-glow" />
          <span>NOVA · your AI interviewer, now with voice · Stress Mode</span>
          <span className="ml-1 rounded-full bg-accent-glow/15 px-2 py-0.5 text-[10px] font-medium text-accent-glow">new</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl"
        >
          <span className="text-gradient">Ace your next interview</span>
          <br />
          <span className="font-display italic text-accent-gradient">with AI.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="mx-auto mt-7 max-w-xl text-pretty text-base text-ink-200 sm:text-lg"
        >
          Practice technical, behavioral, and system design interviews with real-time AI feedback — a full interview, start to finish, with a recruiter-style scorecard at the end.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            onClick={onStart}
            className="group relative inline-flex items-center gap-2 rounded-full bg-accent-glow px-6 py-3 text-sm font-medium text-ink-950 btn-glow transition-transform hover:scale-[1.03] active:scale-95"
          >
            Start free interview
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </button>
          <button
            onClick={onWatchDemo}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-medium text-ink-100 transition-colors hover:bg-white/[0.06]"
          >
            <span className="grid h-4 w-4 place-items-center rounded-full border border-white/20">▶</span>
            Watch demo
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-5 text-xs text-ink-300"
        >
          No signup required for your first mock · 6 company patterns · Dark mode by default
        </motion.p>
      </div>

      {/* floating preview card */}
      <HeroPreview />
    </section>
  );
}

function HeroPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto mt-20 max-w-3xl"
      style={{ perspective: 1200 }}
    >
      <div className="glass-strong shadow-card overflow-hidden rounded-2xl">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/70" />
          <span className="ml-3 text-xs text-ink-300">interviewpilot.ai / live · NOVA</span>
          <span className="ml-auto rounded-full bg-accent-crimson/15 px-2 py-0.5 text-[10px] font-medium text-accent-crimson">
            ● REC
          </span>
        </div>
        <div className="grid grid-cols-1 gap-0 sm:grid-cols-[auto_1fr]">
          {/* NOVA side */}
          <div className="flex items-start gap-3 border-b border-white/[0.06] p-5 sm:border-b-0 sm:border-r">
            <div className="relative h-12 w-12 shrink-0 rounded-full border border-white/10 bg-gradient-to-br from-accent-glow/30 to-ink-800 grid place-items-center">
              <div className="h-3 w-3 rounded-full bg-accent-glow shadow-[0_0_12px_rgba(94,234,212,0.9)]" />
              <motion.span
                className="absolute inset-0 rounded-full border border-accent-glow/40"
                animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
              />
            </div>
            <div>
              <div className="text-xs font-medium text-ink-100">NOVA</div>
              <div className="mt-1 text-sm text-ink-200">
                Let's begin. Walk me through your approach to the longest subarray with two distinct values.
              </div>
              <div className="mt-3 flex items-center gap-2">
                <div className="flex items-center gap-[3px]">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.span
                      key={i}
                      className="w-[3px] rounded-full bg-accent-glow"
                      animate={{ height: [4, 14, 6, 10, 4] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
                    />
                  ))}
                </div>
                <span className="text-[10px] text-ink-300">speaking…</span>
              </div>
            </div>
          </div>
          {/* scorecard side */}
          <div className="p-5">
            <div className="text-xs text-ink-300">Live scorecard</div>
            <div className="mt-3 space-y-3">
              {[
                { l: 'Technical', v: 72, c: 'bg-accent-blue' },
                { l: 'Communication', v: 81, c: 'bg-accent-glow' },
                { l: 'Composure', v: 64, c: 'bg-accent-amber' },
              ].map((d) => (
                <div key={d.l}>
                  <div className="flex justify-between text-xs">
                    <span className="text-ink-200">{d.l}</span>
                    <span className="text-ink-100">{d.v}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.div
                      className={`h-full rounded-full ${d.c}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${d.v}%` }}
                      transition={{ duration: 1, delay: 0.8 }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg border border-accent-crimson/20 bg-accent-crimson/[0.06] px-3 py-2 text-xs text-accent-crimson">
              ⚡ Stress Mode: NOVA may interrupt your next answer.
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
