import { motion } from 'framer-motion';
import {
  Mic,
  FileText,
  Code2,
  Network,
  MessagesSquare,
  TrendingUp,
  Flame,
  Target,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import NovaAvatar from '@/components/NovaAvatar';
import Typewriter from '@/components/Typewriter';

interface Props {
  onStartInterview: () => void;
  onResume: () => void;
  onBack: () => void;
}

const QUICK_ACTIONS = [
  { icon: Mic, label: 'Start Interview', desc: 'Voice mock with NOVA', accent: '#5EEAD4', onClick: 'interview' as const },
  { icon: FileText, label: 'Analyze Resume', desc: 'ATS score + rewrites', accent: '#8B5CF6', onClick: 'resume' as const },
  { icon: Code2, label: 'Practice DSA', desc: 'Coming soon', accent: '#3B82F6', onClick: null },
  { icon: MessagesSquare, label: 'Behavioral Round', desc: 'Coming soon', accent: '#F59E0B', onClick: null },
  { icon: Network, label: 'System Design', desc: 'Coming soon', accent: '#10B981', onClick: null },
  { icon: TrendingUp, label: 'Analytics', desc: 'Coming soon', accent: '#F43F5E', onClick: null },
];

const STATS = [
  { icon: Target, label: 'Interview Score', value: '78', sub: '+6 this week', color: '#5EEAD4' },
  { icon: Sparkles, label: 'Communication', value: '82', sub: 'above target', color: '#3B82F6' },
  { icon: Flame, label: 'Current Streak', value: '5', sub: 'days', color: '#F59E0B' },
];

export default function Dashboard({ onStartInterview, onResume, onBack }: Props) {
  const handle = (a: typeof QUICK_ACTIONS[number]['onClick']) => {
    if (a === 'interview') onStartInterview();
    else if (a === 'resume') onResume();
  };

  return (
    <div className="relative min-h-screen px-6 pb-20 pt-28">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full opacity-20 blur-[120px] animate-aurora"
          style={{ background: 'radial-gradient(circle, rgba(94,234,212,0.2), transparent 70%)' }} />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <button onClick={onBack} className="mb-6 text-sm text-ink-300 transition-colors hover:text-ink-50">
          ← Home
        </button>

        {/* welcome */}
        <div className="flex items-center gap-4">
          <NovaAvatar state="speaking" size={56} />
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-accent-glow">Welcome back</div>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">
              <Typewriter text="Ready when you are. What are we practicing today?" speed={22} />
            </h1>
          </div>
        </div>

        {/* stat cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="glass relative overflow-hidden p-5"
            >
              <div className="flex items-center justify-between">
                <s.icon className="h-5 w-5" style={{ color: s.color }} strokeWidth={1.5} />
                <span className="text-xs text-ink-300">{s.sub}</span>
              </div>
              <div className="mt-4 font-display text-4xl italic" style={{ color: s.color }}>{s.value}</div>
              <div className="mt-1 text-sm text-ink-200">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* quick actions */}
        <div className="mt-8">
          <h2 className="mb-4 text-sm font-medium uppercase tracking-wide text-ink-300">Quick actions</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {QUICK_ACTIONS.map((a, i) => (
              <motion.button
                key={a.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                onClick={() => handle(a.onClick)}
                disabled={!a.onClick}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-ink-850/50 p-6 text-left backdrop-blur-xl transition-all ${
                  a.onClick ? 'hover:border-white/[0.14] hover:bg-ink-800/60' : 'opacity-50'
                }`}
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `${a.accent}22` }} />
                <div className="relative flex items-start justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03]">
                    <a.icon className="h-5 w-5" style={{ color: a.accent }} strokeWidth={1.5} />
                  </div>
                  {a.onClick && <ArrowRight className="h-4 w-4 text-ink-300 transition-transform group-hover:translate-x-1" />}
                </div>
                <h3 className="relative mt-5 text-base font-medium text-ink-50">{a.label}</h3>
                <p className="relative mt-1 text-sm text-ink-300">{a.desc}</p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* upcoming goal */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-accent-glow/15 bg-accent-glow/[0.04] p-6 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-3">
            <Target className="h-5 w-5 text-accent-glow" />
            <div>
              <div className="text-sm font-medium text-ink-50">Next practice goal</div>
              <div className="mt-0.5 text-xs text-ink-300">Complete 3 mocks this week to keep your streak alive.</div>
            </div>
          </div>
          <button
            onClick={onStartInterview}
            className="inline-flex items-center gap-2 rounded-full bg-accent-glow px-5 py-2.5 text-sm font-medium text-ink-950 transition-transform hover:scale-[1.03] active:scale-95"
          >
            Start now <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
