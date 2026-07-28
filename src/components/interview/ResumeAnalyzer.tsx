import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  ArrowLeft,
  FileText,
  Upload,
  Wand2,
  Copy,
  Check,
  AlertTriangle,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import NovaAvatar from '@/components/NovaAvatar';
import Typewriter from '@/components/Typewriter';
import { analyzeResume, type ResumeAnalysis } from '@/lib/resume';

interface Props {
  onBack: () => void;
}

const SAMPLE = `John Doe
john.doe@email.com | +1 555 0123 456

Experience
Software Engineer at TechCorp
- Responsible for building the frontend
- Worked on various features for the dashboard
- Helped with bug fixes and maintenance
- Led migration of legacy API to GraphQL

Education
B.Tech in Computer Science, State University

Skills
JavaScript, React, Node`;

export default function ResumeAnalyzer({ onBack }: Props) {
  const [text, setText] = useState('');
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const runAnalysis = (content: string) => {
    if (!content.trim()) return;
    setLoading(true);
    setAnalysis(null);
    window.setTimeout(() => {
      setAnalysis(analyzeResume(content));
      setLoading(false);
    }, 900);
  };

  const onFile = async (file: File) => {
    if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
      const content = await file.text();
      setText(content);
    } else {
      setText(SAMPLE);
    }
  };

  const copy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    window.setTimeout(() => setCopied(null), 1500);
  };

  const scores = analysis
    ? [
        { label: 'ATS Score', value: analysis.atsScore, color: '#5EEAD4' },
        { label: 'Formatting', value: analysis.formattingScore, color: '#3B82F6' },
        { label: 'Skills', value: analysis.skillsScore, color: '#8B5CF6' },
        { label: 'Keywords', value: analysis.keywordScore, color: '#F59E0B' },
        { label: 'Grammar', value: analysis.grammarScore, color: '#10B981' },
      ]
    : [];

  return (
    <div className="relative min-h-screen px-6 pb-20 pt-28">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full opacity-20 blur-[120px] animate-aurora"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.2), transparent 70%)' }} />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <button onClick={onBack} className="mb-6 inline-flex items-center gap-1 text-sm text-ink-300 transition-colors hover:text-ink-50">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <div className="flex items-center gap-4">
          <NovaAvatar state="idle" size={56} />
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-accent-violet">Resume Analyzer</div>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">
              <Typewriter text="Paste your resume. I'll score it the way an ATS and a recruiter would." speed={22} />
            </h1>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.3fr]">
          {/* input */}
          <div className="glass flex flex-col p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-ink-100">
                <FileText className="h-4 w-4 text-accent-violet" /> Your resume
              </span>
              <button
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-ink-200 transition-colors hover:bg-white/[0.06]"
              >
                <Upload className="h-3.5 w-3.5" /> Upload .txt
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".txt,text/plain"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) onFile(f);
                }}
              />
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your resume text here, or upload a .txt file…"
              className="min-h-[280px] flex-1 resize-none rounded-xl border border-white/[0.06] bg-ink-900/50 p-4 text-sm text-ink-50 placeholder:text-ink-300 outline-none focus:border-accent-violet/30"
            />
            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={() => runAnalysis(text)}
                disabled={!text.trim() || loading}
                className="inline-flex items-center gap-2 rounded-full bg-accent-violet px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.03] active:scale-95 disabled:opacity-40"
              >
                <Sparkles className="h-4 w-4" /> Analyze with NOVA
              </button>
              <button
                onClick={() => { setText(SAMPLE); }}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-ink-200 transition-colors hover:bg-white/[0.06]"
              >
                Try sample
              </button>
            </div>
          </div>

          {/* output */}
          <div className="glass min-h-[360px] p-5">
            {!analysis && !loading && (
              <div className="grid h-full min-h-[300px] place-items-center text-center">
                <div>
                  <NovaAvatar state="idle" size={64} className="mx-auto" />
                  <p className="mt-4 max-w-xs text-sm text-ink-300">
                    Your ATS score, keyword gaps, and rewritten bullets will appear here.
                  </p>
                </div>
              </div>
            )}

            {loading && (
              <div className="grid h-full min-h-[300px] place-items-center">
                <div className="flex flex-col items-center gap-3">
                  <NovaAvatar state="thinking" size={64} />
                  <div className="flex gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-accent-violet"
                        animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} />
                    ))}
                  </div>
                  <span className="text-xs text-ink-300">NOVA is reviewing your resume…</span>
                </div>
              </div>
            )}

            <AnimatePresence>
              {analysis && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-5"
                >
                  {/* summary */}
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                    <p className="text-sm text-ink-100">{analysis.summary}</p>
                    <div className="mt-3 flex gap-4 text-xs text-ink-300">
                      <span>{analysis.wordCount} words</span>
                      <span>{analysis.bulletCount} bullets</span>
                      <span>{analysis.detectedSkills.length} skills detected</span>
                    </div>
                  </div>

                  {/* scores */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {scores.map((s, i) => (
                      <motion.div
                        key={s.label}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.06 }}
                        className="rounded-xl border border-white/[0.06] bg-ink-900/40 p-3"
                      >
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs text-ink-300">{s.label}</span>
                          <span className="font-mono text-base text-ink-50">{s.value}</span>
                        </div>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                          <motion.div className="h-full rounded-full"
                            style={{ background: s.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${s.value}%` }}
                            transition={{ duration: 0.8, delay: 0.2 + i * 0.06 }} />
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* detected skills */}
                  {analysis.detectedSkills.length > 0 && (
                    <div>
                      <div className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-300">Detected skills</div>
                      <div className="flex flex-wrap gap-2">
                        {analysis.detectedSkills.map((s) => (
                          <span key={s} className="rounded-full border border-accent-emerald/20 bg-accent-emerald/[0.06] px-3 py-1 text-xs text-accent-emerald">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* missing keywords */}
                  {analysis.missingKeywords.length > 0 && (
                    <div>
                      <div className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-ink-300">
                        <AlertTriangle className="h-3.5 w-3.5 text-accent-amber" /> Missing keywords
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {analysis.missingKeywords.map((k) => (
                          <span key={k} className="rounded-full border border-accent-amber/20 bg-accent-amber/[0.06] px-3 py-1 text-xs text-accent-amber">
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* weak bullets with rewrites */}
                  {analysis.weakBullets.length > 0 && (
                    <div>
                      <div className="mb-3 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-ink-300">
                        <Wand2 className="h-3.5 w-3.5 text-accent-violet" /> AI-rewritten bullets
                      </div>
                      <div className="space-y-3">
                        {analysis.weakBullets.map((b, i) => (
                          <div key={i} className="rounded-xl border border-white/[0.06] bg-ink-900/40 p-4">
                            <div className="text-xs text-ink-300 line-through opacity-70">{b.original}</div>
                            <div className="mt-1 text-xs text-accent-amber">{b.issue}</div>
                            <div className="mt-3 flex items-start gap-2 rounded-lg border border-accent-violet/20 bg-accent-violet/[0.05] p-3">
                              <span className="mt-0.5 text-xs text-accent-violet">→</span>
                              <div className="flex-1 text-sm text-ink-50">{b.rewrite}</div>
                              <button
                                onClick={() => copy(b.rewrite, `b${i}`)}
                                className="shrink-0 text-ink-300 transition-colors hover:text-accent-violet"
                                aria-label="Copy rewritten bullet"
                              >
                                {copied === `b${i}` ? <Check className="h-4 w-4 text-accent-emerald" /> : <Copy className="h-4 w-4" />}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* suggestions */}
                  <div className="rounded-xl border border-accent-glow/15 bg-accent-glow/[0.04] p-4">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-accent-glow">
                      <TrendingUp className="h-3.5 w-3.5" /> Top suggestions
                    </div>
                    <ul className="space-y-2">
                      {analysis.topSuggestions.map((s) => (
                        <li key={s} className="flex gap-2 text-sm text-ink-100">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-glow" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
