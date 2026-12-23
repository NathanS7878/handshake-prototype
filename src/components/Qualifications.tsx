import { Sparkles, TriangleAlert } from 'lucide-react';
import type { Result } from '../types';
import { StatusIcon } from './FitLine';

interface Props {
  result: Result;
  onShowQuote: () => void;
  flash: boolean;
}

// The redesigned "What they're looking for" card.
// One row per requirement, a verdict that is true, and the graduation
// rule read from the description with the sentence it came from.
export function Qualifications({ result, onShowQuote, flash }: Props) {
  return (
    <section id="requirements" className={`section quals${flash ? ' flash' : ''}`}>
      <h2>What they're looking for</h2>
      <p className={`quals-summary ${result.verdict}`}>
        <StatusIcon status={result.verdict} size={22} />
        {result.summary}
      </p>

      {result.checks.length > 0 && (
        <ul className="req-list">
          {result.checks.map((c) => (
            <li key={c.id} className={`req ${c.status}`}>
              <StatusIcon status={c.status} />
              <div className="req-body">
                <div className="req-top">
                  <span className="req-label">{c.label}</span>
                  {c.source === 'description' && (
                    <span className="from-desc">
                      <Sparkles size={13} /> From the description
                    </span>
                  )}
                </div>
                <div className="req-you">You: {c.you}</div>
                {c.quote && (
                  <blockquote>
                    “{c.quote}”
                    <button className="link" onClick={onShowQuote}>
                      Show in description
                    </button>
                  </blockquote>
                )}
                {c.conflict && (
                  <div className="conflict">
                    <TriangleAlert size={16} /> {c.conflict}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="quals-foot">
        Matching is based on your profile. <a href="#" onClick={(e) => e.preventDefault()}>Update profile.</a>
      </p>
      {result.checks.some((c) => c.source === 'description') && (
        <p className="quals-foot muted">
          Requirements marked “From the description” are read by AI from the employer's text. Check the quote before
          you decide.
        </p>
      )}
    </section>
  );
}
