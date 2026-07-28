import {
  Mic,
  FileText,
  Code2,
  Network,
  MessagesSquare,
  BarChart3,
} from 'lucide-react';

export type InterviewType = 'technical' | 'behavioral' | 'system-design' | 'mixed';

export interface Company {
  id: string;
  name: string;
  tagline: string;
  pattern: string;
  topics: string[];
  behavioral: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  accent: string;
}

export const COMPANIES: Company[] = [
  {
    id: 'microsoft',
    name: 'Microsoft',
    tagline: 'Growth mindset, design & data structures',
    pattern: '4–5 rounds · DS&A + System Design + Behavioral',
    topics: ['Trees', 'Graphs', 'DP', 'Concurrency', 'Design'],
    behavioral: 'Growth mindset, collaboration, customer obsession',
    difficulty: 'Medium',
    accent: '#22D3EE',
  },
  {
    id: 'amazon',
    name: 'Amazon',
    tagline: 'Leadership Principles drive every round',
    pattern: '4 rounds · LP stories + DS&A + Bar Raiser',
    topics: ['Arrays', 'Hashing', 'Trees', 'Greedy', 'System Design'],
    behavioral: '16 Leadership Principles, STAR format, deep "why"',
    difficulty: 'Hard',
    accent: '#F59E0B',
  },
  {
    id: 'google',
    name: 'Google',
    tagline: 'Algorithms-first, generalist problem solving',
    pattern: '4 rounds · Coding + Design + Googliness',
    topics: ['Graphs', 'DP', 'Trees', 'Probability', 'Optimization'],
    behavioral: 'Googliness, leadership, ambiguity, impact',
    difficulty: 'Hard',
    accent: '#10B981',
  },
  {
    id: 'meta',
    name: 'Meta',
    tagline: 'Move fast, scale-minded engineering',
    pattern: '4 rounds · Ninja + Pirate + Behavioral',
    topics: ['Arrays', 'Trees', 'Graphs', 'System Design'],
    behavioral: 'Builders, impact, resolving conflict, scale stories',
    difficulty: 'Hard',
    accent: '#3B82F6',
  },
  {
    id: 'stripe',
    name: 'Stripe',
    tagline: 'API craft, pragmatism, writing',
    pattern: '4 rounds · Pairing + Debugging + Behavioral',
    topics: ['APIs', 'Parsing', 'State', 'Edge cases', 'Systems'],
    behavioral: 'Users first, rigor, communication, judgment',
    difficulty: 'Medium',
    accent: '#8B5CF6',
  },
  {
    id: 'netflix',
    name: 'Netflix',
    tagline: 'Senior, autonomous, high-context',
    pattern: '4 rounds · System Design + Coding + Culture',
    topics: ['Distributed Systems', 'Caching', 'Storage', 'Scale'],
    behavioral: 'Freedom & responsibility, context, candor',
    difficulty: 'Hard',
    accent: '#F43F5E',
  },
];

export const ROLES = [
  'Frontend',
  'Backend',
  'Full Stack',
  'SDE',
  'Data Engineer',
  'AI Engineer',
];

export const EXPERIENCE = ['Fresher', '1 Year', '3 Years', '5 Years+'];

export const DIFFICULTIES = ['Easy', 'Medium', 'Hard'] as const;

export interface FeatureCard {
  icon: typeof Mic;
  title: string;
  desc: string;
}

export const FEATURES: FeatureCard[] = [
  { icon: Mic, title: 'Voice Interview', desc: 'Natural spoken conversation with NOVA — interruptions, follow-ups, and all.' },
  { icon: FileText, title: 'Resume Analysis', desc: 'ATS scoring, keyword gaps, and AI-rewritten bullet points.' },
  { icon: Code2, title: 'Coding Interview', desc: 'A built-in editor with AI code review and complexity analysis.' },
  { icon: Network, title: 'System Design', desc: 'A whiteboard where NOVA critiques your architecture in real time.' },
  { icon: MessagesSquare, title: 'Behavioral Round', desc: 'Confidence, clarity, and filler-word scoring on every answer.' },
  { icon: BarChart3, title: 'Performance Analytics', desc: 'Radar charts, trends, and a recruiter-style scorecard after every round.' },
];

export const STATS = [
  { value: '48K+', label: 'mock interviews run' },
  { value: '92%', label: 'felt more confident' },
  { value: '4.9/5', label: 'candidate rating' },
  { value: '17', label: 'company patterns' },
];

export const TESTIMONIALS = [
  {
    quote:
      'The Stress Mode genuinely rattled me the first time. By the third mock, I was composed through the interruptions. It works.',
    name: 'Aarav Mehta',
    role: 'SDE II → Amazon',
  },
  {
    quote:
      'NOVA asked a follow-up that was almost word-for-word what my real Google interviewer asked. I had an answer ready.',
    name: 'Sofia Alvarez',
    role: 'Frontend Engineer → Meta',
  },
  {
    quote:
      'The scorecard looks like the form my recruiter showed me. It tells you exactly what to fix, not just a number.',
    name: 'David Chen',
    role: 'Full Stack → Stripe',
  },
];
