import { motion } from 'framer-motion';

interface Props {
  active?: boolean;
  bars?: number;
  className?: string;
  color?: string;
}

/** Animated voice waveform. */
export default function Waveform({ active = true, bars = 28, className = '', color = '#5EEAD4' }: Props) {
  return (
    <div className={`flex items-center justify-center gap-[3px] ${className}`}>
      {Array.from({ length: bars }).map((_, i) => (
        <motion.span
          key={i}
          className="w-[3px] rounded-full"
          style={{ background: color, originY: 0.5 }}
          animate={
            active
              ? { height: [6, 4 + ((i * 7) % 22), 10 + ((i * 13) % 18), 5], opacity: [0.5, 1, 0.7, 0.5] }
              : { height: 4, opacity: 0.3 }
          }
          transition={{
            duration: 0.9 + ((i % 5) * 0.18),
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
            delay: (i % 7) * 0.05,
          }}
        />
      ))}
    </div>
  );
}
