import { describe, expect, it } from 'vitest';
import { evaluate } from './eligibility';
import { jobs, student } from './data';
import type { Job } from './types';

const byId = (id: string) => jobs.find((j) => j.id === id) as Job;

describe('evaluate', () => {
  it('passes a job whose every requirement matches', () => {
    const r = evaluate(student, byId('veeva-swe'));
    expect(r.verdict).toBe('qualify');
    expect(r.checks.every((c) => c.status === 'pass')).toBe(true);
  });

  it('fails on major when none of the listed majors match', () => {
    const r = evaluate(student, byId('coast-sales'));
    expect(r.verdict).toBe('not');
    expect(r.checks.find((c) => c.id === 'major')?.status).toBe('fail');
    // The first failed requirement is what the result card shows.
    expect(r.cardLine).toBe('Senior/Graduate only');
  });

  it('catches a graduation rule that only appears in the description', () => {
    const rubrik = byId('rubrik-swe');
    // The structured fields alone say she qualifies...
    expect(rubrik.fields.graduatesBy).toBeUndefined();
    // ...but the description rules her out.
    const r = evaluate(student, rubrik);
    expect(r.verdict).toBe('not');
    expect(r.checks.find((c) => c.id === 'graduation')?.quote).toContain('December 2027');
  });

  it('accepts a graduation date inside the window', () => {
    expect(evaluate(student, byId('benchling-swe')).verdict).toBe('qualify');
  });

  it('flags a posting whose fields and description disagree', () => {
    const r = evaluate(student, byId('handshake-swe'));
    const grad = r.checks.find((c) => c.id === 'graduation');
    expect(grad?.status).toBe('unknown');
    expect(grad?.conflict).toContain('Apr 2028');
    expect(r.verdict).toBe('check');
  });

  it('fails on degree for MS/PhD-only roles', () => {
    expect(evaluate(student, byId('waymo-msphd')).cardLine).toBe('Masters/Doctorate only');
  });

  it('treats a job with no requirements as open to everyone', () => {
    const open: Job = { ...byId('veeva-swe'), fields: {}, finding: undefined };
    expect(evaluate(student, open).verdict).toBe('qualify');
  });
});
