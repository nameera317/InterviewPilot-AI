import { motion, AnimatePresence } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Send, AlertTriangle, Sparkles, Radio, Volume2, VolumeX } from 'lucide-react';
import NovaAvatar from '@/components/NovaAvatar';
import Waveform from '@/components/Waveform';
import Typewriter from '@/components/Typewriter';
import { buildReport, type Report } from '@/lib/scoring';
import { speak, stopSpeaking, speechSupported } from '@/lib/speech';
import {
  type InterviewConfig,
  type Message,
  turnsFor,
  openingLine,
  closingLine,
  shouldProbe,
  uid,
} from '@/lib/nova';

type Phase = 'thinking' | 'nova-speaking' | 'waiting' | 'done';

interface Props {
  config: InterviewConfig;
  onFinish: (report: Report) => void;
  onExit: () => void;
}

export default function Interview({ config, onFinish, onExit }: Props) {
  const turns = turnsFor(config);
  const [messages, setMessages] = useState<Message[]>([]);
  const [phase, setPhase] = useState<Phase>('thinking');
  const [turnIndex, setTurnIndex] = useState(-1);
  const [input, setInput] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const [muted, setMuted] = useState(false);
  const [liveScores, setLiveScores] = useState({ technical: 0, communication: 0, composure: 0 });
  const scrollRef = useRef<HTMLDivElement>(null);
  const transcriptRef = useRef<Message[]>([]);
  const mutedRef = useRef(false);
  const finishedRef = useRef(false);

  useEffect(() => { mutedRef.current = muted; }, [muted]);

  // timer
  useEffect(() => {
    const id = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  // cleanup speech on unmount
  useEffect(() => () => stopSpeaking(), []);

  const say = useCallback((text: string, after: () => void) => {
    if (mutedRef.current || !speechSupported()) { after(); return; }
    let done = false;
    const finish = () => { if (done) return; done = true; after(); };
    speak(text, { onEnd: finish });
    // fallback: if speech fails silently, proceed after a delay
    window.setTimeout(finish, Math.min(20000, 4000 + text.length * 35));
  }, []);

  const pushNova = useCallback((text: string, kind: Message['kind'], stress = false) => {
    const msg: Message = { id: uid(), speaker: 'nova', text, kind, stress };
    transcriptRef.current = [...transcriptRef.current, msg];
    setMessages((m) => [...m, msg]);
    setPhase('nova-speaking');
    return msg;
  }, []);

  // start: NOVA opens
  useEffect(() => {
    setPhase('thinking');
    const t = window.setTimeout(() => {
      const opening = pushNova(openingLine(config), 'opening', config.stressMode);
      say(opening.text, () => {
        // then ask first question
        setPhase('thinking');
        window.setTimeout(() => {
          const q = pushNova(turns[0].nova, turns[0].kind, config.stressMode);
          setTurnIndex(0);
          say(q.text, () => setPhase('waiting'));
        }, 900);
      });
    }, 1200);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const advance = useCallback(() => {
    const next = turnIndex + 1;
    if (next >= turns.length) {
      setPhase('thinking');
      window.setTimeout(() => {
        const c = pushNova(closingLine(), 'closing');
        say(c.text, () => {
          setPhase('done');
          if (!finishedRef.current) {
            finishedRef.current = true;
            window.setTimeout(() => onFinish(buildReport(config, transcriptRef.current)), 1600);
          }
        });
      }, 800);
      return;
    }
    setPhase('thinking');
    window.setTimeout(() => {
      const t = turns[next];
      const q = pushNova(t.nova, t.kind, config.stressMode);
      setTurnIndex(next);
      say(q.text, () => setPhase('waiting'));
    }, 900);
  }, [turnIndex, turns, config, onFinish, pushNova, say]);

  const handleSend = () => {
    const text = input.trim();
    if (!text || phase !== 'waiting') return;
    const answer: Message = { id: uid(), speaker: 'candidate', text, kind: 'answer' };
    transcriptRef.current = [...transcriptRef.current, answer];
    setMessages((m) => [...m, answer]);
    setInput('');
    setPhase('thinking');

    const words = text.trim().split(/\s+/).filter(Boolean).length;
    setLiveScores((s) => ({
      technical: Math.min(100, s.technical + Math.min(20, words / 6)),
      communication: Math.min(100, s.communication + (words >= 35 && words <= 140 ? 14 : 6)),
      composure: Math.min(100, s.composure + (config.stressMode ? 10 : 7)),
    }));

    const probe = shouldProbe(text, config.stressMode);
    window.setTimeout(() => {
      if (probe === 'probe' || probe === 'challenge') {
        const turn = turns[turnIndex];
        const line = probe === 'challenge' ? turn?.challenge : turn?.probe;
        if (line) {
          window.setTimeout(() => {
            const pm = pushNova(line, probe, probe === 'challenge');
            say(pm.text, () => setPhase('waiting'));
          }, 800);
          return;
        }
      }
      advance();
    }, 700);
  };

  // autoscroll
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, phase]);

  const mins = Math.floor(elapsed / 60).toString().padStart(2, '0');
  const secs = (elapsed % 60).toString().padStart(2, '0');
  const speaking = phase === 'nova-speaking';

  return (
    <div className="relative min-h-screen px-4 pb-10 pt-24 sm:px-6">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className={`absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full blur-[120px] transition-opacity duration-700 ${
            config.stressMode ? 'opacity-30' : 'opacity-20'
          }`}
          style={{
            background: config.stressMode
              ? 'radial-gradient(circle, rgba(244,63,94,0.18), transparent 70%)'
              : 'radial-gradient(circle, rgba(94,234,212,0.2), transparent 70%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-3xl">
        {/* top bar */}
        <div className="mb-4 flex items-center justify-between">
          <button onClick={() => { stopSpeaking(); onExit(); }} className="text-sm text-ink-300 transition-colors hover:text-ink-50">
            ← Exit
          </button>
          <div className="flex items-center gap-3 rounded-full border border-white/[0.06] bg-ink-900/70 px-4 py-1.5 text-xs backdrop-blur-xl">
            <Radio className={`h-3.5 w-3.5 ${config.stressMode ? 'text-accent-crimson' : 'text-accent-glow'}`} />
            <span className="text-ink-200">{config.company} · {config.type.replace('-', ' ')}</span>
            <span className="text-ink-400">·</span>
            <span className="font-mono text-ink-100">{mins}:{secs}</span>
            {config.stressMode && (
              <span className="flex items-center gap-1 rounded-full bg-accent-crimson/15 px-2 py-0.5 text-[10px] font-medium text-accent-crimson">
                <AlertTriangle className="h-3 w-3" /> STRESS
              </span>
            )}
            <button
              onClick={() => { setMuted((m) => { const n = !m; if (n) stopSpeaking(); return n; }); }}
              className="ml-1 text-ink-300 transition-colors hover:text-ink-50"
              aria-label={muted ? 'Unmute NOVA' : 'Mute NOVA'}
              title={muted ? 'Unmute NOVA' : 'Mute NOVA'}
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-accent-glow" />}
            </button>
          </div>
        </div>

        {/* conversation */}
        <div
          ref={scrollRef}
          className="h-[calc(100vh-260px)] min-h-[400px] space-y-5 overflow-y-auto rounded-2xl border border-white/[0.06] bg-ink-900/40 p-4 backdrop-blur-xl sm:p-6"
        >
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <Bubble key={m.id} message={m} speaking={speaking} />
            ))}
          </AnimatePresence>

          {phase === 'thinking' && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3">
              <NovaAvatar state="thinking" size={36} />
              <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-white/[0.06] bg-white/[0.03] px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-accent-glow"
                    animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} />
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* live scorecard */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { l: 'Technical', v: liveScores.technical, c: 'bg-accent-blue' },
            { l: 'Communication', v: liveScores.communication, c: 'bg-accent-glow' },
            { l: 'Composure', v: liveScores.composure, c: config.stressMode ? 'bg-accent-crimson' : 'bg-accent-amber' },
          ].map((d) => (
            <div key={d.l} className="rounded-xl border border-white/[0.06] bg-ink-850/50 p-3 backdrop-blur-xl">
              <div className="flex justify-between text-[11px]">
                <span className="text-ink-300">{d.l}</span>
                <span className="font-mono text-ink-100">{Math.round(d.v)}</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div className={`h-full rounded-full ${d.c}`} animate={{ width: `${d.v}%` }} transition={{ duration: 0.6 }} />
              </div>
            </div>
          ))}
        </div>

        {/* input */}
        <div className="mt-4 flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            disabled={phase !== 'waiting'}
            placeholder={phase === 'waiting' ? 'Type your answer — think out loud…' : 'NOVA is speaking…'}
            rows={2}
            className="flex-1 resize-none rounded-2xl border border-white/[0.06] bg-ink-850/70 p-4 text-sm text-ink-50 placeholder:text-ink-300 backdrop-blur-xl outline-none transition-colors focus:border-accent-glow/30 disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={phase !== 'waiting' || !input.trim()}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-glow text-ink-950 transition-transform hover:scale-105 active:scale-95 disabled:opacity-40"
            aria-label="Send answer"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>

        {phase === 'done' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-accent-glow/20 bg-accent-glow/[0.06] py-3 text-sm text-accent-glow">
            <Sparkles className="h-4 w-4" /> Generating your scorecard…
          </motion.div>
        )}
      </div>
    </div>
  );
}

function Bubble({ message, speaking }: { message: Message; speaking: boolean }) {
  const isNova = message.speaker === 'nova';
  const isStress = message.stress && message.kind === 'challenge';
  const [typed, setTyped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex items-start gap-3 ${isNova ? '' : 'flex-row-reverse'}`}
    >
      {isNova ? (
        <NovaAvatar state={speaking && !typed ? 'speaking' : 'idle'} size={36} />
      ) : (
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-xs font-medium text-ink-200">
          You
        </div>
      )}
      <div className={`max-w-[80%] ${isNova ? '' : 'text-right'}`}>
        <div className={`inline-block rounded-2xl border px-4 py-3 text-sm leading-relaxed ${
          isNova
            ? isStress
              ? 'border-accent-crimson/25 bg-accent-crimson/[0.06] text-ink-50 rounded-tl-sm'
              : 'border-white/[0.06] bg-white/[0.03] text-ink-100 rounded-tl-sm'
            : 'border-white/[0.06] bg-white/[0.05] text-ink-50 rounded-tr-sm'
        }`}>
          {isNova ? (
            <Typewriter text={message.text} speed={18} onDone={() => setTyped(true)} trigger={message.id} />
          ) : (
            message.text
          )}
        </div>
        {isNova && speaking && !typed && (
          <div className="mt-1.5 flex items-center gap-2 pl-1">
            <Waveform active bars={10} className="h-4" />
            <span className="text-[10px] text-ink-300">NOVA speaking</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
