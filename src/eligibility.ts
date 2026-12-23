import type { Check, Job, Result, Student, YearMonth } from './types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const ym = (year: number, month: number): YearMonth => ({ year, month });
const toNum = (d: YearMonth) => d.year * 12 + d.month;
export const fmt = (d: YearMonth) => `${MONTHS[d.month - 1]} ${d.year}`;

function windowLabel(earliest?: YearMonth, latest?: YearMonth): string {
  if (earliest && latest) return `${fmt(earliest)} – ${fmt(latest)}`;
  if (latest) return `by ${fmt(latest)}`;
  if (earliest) return `${fmt(earliest)} or later`;
  return 'any date';
}

function inWindow(d: YearMonth, earliest?: YearMonth, latest?: YearMonth): boolean {
  if (earliest && toNum(d) < toNum(earliest)) return false;
  if (latest && toNum(d) > toNum(latest)) return false;
  return true;
}

/**
 * Checks one student against one job, requirement by requirement.
 *
 * The rule the real card breaks: it counts chips. "You match some
 * qualifications" shows up even when a student misses a requirement
 * entirely. Here every requirement must pass, and a list of majors
 * counts as one requirement (any one of them is enough).
 */
export function evaluate(student: Student, job: Job): Result {
  const f = job.fields;
  const checks: Check[] = [];

  if (f.schoolYears?.length) {
    checks.push({
      id: 'year',
      label: f.schoolYears.join(' or '),
      you: student.schoolYear,
      status: f.schoolYears.includes(student.schoolYear) ? 'pass' : 'fail',
      source: 'posting',
      shortReason: `${f.schoolYears.join('/')} only`,
    });
  }

  if (f.degrees?.length) {
    checks.push({
      id: 'degree',
      label: f.degrees.join(' or '),
      you: student.degree,
      status: f.degrees.includes(student.degree) ? 'pass' : 'fail',
      source: 'posting',
      shortReason: `${f.degrees.join('/')} only`,
    });
  }

  if (f.majors?.length) {
    const label =
      f.majors.length <= 2
        ? f.majors.join(' or ')
        : `Any of ${f.majors.length} majors: ${f.majors.join(', ')}`;
    checks.push({
      id: 'major',
      label,
      you: student.major,
      status: f.majors.includes(student.major) ? 'pass' : 'fail',
      source: 'posting',
      shortReason: 'Major not listed',
    });
  }

  // Graduation: prefer what the description says, because that is the
  // text the employer actually wrote. Flag it when the two disagree.
  const fromPosting = f.graduatesBy;
  const finding = job.finding;
  if (finding && (finding.earliest || finding.latest)) {
    const ok = inWindow(student.graduation, finding.earliest, finding.latest);
    const postingOk = fromPosting ? inWindow(student.graduation, undefined, fromPosting) : ok;
    checks.push({
      id: 'graduation',
      label: `Graduates ${windowLabel(finding.earliest, finding.latest)}`,
      you: fmt(student.graduation),
      status: ok === postingOk ? (ok ? 'pass' : 'fail') : 'unknown',
      source: 'description',
      shortReason: `Grad window ${windowLabel(finding.earliest, finding.latest)}`,
      quote: finding.quote,
      conflict:
        fromPosting && ok !== postingOk
          ? `The posting's own field says "Graduates by ${fmt(fromPosting)}". Ask the recruiter which one is right.`
          : undefined,
    });
  } else if (fromPosting) {
    const ok = inWindow(student.graduation, undefined, fromPosting);
    checks.push({
      id: 'graduation',
      label: `Graduates by ${fmt(fromPosting)}`,
      you: fmt(student.graduation),
      status: ok ? 'pass' : 'fail',
      source: 'posting',
      shortReason: `Grad by ${fmt(fromPosting)}`,
    });
  }

  const fails = checks.filter((c) => c.status === 'fail');
  const unknowns = checks.filter((c) => c.status === 'unknown');

  if (fails.length) {
    const names = fails.map((c) => requirementName(c.id));
    return {
      checks,
      verdict: 'not',
      summary: `You don't meet the ${joinWords(names)} requirement${names.length > 1 ? 's' : ''}.`,
      cardLine: fails[0].shortReason,
    };
  }
  if (unknowns.length) {
    return {
      checks,
      verdict: 'check',
      summary: 'This posting contradicts itself on one requirement. Check before you apply.',
      cardLine: 'Check graduation date',
    };
  }
  return {
    checks,
    verdict: 'qualify',
    summary:
      checks.length > 0
        ? `You meet all ${checks.length} requirements.`
        : 'This posting lists no requirements.',
    cardLine: 'You qualify',
  };
}

function requirementName(id: Check['id']): string {
  return { year: 'school year', degree: 'degree', major: 'major', graduation: 'graduation date' }[id];
}

function joinWords(words: string[]): string {
  if (words.length <= 1) return words.join('');
  return `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}`;
}
