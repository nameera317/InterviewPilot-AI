export interface ResumeAnalysis {
  atsScore: number;
  grammarScore: number;
  formattingScore: number;
  skillsScore: number;
  keywordScore: number;
  wordCount: number;
  bulletCount: number;
  detectedSkills: string[];
  missingKeywords: string[];
  weakBullets: { original: string; issue: string; rewrite: string }[];
  strongBullets: string[];
  summary: string;
  topSuggestions: string[];
}

const ACTION_VERBS = [
  'led', 'built', 'designed', 'developed', 'implemented', 'launched', 'created',
  'architected', 'optimized', 'reduced', 'increased', 'improved', 'automated',
  'shipped', 'scaled', 'drove', 'delivered', 'engineered', 'established', 'spearheaded',
  'streamlined', 'migrated', 'refactored', 'integrated', 'deployed', 'accelerated',
];

const SKILL_LIBRARY = [
  'JavaScript', 'TypeScript', 'React', 'Node', 'Python', 'Java', 'C++', 'Go',
  'AWS', 'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL',
  'REST', 'CI/CD', 'Git', 'Microservices', 'System Design', 'TensorFlow',
  'PyTorch', 'Kafka', 'RabbitMQ', 'Elasticsearch', 'Next.js', 'Vue', 'Angular',
  'Express', 'FastAPI', 'Django', 'Spring', 'Terraform', 'Linux', 'Supabase',
];

const COMMON_KEYWORDS = [
  'experience', 'team', 'project', 'performance', 'scalability', 'testing',
  'collaboration', 'agile', 'production', 'impact', 'users', 'api', 'database',
  'cloud', 'optimization', 'leadership', 'ownership', 'delivery',
];

const FILLER_WORDS = ['responsible for', 'duties included', 'worked on', 'helped with', 'assisted', 'various'];

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function extractBullets(text: string): string[] {
  return text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => /^[•\-\*\u2022]/.test(l) || /^\d+\./.test(l) || /^[A-Z]/.test(l) && l.length > 30);
}

function hasMetrics(bullet: string): boolean {
  return /(\d+%|\d+x|\$\d|,\d{3}|\d+\s?(million|thousand|k|m|users|requests|ms|seconds|hours|days|weeks|months))/i.test(bullet);
}

function startsWithActionVerb(bullet: string): boolean {
  const first = bullet.toLowerCase().split(/\s+/)[0]?.replace(/^[•\-\*\u2022\d.]+\s*/, '');
  return ACTION_VERBS.includes(first || '');
}

function hasFiller(bullet: string): boolean {
  const lower = bullet.toLowerCase();
  return FILLER_WORDS.some((f) => lower.includes(f));
}

function rewriteBullet(bullet: string): string {
  let rewritten = bullet.replace(/^[•\-\*\u2022\d.]+\s*/, '');
  // replace filler openings with action verbs
  if (hasFiller(rewritten)) {
    rewritten = rewritten.replace(/responsible for/i, 'Owned');
    rewritten = rewritten.replace(/duties included/i, 'Delivered');
    rewritten = rewritten.replace(/worked on/i, 'Built');
    rewritten = rewritten.replace(/helped with/i, 'Drove');
    rewritten = rewritten.replace(/assisted in/i, 'Accelerated');
    rewritten = rewritten.replace(/assisted with/i, 'Accelerated');
    rewritten = rewritten.replace(/various/i, 'cross-functional');
  }
  // ensure starts with action verb
  const first = rewritten.split(/\s+/)[0];
  if (!ACTION_VERBS.includes(first.toLowerCase())) {
    rewritten = `Delivered ${rewritten.toLowerCase()}`;
  }
  // add metric placeholder if missing
  if (!hasMetrics(rewritten)) {
    rewritten += ', resulting in [measurable outcome, e.g. 30% improvement]';
  }
  return rewritten.charAt(0).toUpperCase() + rewritten.slice(1);
}

export function analyzeResume(text: string): ResumeAnalysis {
  const words = countWords(text);
  const bullets = extractBullets(text);
  const lower = text.toLowerCase();

  // ATS score: keyword density + standard sections + clean formatting
  const hasEmail = /[\w.+-]+@[\w-]+\.[\w.-]+/.test(text);
  const hasPhone = /(\+?\d[\d\s\-()]{8,})/.test(text);
  const hasEducation = /education|degree|university|b\.?tech|b\.?e|bachelor|master/i.test(text);
  const hasExperience = /experience|intern|engineer|developer|worked/i.test(text);
  const sectionCount = [hasEmail, hasPhone, hasEducation, hasExperience].filter(Boolean).length;
  const atsScore = Math.min(100, 40 + sectionCount * 12 + (hasEmail && hasPhone ? 8 : 0));

  // Grammar: rough — penalize very long sentences, missing periods, all-caps
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const longSentences = sentences.filter((s) => countWords(s) > 35).length;
  const grammarScore = Math.max(40, 100 - longSentences * 8 - (sentences.length > 0 && text.split('.').length < 3 ? 15 : 0));

  // Formatting: bullet usage + consistent structure
  const formattingScore = Math.min(
    100,
    50 + (bullets.length >= 5 ? 25 : bullets.length * 3) + (words > 200 && words < 800 ? 15 : 0) + (hasEmail && hasPhone ? 10 : 0),
  );

  // Skills detected
  const detectedSkills = SKILL_LIBRARY.filter((s) => lower.includes(s.toLowerCase()));

  // Missing keywords
  const missingKeywords = COMMON_KEYWORDS.filter((k) => !lower.includes(k));

  // Skills score
  const skillsScore = Math.min(100, 30 + detectedSkills.length * 8);

  // Keyword score
  const keywordScore = Math.min(100, 40 + (COMMON_KEYWORDS.length - missingKeywords.length) * 4);

  // Weak / strong bullets
  const weakBullets: ResumeAnalysis['weakBullets'] = [];
  const strongBullets: string[] = [];
  for (const b of bullets) {
    const issues: string[] = [];
    if (hasFiller(b)) issues.push('Uses passive filler — start with an action verb.');
    if (!startsWithActionVerb(b)) issues.push("Doesn't open with a strong action verb.");
    if (!hasMetrics(b)) issues.push('No quantified impact — add a metric (%, $, time saved).');
    if (countWords(b) > 40) issues.push('Too long — trim to one impactful line.');
    if (issues.length >= 1) {
      weakBullets.push({ original: b, issue: issues.join(' '), rewrite: rewriteBullet(b) });
    } else {
      strongBullets.push(b);
    }
  }

  const topSuggestions: string[] = [];
  if (weakBullets.length > 0) topSuggestions.push(`Rewrite ${weakBullets.length} weak bullet point(s) using action verbs + metrics.`);
  if (missingKeywords.length > 5) topSuggestions.push(`Add missing keywords: ${missingKeywords.slice(0, 5).join(', ')}.`);
  if (words < 200) topSuggestions.push('Resume is short — add more detail on impact and outcomes.');
  if (words > 900) topSuggestions.push('Resume is long — trim to one page for early-career roles.');
  if (!hasEmail || !hasPhone) topSuggestions.push('Add contact info (email + phone) at the top for ATS parsing.');
  if (detectedSkills.length < 6) topSuggestions.push('Add a dedicated skills section with your tech stack.');
  if (topSuggestions.length === 0) topSuggestions.push('Strong resume — focus on tailoring keywords to each job description.');

  const summary =
    weakBullets.length === 0
      ? 'Your resume is well-structured with strong action verbs and quantified impact. Tailor keywords per job description to push past ATS filters.'
      : weakBullets.length <= 3
        ? 'Solid foundation. A few bullets need stronger verbs and quantified outcomes to stand out to recruiters.'
        : 'Several bullets are holding this resume back. Rewrite them with action verbs and metrics — recruiters scan for impact in the first 6 seconds.';

  return {
    atsScore: Math.round(atsScore),
    grammarScore: Math.round(grammarScore),
    formattingScore: Math.round(formattingScore),
    skillsScore: Math.round(skillsScore),
    keywordScore: Math.round(keywordScore),
    wordCount: words,
    bulletCount: bullets.length,
    detectedSkills,
    missingKeywords: missingKeywords.slice(0, 10),
    weakBullets: weakBullets.slice(0, 6),
    strongBullets: strongBullets.slice(0, 4),
    summary,
    topSuggestions,
  };
}
