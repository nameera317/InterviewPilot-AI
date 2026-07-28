import { useEffect, useRef, useState } from 'react';

interface Props {
  text: string;
  speed?: number;
  className?: string;
  onDone?: () => void;
  /** key to restart typing when text changes */
  trigger?: string;
}

/** Typewriter effect that respects reduced-motion. */
export default function Typewriter({ text, speed = 28, className = '', onDone, trigger }: Props) {
  const [out, setOut] = useState('');
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setOut(text);
      setDone(true);
      onDone?.();
      return;
    }
    setOut('');
    setDone(false);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) {
        window.clearInterval(id);
        setDone(true);
        onDone?.();
      }
    }, speed);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger ?? text, speed]);

  return (
    <span ref={ref} className={className}>
      {out}
      {!done && <span className="ml-0.5 inline-block w-[2px] h-[1em] -mb-[0.15em] bg-accent-glow animate-blink" />}
    </span>
  );
}
