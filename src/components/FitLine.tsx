import { Ban, Check, TriangleAlert } from 'lucide-react';
import type { CheckStatus, Verdict } from '../types';

// The round icon the real card uses for a matched chip, plus two more states.
export function StatusIcon({ status, size = 22 }: { status: CheckStatus | Verdict; size?: number }) {
  if (status === 'pass' || status === 'qualify') {
    return (
      <span className="status-icon pass" style={{ width: size, height: size }}>
        <Check size={size * 0.62} strokeWidth={3} />
      </span>
    );
  }
  if (status === 'fail' || status === 'not') {
    return <Ban className="status-icon fail" size={size} strokeWidth={1.6} />;
  }
  return <TriangleAlert className="status-icon warn" size={size} strokeWidth={1.8} />;
}

export function FitLine({ verdict, text }: { verdict: Verdict; text: string }) {
  return (
    <span className={`fit-line ${verdict}`}>
      <StatusIcon status={verdict} size={16} />
      {text}
    </span>
  );
}
