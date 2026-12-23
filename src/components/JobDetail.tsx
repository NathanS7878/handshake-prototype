import {
  ArrowLeft,
  Banknote,
  Bookmark,
  Building,
  ChevronDown,
  ChevronUp,
  FileText,
  MapPin,
  MoreHorizontal,
  NotebookText,
  UserCheck,
} from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { DescriptionBlock, Job, Result } from '../types';
import { StatusIcon } from './FitLine';
import { Logo } from './Logo';
import { Qualifications } from './Qualifications';

interface Props {
  job: Job;
  result: Result;
  onBack: () => void;
}

export function JobDetail({ job, result, onBack }: Props) {
  const pane = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [highlight, setHighlight] = useState(false);
  const [flash, setFlash] = useState(false);
  const [sticky, setSticky] = useState(false);

  // A new job starts at the top with the description folded.
  useEffect(() => {
    pane.current?.scrollTo({ top: 0, behavior: 'instant' });
    setExpanded(false);
    setHighlight(false);
  }, [job.id]);

  const quote = result.checks.find((c) => c.quote)?.quote;

  const showQuote = () => {
    setExpanded(true);
    setHighlight(true);
    requestAnimationFrame(() =>
      document.getElementById('quote-mark')?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
    );
  };

  const toRequirements = () => {
    document.getElementById('requirements')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setFlash(true);
    setTimeout(() => setFlash(false), 1200);
  };

  return (
    <section
      className="detail-pane"
      ref={pane}
      onScroll={(e) => setSticky((e.target as HTMLElement).scrollTop > 330)}
      aria-label={`${job.title} at ${job.company}`}
    >
      <div className="detail">
        <button className="back" onClick={onBack}>
          <ArrowLeft size={18} /> Back to results
        </button>

        <div className="employer">
          <Logo job={job} size={64} />
          <div>
            <div className="employer-name">{job.company}</div>
            <div className="employer-industry">{job.industry}</div>
          </div>
        </div>

        <h1>{job.title}</h1>
        <p className="posted">
          Posted {job.posted} · Apply by {job.applyBy}
        </p>

        <div className="actions">
          <button className="btn">
            <Bookmark size={18} /> Save
          </button>
          <button className="btn">
            Share <ChevronDown size={16} />
          </button>
          <button className="btn primary">Apply</button>
          <button className="btn">
            <FileText size={18} strokeWidth={1.7} /> Tailor resume
          </button>
        </div>

        {/* New: the verdict up top, where the student decides whether to keep reading. */}
        <button className={`fit-strip ${result.verdict}`} onClick={toRequirements}>
          <StatusIcon status={result.verdict} size={20} />
          <span>{result.summary}</span>
          <span className="link">See requirements</span>
        </button>

        <div className="following">
          <UserCheck size={20} strokeWidth={1.6} /> Following this employer
          <MoreHorizontal size={20} className="more" />
        </div>

        <hr />

        <section className="section">
          <h2>At a glance</h2>
          <Glance icon={<Banknote size={22} strokeWidth={1.5} />}>
            <u>{job.pay}</u>
          </Glance>
          <Glance icon={<MapPin size={22} strokeWidth={1.5} />}>
            <u>{job.workplace}</u> · <u>{job.location}</u>
          </Glance>
          <Glance icon={<Building size={22} strokeWidth={1.5} />}>
            {job.type}
            {job.datesLong && (
              <div className="glance-sub">
                <u>Full-time</u> · {job.datesLong}
              </div>
            )}
          </Glance>
          <Glance icon={<NotebookText size={22} strokeWidth={1.5} />}>US work authorization required</Glance>
        </section>

        <hr />

        <section className="section description">
          <h2>Job description</h2>
          <div className={expanded ? '' : 'folded'}>
            {job.description.map((b, i) => (
              <Block key={i} block={b} quote={highlight ? quote : undefined} />
            ))}
          </div>
          <button className="more-less" onClick={() => setExpanded(!expanded)}>
            {expanded ? (
              <>
                Less <ChevronUp size={18} />
              </>
            ) : (
              <>
                More <ChevronDown size={18} />
              </>
            )}
          </button>
        </section>

        <hr />

        <Qualifications result={result} onShowQuote={showQuote} flash={flash} />

        <hr />

        <section className="section">
          <h2>About the employer</h2>
          <div className="employer">
            <Logo job={job} size={56} />
            <div>
              <div className="employer-name">{job.company}</div>
              <div className="employer-industry">{job.industry}</div>
            </div>
          </div>
        </section>
      </div>

      {sticky && (
        <div className="sticky-actions">
          <button className="btn">
            <Bookmark size={18} /> Save
          </button>
          <button className="btn primary">Apply</button>
        </div>
      )}
    </section>
  );
}

function Glance({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="glance">
      {icon}
      <div>{children}</div>
    </div>
  );
}

// Wraps the quoted sentence in a <mark> so "Show in description" can jump to it.
function withMark(text: string, quote?: string): ReactNode {
  if (!quote || !text.includes(quote)) return text;
  const [before, after] = text.split(quote);
  return (
    <>
      {before}
      <mark id="quote-mark">{quote}</mark>
      {after}
    </>
  );
}

function Block({ block, quote }: { block: DescriptionBlock; quote?: string }) {
  if (block.kind === 'heading') return <h3>{block.text}</h3>;
  if (block.kind === 'paragraph') return <p>{withMark(block.text ?? '', quote)}</p>;
  return (
    <ul>
      {block.items?.map((t) => <li key={t}>{withMark(t, quote)}</li>)}
    </ul>
  );
}
