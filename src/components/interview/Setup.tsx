import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowRight, Zap, Check } from 'lucide-react';
import NovaAvatar from '@/components/NovaAvatar';
import Typewriter from '@/components/Typewriter';
import { speak, stopSpeaking } from '@/lib/speech';
import {
  COMPANIES,
  ROLES,
  EXPERIENCE,
  DIFFICULTIES,
  type InterviewType,
  type InterviewConfig,
} from '@/data/interview';

interface Props {
  onStart: (config: InterviewConfig) => void;
  onBack: () => void;
}

const TYPES: { id: InterviewType; label: string; desc: string }[] = [
  { id: 'technical', label: 'Technical', desc: 'DS&A + problem solving' },
  { id: 'behavioral', label: 'Behavioral', desc: 'STAR stories & composure' },
  { id: 'system-design', label: 'System Design', desc: 'Architecture & scale' },
  { id: 'mixed', label: 'Mixed', desc: 'A full loop, condensed' },
];

export default function Setup({ onStart, onBack }: Props) {
  const [company, setCompany] = useState<string>('Microsoft');
  const [role, setRole] = useState<string>('Full Stack');
  const [exp, setExp] = useState<string>('3 Years');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [type, setType] = useState<InterviewType>('technical');
  const [stress, setStress] = useState(false);

  useEffect(() => {
    speak("Let's set the stage. What are we preparing you for?");
    return () => stopSpeaking();
  }, []);

  return (
    <div className="relative min-h-screen px-6 pb-20 pt-28">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full opacity-25 blur-[120px] animate-aurora"
          style={{ background: 'radial-gradient(circle, rgba(94,234,212,0.2), transparent 70%)' }} />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <button onClick={onBack} className="mb-6 text-sm text-ink-300 transition-colors hover:text-ink-50">
          ← Back
        </button>

        <div className="flex items-center gap-4">
          <NovaAvatar state="idle" size={56} />
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-accent-glow">Configure your interview</div>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">
              <Typewriter text="Let's set the stage. What are we preparing you for?" speed={24} />
            </h1>
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {/* Company */}
          <Block label="Company" hint="NOVA adapts tone, topics, and bar to match.">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {COMPANIES.map((c) => (
                <Chip key={c.id} active={company === c.name} onClick={() => setCompany(c.name)} accent={c.accent}>
                  {c.name}
                </Chip>
              ))}
            </div>
          </Block>

          {/* Role + Experience */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <Block label="Role">
              <div className="grid grid-cols-2 gap-2">
                {ROLES.map((r) => (
                  <Chip key={r} active={role === r} onClick={() => setRole(r)}>{r}</Chip>
                ))}
              </div>
            </Block>
            <Block label="Experience">
              <div className="grid grid-cols-2 gap-2">
                {EXPERIENCE.map((e) => (
                  <Chip key={e} active={exp === e} onClick={() => setExp(e)}>{e}</Chip>
                ))}
              </div>
            </Block>
          </div>

          {/* Difficulty */}
          <Block label="Difficulty">
            <div className="grid grid-cols-3 gap-2">
              {DIFFICULTIES.map((d) => (
                <Chip
                  key={d}
                  active={difficulty === d}
                  onClick={() => setDifficulty(d)}
                  accent={d === 'Easy' ? '#10B981' : d === 'Medium' ? '#F59E0B' : '#F43F5E'}
                >
                  {d}
                </Chip>
              ))}
            </div>
          </Block>

          {/* Type */}
          <Block label="Interview type">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TYPES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setType(t.id)}
                  className={`rounded-xl border p-3 text-left transition-all ${
                    type === t.id
                      ? 'border-accent-glow/40 bg-accent-glow/[0.06]'
                      : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]'
                  }`}
                >
                  <div className="text-sm font-medium text-ink-50">{t.label}</div>
                  <div className="mt-0.5 text-[11px] text-ink-300">{t.desc}</div>
                </button>
              ))}
            </div>
          </Block>

          {/* Stress Mode */}
          <button
            onClick={() => setStress((v) => !v)}
            className={`flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all ${
              stress
                ? 'border-accent-crimson/30 bg-accent-crimson/[0.05]'
                : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]'
            }`}
          >
            <div className={`grid h-10 w-10 place-items-center rounded-xl border ${stress ? 'border-accent-crimson/30 bg-accent-crimson/10' : 'border-white/10 bg-white/[0.03]'}`}>
              <Zap className={`h-5 w-5 ${stress ? 'text-accent-crimson' : 'text-ink-200'}`} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-ink-50">Stress Mode</span>
                {stress && <span className="rounded-full bg-accent-crimson/15 px-2 py-0.5 text-[10px] font-medium text-accent-crimson">ON</span>}
              </div>
              <p className="mt-1 text-xs text-ink-300">
                NOVA interrupts, pushes back, and challenges assumptions — like a real interviewer under pressure.
              </p>
            </div>
            <div className={`relative h-6 w-11 rounded-full transition-colors ${stress ? 'bg-accent-crimson/60' : 'bg-white/10'}`}>
              <motion.div
                className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow"
                animate={{ left: stress ? 22 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </div>
          </button>

          {/* Start */}
          <button
            onClick={() => onStart({ company, role, experience: exp, difficulty, type, stressMode: stress })}
            className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-accent-glow px-6 py-4 text-sm font-medium text-ink-950 btn-glow transition-transform hover:scale-[1.01] active:scale-95"
          >
            <Check className="h-4 w-4" />
            Begin interview with NOVA
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Block({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-sm font-medium text-ink-100">{label}</span>
        {hint && <span className="text-xs text-ink-300">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
  accent = '#5EEAD4',
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative rounded-xl border px-3 py-2.5 text-sm transition-all ${
        active
          ? 'border-white/20 bg-white/[0.06] text-ink-50'
          : 'border-white/[0.06] bg-white/[0.02] text-ink-200 hover:border-white/[0.12] hover:text-ink-100'
      }`}
    >
      {active && (
        <span
          className="absolute -top-px left-3 right-3 h-px"
          style={{ background: accent, opacity: 0.7 }}
        />
      )}
      {children}
    </button>
  );
}
