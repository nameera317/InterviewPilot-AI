import { motion } from 'framer-motion';
import { STATS, TESTIMONIALS } from '@/data/interview';

export function Stats() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] sm:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="bg-ink-900/60 p-8 text-center backdrop-blur-xl"
          >
            <div className="font-display text-4xl italic text-accent-gradient">{s.value}</div>
            <div className="mt-2 text-xs text-ink-300">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
          From nervous to <span className="font-display italic text-accent-gradient">composed</span>.
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col rounded-2xl border border-white/[0.06] bg-ink-850/50 p-6 backdrop-blur-xl"
            >
              <blockquote className="text-pretty text-sm leading-relaxed text-ink-100">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-accent-glow/30 to-ink-700 text-xs font-medium text-ink-50">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <div className="text-sm font-medium text-ink-50">{t.name}</div>
                  <div className="text-xs text-ink-300">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
