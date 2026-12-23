import { Bookmark, ChevronDown, EyeOff, X } from 'lucide-react';
import type { Job, Result } from '../types';
import { FitLine } from './FitLine';
import { Logo } from './Logo';

export type Row = { job: Job; result: Result };

interface Props {
  rows: Row[];
  hiddenCount: number;
  qualifyOnly: boolean;
  showHidden: boolean;
  loading: boolean;
  selectedId: string;
  onSelect: (id: string) => void;
  onToggleShowHidden: () => void;
  onClearQualify: () => void;
}

export function JobList(p: Props) {
  return (
    <section className="list-pane" aria-label="Job results">
      <div className="list-head">
        <span className="muted">
          {p.loading ? 'Searching…' : `${p.rows.length} jobs found`}
        </span>
        <span className="sort">
          Sort by <span className="pill small">Most relevant <ChevronDown size={16} /></span>
        </span>
      </div>

      {p.qualifyOnly && !p.loading && p.hiddenCount > 0 && (
        <div className="hidden-note">
          <EyeOff size={18} strokeWidth={1.7} />
          <span>
            {p.showHidden ? (
              <>Showing {p.hiddenCount} jobs you don't qualify for, greyed out.</>
            ) : (
              <>
                <b>{p.hiddenCount} jobs hidden</b> because you don't meet a requirement.
              </>
            )}
          </span>
          <button className="link" onClick={p.onToggleShowHidden}>
            {p.showHidden ? 'Hide them' : 'Show them'}
          </button>
        </div>
      )}

      {p.loading && <Skeletons />}

      {!p.loading && p.rows.length === 0 && (
        <div className="empty">
          <h3>No jobs you qualify for yet</h3>
          <p>None of these results match your year, degree, major and graduation date.</p>
          <button className="btn" onClick={p.onClearQualify}>
            Show all jobs
          </button>
        </div>
      )}

      {!p.loading &&
        p.rows.map(({ job, result }) => {
          const dimmed = p.qualifyOnly && result.verdict === 'not';
          return (
            <article
              key={job.id}
              className={`job-card${job.id === p.selectedId ? ' selected' : ''}${dimmed ? ' dimmed' : ''}`}
              onClick={() => p.onSelect(job.id)}
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && p.onSelect(job.id)}
            >
              <Logo job={job} />
              <div className="job-card-body">
                <div className="company">{job.company}</div>
                <div className="title">{job.title}</div>
                <div className="meta">
                  {job.pay} · {job.type}
                  {job.dates ? ` · ${job.dates}` : ''}
                </div>
                <div className="where">
                  {job.promoted ? 'Promoted · ' : ''}
                  {job.location} · {job.posted.replace(' days ago', 'd ago').replace(' weeks ago', 'wk ago')}
                </div>
                <FitLine verdict={result.verdict} text={result.cardLine} />
              </div>
              <div className="card-actions" onClick={(e) => e.stopPropagation()}>
                <Bookmark size={20} strokeWidth={1.7} />
                <X size={20} strokeWidth={1.7} />
              </div>
            </article>
          );
        })}
    </section>
  );
}

function Skeletons() {
  return (
    <div aria-hidden>
      {[0, 1, 2].map((i) => (
        <div className="job-card skeleton" key={i}>
          <div className="sk sk-logo" />
          <div className="job-card-body">
            <div className="sk" style={{ width: '40%' }} />
            <div className="sk" style={{ width: '75%', height: 16 }} />
            <div className="sk" style={{ width: '60%' }} />
            <div className="sk" style={{ width: '35%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}
