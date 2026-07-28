import { motion } from 'framer-motion';
import { FileText, Mic, Network, BarChart3, Zap, Award } from 'lucide-react';

const POINTS = [
  {
    icon: Mic,
    title: 'A real interview loop',
    desc: 'NOVA opens, asks, follows up, challenges, and closes — a full simulation, not a static Q&A page.',
  },
  {
    icon: Zap,
    title: 'Stress Mode',
    desc: 'NOVA interrupts and pushes back when answers are vague — measuring composure the way a real bar-raiser would.',
  },
  {
    icon: FileText,
    title: 'Resume-to-interview',
    desc: 'A working ATS analyzer that scores formatting, detects weak bullets, and rewrites them with action verbs + metrics.',
  },
  {
    icon: Award,
    title: 'Recruiter-style scorecard',
    desc: 'Every mock ends with a hiring recommendation, dimension scores, strengths, concerns, and a real improvement plan.',
  },
  {
    icon: Network,
    title: 'Company Challenge Mode',
    desc: 'Six company patterns with distinct topics, behavioral expectations, and difficulty bars.',
  },
  {
    icon: BarChart3,
    title: 'Live scoring',
    desc: 'Technical, communication, and composure update in real time as you answer — not just at the end.',
  },
];

export default function RecruiterSection() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <div className="text-xs font-medium uppercase tracking-[0.18em] text-accent-violet">
            Built to be shown in an interview
          </div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Not a tutorial project. <span className="font-display italic text-accent-gradient">A product.</span>
          </h2>
          <p className="mt-4 text-ink-200">
            Every feature here exists because a real interviewer would ask about it. This is what I'd open on a call to show how I think about product, AI, and craft.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-ink-850/50 p-6 backdrop-blur-xl transition-colors hover:border-white/[0.12]"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent-violet/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03]">
                  <p.icon className="h-5 w-5 text-accent-violet" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 text-base font-medium text-ink-50">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-200">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
