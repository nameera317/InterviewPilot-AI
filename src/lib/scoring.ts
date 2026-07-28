import type { InterviewConfig, Message } from './nova';
import { turnsFor } from './nova';

export interface DimensionScore {
  label: string;
  score: number; // 0-100
  blurb: string;
}

export interface Report {
  overall: number;
  hiring: 'Strong Hire' | 'Hire' | 'Lean Hire' | 'No Hire';
  dimensions: DimensionScore[];
  strengths: string[];
  concerns: string[];
  nextSteps: string[];
  transcript: Message[];
}

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

/** Heuristic, deterministic scoring from the transcript. */
export function buildReport(config: InterviewConfig, transcript: Message[]): Report {
  const turns = turnsFor(config);
  const answers = transcript.filter((m) => m.speaker === 'candidate' && m.kind === 'answer');
  const wordCount = answers.reduce((s, a) => s + a.text.trim().split(/\s+/).filter(Boolean).length, 0);

  // Technical depth: longer, more structured answers score higher
  const avgLen = answers.length ? wordCount / answers.length : 0;
  const technical = clamp(45 + avgLen * 1.1 + (config.difficulty === 'Hard' ? 8 : 0));

  // Communication: penalize very short or very long answers
  const commBase = answers.length
    ? answers.reduce((s, a) => {
        const w = a.text.trim().split(/\s+/).filter(Boolean).length;
        const ideal = w >= 35 && w <= 140 ? 100 : w < 35 ? 60 : 75;
        return s + ideal;
      }, 0) / answers.length
    : 50;
  const communication = clamp(commBase);

  // Confidence / composure: stress mode + handling probes
  const probesHandled = transcript.filter((m) => m.kind === 'probe' || m.kind === 'challenge').length;
  const confidence = clamp(
    config.stressMode ? 50 + probesHandled * 8 + (avgLen > 40 ? 12 : 0) : 55 + probesHandled * 6,
  );

  // Problem solving: rough proxy for mentioning look-for keywords
  const allText = answers.map((a) => a.text.toLowerCase()).join(' ');
  const keywords = turns.flatMap((t) => t.lookFor.map((k) => k.toLowerCase()));
  const hits = keywords.filter((k) => allText.includes(k.split(' ')[0])).length;
  const problemSolving = clamp(40 + (hits / Math.max(1, keywords.length)) * 80);

  const overall = clamp(
    technical * 0.3 + communication * 0.25 + confidence * 0.2 + problemSolving * 0.25,
  );

  const hiring: Report['hiring'] =
    overall >= 82 ? 'Strong Hire' : overall >= 70 ? 'Hire' : overall >= 58 ? 'Lean Hire' : 'No Hire';

  const strengths: string[] = [];
  const concerns: string[] = [];

  if (communication >= 75) strengths.push('Communicated with clear structure and right level of detail.');
  if (problemSolving >= 70) strengths.push('Demonstrated strong problem decomposition and trade-off awareness.');
  if (confidence >= 75) strengths.push('Stayed composed under pressure and responded well to follow-ups.');
  if (technical >= 75) strengths.push('Showed solid technical depth appropriate to the level.');

  if (communication < 65) concerns.push('Some answers were too terse or lacked structure — aim for STAR format.');
  if (problemSolving < 60) concerns.push('Missed key trade-offs and edge cases in the problem-solving rounds.');
  if (confidence < 65) concerns.push('Composure dropped under follow-ups — practice thinking out loud when interrupted.');
  if (technical < 65) concerns.push('Technical depth was below the bar for this level — revisit fundamentals.');
  if (!strengths.length) strengths.push('Showed engagement and willingness to reason through problems live.');
  if (!concerns.length) concerns.push('No major red flags — refine the details below to move from Hire to Strong Hire.');

  const nextSteps = [
    'Re-run this mock in Stress Mode to harden composure under interruption.',
    'Record yourself answering and review for filler words and pacing.',
    'Drill the weakest dimension above with two targeted practice rounds this week.',
  ];

  return {
    overall,
    hiring,
    dimensions: [
      { label: 'Technical', score: technical, blurb: 'Depth and correctness of technical reasoning.' },
      { label: 'Communication', score: communication, blurb: 'Clarity, structure, and concision.' },
      { label: 'Composure', score: confidence, blurb: 'Steadiness under follow-ups and pressure.' },
      { label: 'Problem Solving', score: problemSolving, blurb: 'Decomposition, trade-offs, edge cases.' },
    ],
    strengths,
    concerns,
    nextSteps,
    transcript,
  };
}
