import { motion } from 'framer-motion';
import { COMPANIES } from '@/data/interview';

export default function Companies() {
  return (
    <section id="companies" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <div className="text-xs font-medium uppercase tracking-[0.18em] text-accent-glow">
            Company Challenge Mode
          </div>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            Interview the way each company actually interviews.
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {COMPANIES.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group relative overflow-hidden rounded-xl border border-white/[0.06] bg-ink-850/50 p-4 text-center backdrop-blur-xl transition-colors hover:border-white/[0.14]"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-60"
                style={{ background: `linear-gradient(90deg, transparent, ${c.accent}, transparent)` }}
              />
              <div className="text-sm font-medium text-ink-50">{c.name}</div>
              <div className="mt-1 text-[11px] text-ink-300">{c.difficulty}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
