/** Browser-native text-to-speech for NOVA. No external API required. */

let cachedVoice: SpeechSynthesisVoice | null = null;

function pickVoice(): SpeechSynthesisVoice | null {
  if (cachedVoice) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  // Prefer a calm, professional English voice
  const preferred =
    voices.find((v) => /Google US English/i.test(v.name)) ||
    voices.find((v) => /Samantha/i.test(v.name)) ||
    voices.find((v) => /Microsoft Aria/i.test(v.name)) ||
    voices.find((v) => /Microsoft Jenny/i.test(v.name)) ||
    voices.find((v) => v.lang === 'en-US' && /female/i.test(v.name)) ||
    voices.find((v) => v.lang === 'en-US') ||
    voices.find((v) => v.lang.startsWith('en')) ||
    voices[0];
  cachedVoice = preferred || null;
  return cachedVoice;
}

// warm up voices (Chrome loads async)
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = null;
    pickVoice();
  };
}

export function speak(text: string, opts?: { onEnd?: () => void; onStart?: () => void }) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    opts?.onStart?.();
    opts?.onEnd?.();
    return;
  }
  // cancel anything in flight
  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  const voice = pickVoice();
  if (voice) utter.voice = voice;
  utter.rate = 0.98;
  utter.pitch = 1.0;
  utter.volume = 1.0;
  if (opts?.onStart) utter.onstart = opts.onStart;
  if (opts?.onEnd) utter.onend = opts.onEnd;
  utter.onerror = () => opts?.onEnd?.();
  window.speechSynthesis.speak(utter);
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}
