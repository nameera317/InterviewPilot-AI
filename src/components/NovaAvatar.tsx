import { motion } from 'framer-motion';

type NovaState = 'idle' | 'thinking' | 'speaking' | 'listening';

interface Props {
  state?: NovaState;
  size?: number;
  className?: string;
}

/** NOVA's animated avatar — a calm, intelligent orb. */
export default function NovaAvatar({ state = 'idle', size = 64, className = '' }: Props) {
  const active = state === 'speaking' || state === 'thinking';
  return (
    <div
      className={`relative grid place-items-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* pulse rings */}
      {active &&
        [0, 0.6, 1.2].map((d) => (
          <motion.span
            key={d}
            className="absolute rounded-full border border-accent-glow/30"
            style={{ width: size, height: size }}
            initial={{ scale: 0.85, opacity: 0.5 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity, delay: d, ease: 'easeOut' }}
          />
        ))}

      {/* outer glow */}
      <div
        className="absolute rounded-full blur-xl transition-opacity duration-500"
        style={{
          width: size,
          height: size,
          background:
            state === 'idle'
              ? 'radial-gradient(circle, rgba(94,234,212,0.25), transparent 70%)'
              : 'radial-gradient(circle, rgba(94,234,212,0.5), transparent 70%)',
          opacity: active ? 1 : 0.6,
        }}
      />

      {/* core orb */}
      <motion.div
        className="relative rounded-full border border-white/10"
        style={{
          width: size * 0.62,
          height: size * 0.62,
          background:
            'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.18), rgba(94,234,212,0.18) 40%, rgba(10,12,18,0.9) 80%)',
        }}
        animate={
          state === 'thinking'
            ? { scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }
            : state === 'speaking'
              ? { scale: [1, 1.08, 0.96, 1.04, 1] }
              : state === 'listening'
                ? { scale: [1, 1.03, 1] }
                : { scale: 1 }
        }
        transition={
          state === 'thinking'
            ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
            : state === 'speaking'
              ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' }
              : state === 'listening'
                ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.3 }
        }
      >
        {/* inner shimmer */}
        <div
          className="absolute inset-0 rounded-full opacity-60"
          style={{
            background:
              'conic-gradient(from 0deg, transparent, rgba(94,234,212,0.35), transparent 40%, rgba(59,130,246,0.25), transparent 75%)',
          }}
        />
        {/* center dot */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-glow"
          style={{
            width: size * 0.08,
            height: size * 0.08,
            boxShadow: '0 0 12px rgba(94,234,212,0.9)',
          }}
        />
      </motion.div>
    </div>
  );
}
