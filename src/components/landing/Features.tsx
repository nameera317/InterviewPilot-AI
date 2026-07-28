import { motion } from 'framer-motion';
import { FEATURES } from '@/data/interview';

export default function Features() {
  return (
    <section id="features" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <div className="text-xs font-medium uppercase tracking-[0.18em] text-accent-glow">
            One interview OS
          </div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything a real interview throws at you — in one place.
          </h2>
          <p className="mt-4 text-ink-200">
            NOVA runs the full loop: voice, code, whiteboard, and behavioral. You get a recruiter-style scorecard, not a vanity score.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-ink-850/50 p-6 backdrop-blur-xl transition-colors hover:border-white/[0.12]"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent-glow/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03]">
                  <f.icon className="h-5 w-5 text-accent-glow" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 text-base font-medium text-ink-50">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-200">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
