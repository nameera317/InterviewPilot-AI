import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { Download, Share2, RotateCcw, ArrowLeft, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import NovaAvatar from '@/components/NovaAvatar';
import type { Report } from '@/lib/scoring';
import type { InterviewConfig } from '@/lib/nova';
import { speak, stopSpeaking } from '@/lib/speech';

interface Props {
  report: Report;
  config: InterviewConfig;
  onRetry: () => void;
  onHome: () => void;
}

const HIRE_COLOR: Record<Report['hiring'], string> = {
  'Strong Hire': '#10B981',
  Hire: '#5EEAD4',
  'Lean Hire': '#F59E0B',
  'No Hire': '#F43F5E',
};

export default function Scorecard({ report, config, onRetry, onHome }: Props) {
  const hireColor = HIRE_COLOR[report.hiring];

  useEffect(() => {
    const line = `Your interview is complete. Overall score: ${report.overall} out of 100. My recommendation: ${report.hiring}. ${report.overall >= 75 ? 'Strong performance — tighten the concerns below to reach Strong Hire.' : report.overall >= 60 ? 'Solid foundation — add more depth on trade-offs to move from Lean Hire to Hire.' : 'There is a clear path forward — focus on the improvement plan.'}`;
    const t = window.setTimeout(() => speak(line), 600);
    return () => { window.clearTimeout(t); stopSpeaking(); };
  }, [report]);

  return (
    <div className="relative min-h-screen px-6 pb-20 pt-28">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
          style={{ background: `radial-gradient(circle, ${hireColor}33, transparent 70%)` }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl">
        <button onClick={onHome} className="mb-6 inline-flex items-center gap-1 text-sm text-ink-300 transition-colors hover:text-ink-50">
          <ArrowLeft className="h-4 w-4" /> Home
        </button>

        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-strong overflow-hidden rounded-3xl p-8"
        >
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <NovaAvatar state="idle" size={56} />
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-accent-glow">Interviewer scorecard</div>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                  {config.company} · {config.role}
                </h1>
                <p className="mt-1 text-sm text-ink-300">
                  {config.type.replace('-', ' ')} · {config.difficulty} {config.stressMode && '· Stress Mode'}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-ink-300">Hiring recommendation</div>
              <div
                className="mt-1 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium"
                style={{ borderColor: `${hireColor}55`, background: `${hireColor}14`, color: hireColor }}
              >
                {report.hiring}
              </div>
            </div>
          </div>

          {/* overall ring */}
          <div className="mt-8 grid grid-cols-1 items-center gap-8 sm:grid-cols-[auto_1fr]">
            <ScoreRing value={report.overall} color={hireColor} />
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-ink-300">Overall</div>
              <div className="mt-1 font-display text-5xl italic text-gradient">{report.overall}<span className="text-2xl text-ink-300">/100</span></div>
              <p className="mt-3 max-w-md text-sm text-ink-200">
                {report.overall >= 75
                  ? 'Strong performance. You answered with structure and stayed composed. Tighten the concerns below to reach Strong Hire.'
                  : report.overall >= 60
                    ? 'Solid foundation. With more depth on trade-offs and clearer structure, you move from Lean Hire to Hire.'
                    : 'There is a clear path forward. Focus on the improvement plan — composure and technical depth are the biggest levers.'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* dimensions */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {report.dimensions.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="glass p-5"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-ink-100">{d.label}</span>
                <span className="font-mono text-lg text-ink-50">{d.score}</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: d.score >= 75 ? '#5EEAD4' : d.score >= 60 ? '#F59E0B' : '#F43F5E' }}
                  initial={{ width: 0 }}
                  animate={{ width: `${d.score}%` }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.06 }}
                />
              </div>
              <p className="mt-3 text-xs text-ink-300">{d.blurb}</p>
            </motion.div>
          ))}
        </div>

        {/* strengths & concerns */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="glass p-6">
            <div className="flex items-center gap-2 text-sm font-medium text-accent-emerald">
              <CheckCircle2 className="h-4 w-4" /> Strengths
            </div>
            <ul className="mt-4 space-y-3">
              {report.strengths.map((s) => (
                <li key={s} className="flex gap-2 text-sm text-ink-100">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-emerald" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass p-6">
            <div className="flex items-center gap-2 text-sm font-medium text-accent-crimson">
              <AlertCircle className="h-4 w-4" /> Concerns
            </div>
            <ul className="mt-4 space-y-3">
              {report.concerns.map((c) => (
                <li key={c} className="flex gap-2 text-sm text-ink-100">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-crimson" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* next steps */}
        <div className="mt-4 glass p-6">
          <div className="flex items-center gap-2 text-sm font-medium text-accent-glow">
            <Sparkles className="h-4 w-4" /> Improvement plan
          </div>
          <ol className="mt-4 space-y-3">
            {report.nextSteps.map((s, i) => (
              <li key={s} className="flex gap-3 text-sm text-ink-100">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-accent-glow/30 text-[10px] text-accent-glow">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </div>

        {/* transcript */}
        <details className="mt-4 glass group">
          <summary className="flex cursor-pointer items-center justify-between p-6 text-sm font-medium text-ink-100">
            <span>Full transcript ({report.transcript.length} messages)</span>
            <span className="text-ink-300 transition-transform group-open:rotate-180">⌄</span>
          </summary>
          <div className="max-h-96 space-y-3 overflow-y-auto px-6 pb-6">
            {report.transcript.map((m) => (
              <div key={m.id} className={`flex gap-3 ${m.speaker === 'candidate' ? 'flex-row-reverse text-right' : ''}`}>
                <span className="mt-0.5 shrink-0 text-[10px] uppercase tracking-wide text-ink-300">
                  {m.speaker === 'nova' ? 'NOVA' : 'You'}
                </span>
                <span className={`max-w-[75%] rounded-xl px-3 py-2 text-xs ${
                  m.speaker === 'nova'
                    ? m.stress ? 'bg-accent-crimson/[0.06] text-ink-100' : 'bg-white/[0.03] text-ink-200'
                    : 'bg-white/[0.05] text-ink-100'
                }`}>
                  {m.text}
                </span>
              </div>
            ))}
          </div>
        </details>

        {/* actions */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-full bg-accent-glow px-5 py-2.5 text-sm font-medium text-ink-950 transition-transform hover:scale-[1.03] active:scale-95"
          >
            <RotateCcw className="h-4 w-4" /> Run it again
          </button>
          <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-ink-100 transition-colors hover:bg-white/[0.06]">
            <Download className="h-4 w-4" /> Download PDF
          </button>
          <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-ink-100 transition-colors hover:bg-white/[0.06]">
            <Share2 className="h-4 w-4" /> Share report
          </button>
        </div>
      </div>
    </div>
  );
}

function ScoreRing({ value, color }: { value: number; color: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-32 w-32">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - (c * value) / 100 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: `drop-shadow(0 0 8px ${color}66)` }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-display text-3xl italic text-ink-50">{value}</span>
      </div>
    </div>
  );
}
