export type Speaker = 'nova' | 'candidate';

export interface Message {
  id: string;
  speaker: Speaker;
  text: string;
  /** optional: a tag describing the message kind */
  kind?: 'opening' | 'question' | 'follow-up' | 'challenge' | 'probe' | 'closing' | 'answer';
  /** stress-mode flag for styling */
  stress?: boolean;
}

export interface InterviewConfig {
  company: string;
  role: string;
  experience: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  type: 'technical' | 'behavioral' | 'system-design' | 'mixed';
  stressMode: boolean;
}

/** A scripted-but-dynamic interview flow. NOVA asks, follows up, challenges, closes. */
export interface Turn {
  nova: string;
  kind: Message['kind'];
  /** follow-up triggered when candidate gives a vague/short answer */
  probe?: string;
  /** challenge line used in stress mode or for weak answers */
  challenge?: string;
  /** what a strong answer should mention (for scoring hints) */
  lookFor: string[];
}

const TECHNICAL_TURNS: Turn[] = [
  {
    nova:
      "Let's begin. I'd like to understand how you think through a problem before you write code. Given an array of integers, find the length of the longest subarray with at most two distinct values. Walk me through your approach.",
    kind: 'question',
    probe: 'Take your time — start with what data structure comes to mind and why.',
    challenge: "You've described a brute force. What's the time complexity, and can you do better?",
    lookFor: ['sliding window', 'two pointers', 'hash map', 'O(n) time', 'edge cases'],
  },
  {
    nova:
      "Good. Now tell me about the trade-offs of your approach. What happens if the input is very large, or mostly one repeated value?",
    kind: 'follow-up',
    probe: 'Think about memory. Could you reduce the space you use?',
    challenge: "You're assuming random access. What if this were a stream?",
    lookFor: ['space optimization', 'streaming', 'amortized', 'worst case'],
  },
  {
    nova:
      "Let's switch gears. Design a rate limiter for a public API. What questions would you ask before choosing an algorithm?",
    kind: 'question',
    probe: 'Start with the requirements — what are the non-functional ones?',
    challenge: "You picked token bucket. Why not a fixed window? What breaks at the boundary?",
    lookFor: ['requirements', 'token bucket vs fixed window', 'distributed', 'redis', 'clock skew'],
  },
];

const BEHAVIORAL_TURNS: Turn[] = [
  {
    nova:
      "Tell me about yourself. I'm looking for a short, structured summary — what you've worked on, what you're proud of, and what you want next.",
    kind: 'opening',
    probe: 'Keep it under a minute. Lead with your most recent impact.',
    challenge: "That's a list of tasks. What was the outcome of each?",
    lookFor: ['structured', 'impact', 'outcome', 'concise', 'recent role'],
  },
  {
    nova:
      "Tell me about a time you disagreed with a teammate or manager. What was the situation, and how did you handle it?",
    kind: 'question',
    probe: 'Use STAR — walk me through the situation, your action, and the result.',
    challenge: "What would you do differently if it happened again next week?",
    lookFor: ['STAR', 'specific example', 'ownership', 'result', 'reflection'],
  },
  {
    nova:
      "Describe a project that failed or missed its goals. What was your role, and what did you learn?",
    kind: 'question',
    probe: 'Be specific about what failure meant here — timeline, scope, or quality?',
    challenge: "You're describing a team failure. What was your part in it?",
    lookFor: ['ownership', 'specific', 'learning', 'applied since', 'honest'],
  },
];

const SYSTEM_DESIGN_TURNS: Turn[] = [
  {
    nova:
      "Let's design a URL shortener like bit.ly. Start by telling me the functional and non-functional requirements you'd clarify.",
    kind: 'question',
    probe: 'What scale are we talking about? Reads vs writes?',
    challenge: "You skipped capacity estimation. How many QPS, and what does that mean for storage?",
    lookFor: ['requirements', 'read-heavy', 'capacity', 'short code generation', 'collisions'],
  },
  {
    nova:
      "Walk me through how you'd generate the short code. What are the trade-offs between encoding and hashing?",
    kind: 'follow-up',
    probe: 'Consider base62. What about collisions at scale?',
    challenge: "Hashing the URL gives you no control over length. How do you fix that?",
    lookFor: ['base62', 'counter + encoding', 'hash + collision', 'deterministic vs random'],
  },
  {
    nova:
      "Now scale it to 100k writes per second. What changes in your architecture?",
    kind: 'follow-up',
    probe: 'Think about where the bottleneck moves.',
    challenge: "A single counter is a single point of failure. How do you shard it?",
    lookFor: ['sharding', 'cache', 'CDN', 'database partitioning', 'eventual consistency'],
  },
];

const MIXED_TURNS: Turn[] = [
  ...BEHAVIORAL_TURNS.slice(0, 1),
  ...TECHNICAL_TURNS.slice(0, 2),
  ...SYSTEM_DESIGN_TURNS.slice(0, 1),
];

export function turnsFor(config: InterviewConfig): Turn[] {
  switch (config.type) {
    case 'technical':
      return TECHNICAL_TURNS;
    case 'behavioral':
      return BEHAVIORAL_TURNS;
    case 'system-design':
      return SYSTEM_DESIGN_TURNS;
    case 'mixed':
      return MIXED_TURNS;
  }
}

export function openingLine(config: InterviewConfig): string {
  const company = config.company;
  const role = config.role;
  const stress = config.stressMode;
  const base = `Hi, I'm NOVA — I'll be conducting your ${config.type.replace('-', ' ')} interview today for the ${role} role${company ? `, modeled on ${company}` : ''}. This is a simulation, so treat it like the real thing.`;
  if (stress) {
    return `${base} I'll be a bit more direct than usual — I may interrupt or push back. Stay composed and think out loud.`;
  }
  return `${base} Take your time, and think out loud — I care about your process as much as your answer.`;
}

export function closingLine(): string {
  return "That's the end of the interview. I'll prepare your scorecard now — give me a moment to evaluate your responses across technical depth, communication, composure, and problem-solving.";
}

/** Decide whether NOVA should probe or challenge based on answer length + stress. */
export function shouldProbe(answer: string, stress: boolean): 'probe' | 'challenge' | 'none' {
  const words = answer.trim().split(/\s+/).filter(Boolean).length;
  if (stress && words < 40) return 'challenge';
  if (words < 25) return 'probe';
  return 'none';
}

let _id = 0;
export const uid = () => `m${++_id}`;
