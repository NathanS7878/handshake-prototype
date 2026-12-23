// A month as a sortable number: 2028-05 -> 2028 * 12 + 5
export type YearMonth = { year: number; month: number };

export type SchoolYear = 'Freshman' | 'Sophomore' | 'Junior' | 'Senior' | 'Graduate';
export type Degree = 'Bachelors' | 'Masters' | 'Doctorate';

export interface Student {
  name: string;
  initials: string;
  major: string;
  schoolYear: SchoolYear;
  degree: Degree;
  graduation: YearMonth;
}

// What the employer filled in on the posting's structured fields.
export interface PostingFields {
  schoolYears?: SchoolYear[];
  degrees?: Degree[];
  majors?: string[]; // the student needs any one of these
  graduatesBy?: YearMonth;
}

// What a model would read out of the free-text description.
// In this prototype the results are hard-coded (see README).
export interface DescriptionFinding {
  quote: string; // the exact sentence, so the student can check it
  earliest?: YearMonth;
  latest?: YearMonth;
}

export interface DescriptionBlock {
  kind: 'heading' | 'paragraph' | 'bullets';
  text?: string;
  items?: string[];
}

export interface Job {
  id: string;
  company: string;
  industry: string;
  logo: { text: string; bg: string; fg: string };
  title: string;
  pay: string;
  type: 'Internship' | 'Full-time';
  dates?: string;
  datesLong?: string;
  location: string;
  workplace: 'Onsite' | 'Remote' | 'Hybrid';
  posted: string;
  applyBy: string;
  promoted?: boolean;
  description: DescriptionBlock[];
  fields: PostingFields;
  finding?: DescriptionFinding; // undefined = no graduation rule found in the text
}

export type CheckStatus = 'pass' | 'fail' | 'unknown';

export interface Check {
  id: 'year' | 'degree' | 'major' | 'graduation';
  label: string; // what the employer asks for
  you: string; // what the student has
  status: CheckStatus;
  source: 'posting' | 'description';
  shortReason: string; // used on the result card when this check fails
  quote?: string;
  conflict?: string; // posting fields and description disagree
}

export type Verdict = 'qualify' | 'not' | 'check';

export interface Result {
  checks: Check[];
  verdict: Verdict;
  summary: string;
  cardLine: string;
}
